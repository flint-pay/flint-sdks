import type {
    LoyaltyRewardPreview,
    LoyaltyRewardPreviewRequestInput,
    LoyaltyReward,
    LoyaltyRewardDiscount,
    LoyaltyRewardDiscountPreviousAttributes
} from './types-44.js';
import type { ResponseMeta } from './types-68.js';
import type { InputValue } from '../runtime.js';
import type { MerchantWebhookEnvelope, MetadataMap } from './types-48.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type {
    CreateLoyaltyRewardRequestInput,
    CreateLoyaltyTransactionRequestInput,
    CreateMeCheckoutSessionRequestInput
} from './types-12.js';
import type { LoyaltyAccountsDeleteParams, LoyaltyEarningScheduleRequestInput } from './types-43.js';
import type { DisputesAcceptParams } from './types-28.js';
import type { UpdateLoyaltyRewardRequestInput } from './types-83.js';
import type {
    PromotionRuleGroup,
    PromotionSchedule,
    PromotionRuleGroupRequest,
    PromotionRuleGroupRequestInput,
    PromotionRuleGroupPreviousAttributes,
    PromotionSchedulePreviousAttributes
} from './types-64.js';
import type { MoneyValue, MoneyValueInput } from './types-49.js';
import type { AcceptFulfillmentRequestInput } from './types-0.js';
import type { BuyerCancelReturnRequestInput } from './types-2.js';
import type { CancelMeSubscriptionRequestInput } from './types-5.js';
import type { ChangeMeSubscriptionPlanRequestInput, ChangeMeSubscriptionQuantityRequestInput } from './types-6.js';
import type { ConfirmEmailChangeRequestInput } from './types-9.js';
import type { CreateCustomerAddressRequestInput } from './types-10.js';
import type { CreateEmailChangeRequestInput } from './types-11.js';
/** A response containing `LoyaltyRewardPreview` data. */
export type LoyaltyRewardPreviewResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The customer's points
     * and the availability of each active reward for the order.
     */
    "data": LoyaltyRewardPreview;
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
export type LoyaltyRewardPreviewsCreateParams = (InputValue<LoyaltyRewardPreviewRequestInput>)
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
/** Identifies the loyalty reward to apply. */
export type LoyaltyRewardRefRequest = {
    /**
     * The reward to apply. minLength: 1. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     */
    "loyalty_reward_id": string;
};
/** Identifies the loyalty reward to apply. */
export type LoyaltyRewardRefRequestInput = LoyaltyRewardRefRequest;
/** A response containing `LoyaltyReward` data. */
export type LoyaltyRewardResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A discount available in
     * a program's catalog at a fixed points cost.
     */
    "data": LoyaltyReward;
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
export type LoyaltyRewardUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "description": string | null;
            "discount": LoyaltyRewardDiscount;
            "loyalty_program_id": string;
            "loyalty_reward_id": string;
            "metadata": MetadataMap;
            "name": string;
            "points_cost": number;
            "status": "active" | "inactive" | "archived" | (string & {});
            "type": "discount" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "description"?: ((string) | (null));
            "discount"?: ((LoyaltyRewardDiscountPreviousAttributes) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "loyalty_reward_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "points_cost"?: ((number) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "type"?: (("discount" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "loyalty_reward.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "description": string | null;
            "discount": LoyaltyRewardDiscount;
            "loyalty_program_id": string;
            "loyalty_reward_id": string;
            "metadata": MetadataMap;
            "name": string;
            "points_cost": number;
            "status": "active" | "inactive" | "archived" | (string & {});
            "type": "discount" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "description"?: ((string) | (null));
            "discount"?: ((LoyaltyRewardDiscountPreviousAttributes) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "loyalty_reward_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "points_cost"?: ((number) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "type"?: (("discount" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "loyalty_reward.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_reward.updated";
});
/**
 * The `loyalty_reward.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LoyaltyRewardUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.description (Required): string or
     * null. Description shown to buyers. Null when no description is set. minLength: 1. maxLength:
     * 500. object.discount (Required): {@link LoyaltyRewardDiscount}. The deal. An order keeps a
     * copy when it applies this reward. The discount buyers receive when they redeem a reward.
     * object.loyalty_program_id (Required): string. The program's Flint ID. pattern:
     * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * object.loyalty_reward_id (Required): string. The reward's Flint ID. pattern:
     * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     * object.metadata (Required): {@link MetadataMap}. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Name shown in the catalog and on an
     * order's discount line. minLength: 1. maxLength: 255. object.points_cost (Required): integer.
     * Number of points required for this reward. Format: int64. minimum: 1. maximum: 10000000.
     * object.status (Required): string. Whether the reward is active, paused, or archived. Value
     * enum: "active", "inactive", "archived". object.type (Required): string. The reward's kind.
     * Set on create. Value enum: "discount". object.updated_at (Required): string. When the
     * resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Persisted version of this resource's owned state. Expanded resources
     * and external observations can change independently. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.description (Optional): string or null. Description shown
     * to buyers. Null when no description is set. previous_attributes.description.anyOf[1]
     * (Value): string. Description shown to buyers. Null when no description is set. minLength: 1.
     * maxLength: 500. previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.discount (Optional): {@link LoyaltyRewardDiscountPreviousAttributes} or
     * null. The deal. An order keeps a copy when it applies this reward.
     * previous_attributes.discount.anyOf[1] (Value): {@link
     * LoyaltyRewardDiscountPreviousAttributes}. previous_attributes.discount.anyOf[2] (Value):
     * null. previous_attributes.loyalty_program_id (Optional): string or null. The program's Flint
     * ID. previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The program's Flint ID.
     * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * previous_attributes.loyalty_program_id.anyOf[2] (Value): null.
     * previous_attributes.loyalty_reward_id (Optional): string or null. The reward's Flint ID.
     * previous_attributes.loyalty_reward_id.anyOf[1] (Value): string. The reward's Flint ID.
     * pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     * previous_attributes.loyalty_reward_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Name shown in the catalog and on an
     * order's discount line. previous_attributes.name.anyOf[1] (Value): string. Name shown in the
     * catalog and on an order's discount line. minLength: 1. maxLength: 255.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.points_cost (Optional):
     * integer or null. Number of points required for this reward.
     * previous_attributes.points_cost.anyOf[1] (Value): integer. Number of points required for
     * this reward. Format: int64. minimum: 1. maximum: 10000000.
     * previous_attributes.points_cost.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. Whether the reward is active, paused, or archived. Value enum:
     * "active", "inactive", "archived". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the reward is active, paused, or archived. Value enum: "active", "inactive",
     * "archived". previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type
     * (Optional): string or null. The reward's kind. Set on create. Value enum: "discount".
     * previous_attributes.type.anyOf[1] (Value): string. The reward's kind. Set on create. Value
     * enum: "discount". previous_attributes.type.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the resource last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the resource last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". description (Required): string or null. Description
         * shown to buyers. Null when no description is set. minLength: 1. maxLength: 500. discount
         * (Required): {@link LoyaltyRewardDiscount}. The deal. An order keeps a copy when it
         * applies this reward. The discount buyers receive when they redeem a reward.
         * loyalty_program_id (Required): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
         * loyalty_reward_id (Required): string. The reward's Flint ID. pattern:
         * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. name (Required): string. Name shown in the catalog and on an order's
         * discount line. minLength: 1. maxLength: 255. points_cost (Required): integer. Number of
         * points required for this reward. Format: int64. minimum: 1. maximum: 10000000. status
         * (Required): string. Whether the reward is active, paused, or archived. Value enum:
         * "active", "inactive", "archived". type (Required): string. The reward's kind. Set on
         * create. Value enum: "discount". updated_at (Required): string. When the resource last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * Description shown to buyers. Null when no description is set. minLength: 1.
             * maxLength: 500.
             */
            "description": string | null;
            /**
             * The deal. An order keeps a copy when it applies this reward. The discount buyers
             * receive when they redeem a reward.
             */
            "discount": LoyaltyRewardDiscount;
            /**
             * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * The reward's Flint ID. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
             */
            "loyalty_reward_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * Name shown in the catalog and on an order's discount line. minLength: 1. maxLength:
             * 255.
             */
            "name": string;
            /**
             * Number of points required for this reward. Format: int64. minimum: 1. maximum:
             * 10000000.
             */
            "points_cost": number;
            /**
             * Whether the reward is active, paused, or archived. Value enum: "active", "inactive",
             * "archived".
             */
            "status": "active" | "inactive" | "archived" | (string & {});
            /** The reward's kind. Set on create. Value enum: "discount". */
            "type": "discount" | (string & {});
            /**
             * When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. created_at (Optional): string or null. When the
         * resource was created. created_at.anyOf[1] (Value): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. description (Optional): string or null. Description shown to buyers. Null
         * when no description is set. description.anyOf[1] (Value): string. Description shown to
         * buyers. Null when no description is set. minLength: 1. maxLength: 500.
         * description.anyOf[2] (Value): null. discount (Optional): {@link
         * LoyaltyRewardDiscountPreviousAttributes} or null. The deal. An order keeps a copy when
         * it applies this reward. discount.anyOf[1] (Value): {@link
         * LoyaltyRewardDiscountPreviousAttributes}. discount.anyOf[2] (Value): null.
         * loyalty_program_id (Optional): string or null. The program's Flint ID.
         * loyalty_program_id.anyOf[1] (Value): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
         * loyalty_program_id.anyOf[2] (Value): null. loyalty_reward_id (Optional): string or null.
         * The reward's Flint ID. loyalty_reward_id.anyOf[1] (Value): string. The reward's Flint
         * ID. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyr_01KEZF7C00GZKT1QDMQAHRE08N". loyalty_reward_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Name
         * shown in the catalog and on an order's discount line. name.anyOf[1] (Value): string.
         * Name shown in the catalog and on an order's discount line. minLength: 1. maxLength: 255.
         * name.anyOf[2] (Value): null. points_cost (Optional): integer or null. Number of points
         * required for this reward. points_cost.anyOf[1] (Value): integer. Number of points
         * required for this reward. Format: int64. minimum: 1. maximum: 10000000.
         * points_cost.anyOf[2] (Value): null. status (Optional): string or null. Whether the
         * reward is active, paused, or archived. Value enum: "active", "inactive", "archived".
         * status.anyOf[1] (Value): string. Whether the reward is active, paused, or archived.
         * Value enum: "active", "inactive", "archived". status.anyOf[2] (Value): null. type
         * (Optional): string or null. The reward's kind. Set on create. Value enum: "discount".
         * type.anyOf[1] (Value): string. The reward's kind. Set on create. Value enum: "discount".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. When the resource
         * last changed. updated_at.anyOf[1] (Value): string. When the resource last changed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null.
         * version (Optional): integer or null. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. version.anyOf[1]
         * (Value): integer. Persisted version of this resource's owned state. Expanded resources
         * and external observations can change independently. Format: uint64. minimum: 1.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Description shown to buyers. Null when no description is set. anyOf[1] (Value):
             * string. Description shown to buyers. Null when no description is set. minLength: 1.
             * maxLength: 500. anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * The deal. An order keeps a copy when it applies this reward. anyOf[1] (Value):
             * {@link LoyaltyRewardDiscountPreviousAttributes}. anyOf[2] (Value): null.
             */
            "discount"?: ((LoyaltyRewardDiscountPreviousAttributes) | (null));
            /**
             * The program's Flint ID. anyOf[1] (Value): string. The program's Flint ID. pattern:
             * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             * anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * The reward's Flint ID. anyOf[1] (Value): string. The reward's Flint ID. pattern:
             * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
             * anyOf[2] (Value): null.
             */
            "loyalty_reward_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Name shown in the catalog and on an order's discount line. anyOf[1] (Value): string.
             * Name shown in the catalog and on an order's discount line. minLength: 1. maxLength:
             * 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Number of points required for this reward. anyOf[1] (Value): integer. Number of
             * points required for this reward. Format: int64. minimum: 1. maximum: 10000000.
             * anyOf[2] (Value): null.
             */
            "points_cost"?: ((number) | (null));
            /**
             * Whether the reward is active, paused, or archived. Value enum: "active", "inactive",
             * "archived". anyOf[1] (Value): string. Whether the reward is active, paused, or
             * archived. Value enum: "active", "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * The reward's kind. Set on create. Value enum: "discount". anyOf[1] (Value): string.
             * The reward's kind. Set on create. Value enum: "discount". anyOf[2] (Value): null.
             */
            "type"?: (("discount" | (string & {})) | (null));
            /**
             * When the resource last changed. anyOf[1] (Value): string. When the resource last
             * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. anyOf[1] (Value): integer. Persisted version
             * of this resource's owned state. Expanded resources and external observations can
             * change independently. Format: uint64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "loyalty_reward.updated". */
    "event_type"?: "loyalty_reward.updated";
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
 * The `loyalty_reward.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LoyaltyRewardUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.description (Required): string or
     * null. Description shown to buyers. Null when no description is set. minLength: 1. maxLength:
     * 500. object.discount (Required): {@link LoyaltyRewardDiscount}. The deal. An order keeps a
     * copy when it applies this reward. The discount buyers receive when they redeem a reward.
     * object.loyalty_program_id (Required): string. The program's Flint ID. pattern:
     * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * object.loyalty_reward_id (Required): string. The reward's Flint ID. pattern:
     * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     * object.metadata (Required): {@link MetadataMap}. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Name shown in the catalog and on an
     * order's discount line. minLength: 1. maxLength: 255. object.points_cost (Required): integer.
     * Number of points required for this reward. Format: int64. minimum: 1. maximum: 10000000.
     * object.status (Required): string. Whether the reward is active, paused, or archived. Value
     * enum: "active", "inactive", "archived". object.type (Required): string. The reward's kind.
     * Set on create. Value enum: "discount". object.updated_at (Required): string. When the
     * resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Persisted version of this resource's owned state. Expanded resources
     * and external observations can change independently. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.description (Optional): string or null. Description shown
     * to buyers. Null when no description is set. previous_attributes.description.anyOf[1]
     * (Value): string. Description shown to buyers. Null when no description is set. minLength: 1.
     * maxLength: 500. previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.discount (Optional): {@link LoyaltyRewardDiscountPreviousAttributes} or
     * null. The deal. An order keeps a copy when it applies this reward.
     * previous_attributes.discount.anyOf[1] (Value): {@link
     * LoyaltyRewardDiscountPreviousAttributes}. previous_attributes.discount.anyOf[2] (Value):
     * null. previous_attributes.loyalty_program_id (Optional): string or null. The program's Flint
     * ID. previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The program's Flint ID.
     * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * previous_attributes.loyalty_program_id.anyOf[2] (Value): null.
     * previous_attributes.loyalty_reward_id (Optional): string or null. The reward's Flint ID.
     * previous_attributes.loyalty_reward_id.anyOf[1] (Value): string. The reward's Flint ID.
     * pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     * previous_attributes.loyalty_reward_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Name shown in the catalog and on an
     * order's discount line. previous_attributes.name.anyOf[1] (Value): string. Name shown in the
     * catalog and on an order's discount line. minLength: 1. maxLength: 255.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.points_cost (Optional):
     * integer or null. Number of points required for this reward.
     * previous_attributes.points_cost.anyOf[1] (Value): integer. Number of points required for
     * this reward. Format: int64. minimum: 1. maximum: 10000000.
     * previous_attributes.points_cost.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. Whether the reward is active, paused, or archived. Value enum:
     * "active", "inactive", "archived". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the reward is active, paused, or archived. Value enum: "active", "inactive",
     * "archived". previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type
     * (Optional): string or null. The reward's kind. Set on create. Value enum: "discount".
     * previous_attributes.type.anyOf[1] (Value): string. The reward's kind. Set on create. Value
     * enum: "discount". previous_attributes.type.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the resource last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the resource last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". description (Required): string or null. Description
         * shown to buyers. Null when no description is set. minLength: 1. maxLength: 500. discount
         * (Required): {@link LoyaltyRewardDiscount}. The deal. An order keeps a copy when it
         * applies this reward. The discount buyers receive when they redeem a reward.
         * loyalty_program_id (Required): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
         * loyalty_reward_id (Required): string. The reward's Flint ID. pattern:
         * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. name (Required): string. Name shown in the catalog and on an order's
         * discount line. minLength: 1. maxLength: 255. points_cost (Required): integer. Number of
         * points required for this reward. Format: int64. minimum: 1. maximum: 10000000. status
         * (Required): string. Whether the reward is active, paused, or archived. Value enum:
         * "active", "inactive", "archived". type (Required): string. The reward's kind. Set on
         * create. Value enum: "discount". updated_at (Required): string. When the resource last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * Description shown to buyers. Null when no description is set. minLength: 1.
             * maxLength: 500.
             */
            "description": string | null;
            /**
             * The deal. An order keeps a copy when it applies this reward. The discount buyers
             * receive when they redeem a reward.
             */
            "discount": LoyaltyRewardDiscount;
            /**
             * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * The reward's Flint ID. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
             */
            "loyalty_reward_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * Name shown in the catalog and on an order's discount line. minLength: 1. maxLength:
             * 255.
             */
            "name": string;
            /**
             * Number of points required for this reward. Format: int64. minimum: 1. maximum:
             * 10000000.
             */
            "points_cost": number;
            /**
             * Whether the reward is active, paused, or archived. Value enum: "active", "inactive",
             * "archived".
             */
            "status": "active" | "inactive" | "archived" | (string & {});
            /** The reward's kind. Set on create. Value enum: "discount". */
            "type": "discount" | (string & {});
            /**
             * When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. created_at (Optional): string or null. When the
         * resource was created. created_at.anyOf[1] (Value): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. description (Optional): string or null. Description shown to buyers. Null
         * when no description is set. description.anyOf[1] (Value): string. Description shown to
         * buyers. Null when no description is set. minLength: 1. maxLength: 500.
         * description.anyOf[2] (Value): null. discount (Optional): {@link
         * LoyaltyRewardDiscountPreviousAttributes} or null. The deal. An order keeps a copy when
         * it applies this reward. discount.anyOf[1] (Value): {@link
         * LoyaltyRewardDiscountPreviousAttributes}. discount.anyOf[2] (Value): null.
         * loyalty_program_id (Optional): string or null. The program's Flint ID.
         * loyalty_program_id.anyOf[1] (Value): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
         * loyalty_program_id.anyOf[2] (Value): null. loyalty_reward_id (Optional): string or null.
         * The reward's Flint ID. loyalty_reward_id.anyOf[1] (Value): string. The reward's Flint
         * ID. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyr_01KEZF7C00GZKT1QDMQAHRE08N". loyalty_reward_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Name
         * shown in the catalog and on an order's discount line. name.anyOf[1] (Value): string.
         * Name shown in the catalog and on an order's discount line. minLength: 1. maxLength: 255.
         * name.anyOf[2] (Value): null. points_cost (Optional): integer or null. Number of points
         * required for this reward. points_cost.anyOf[1] (Value): integer. Number of points
         * required for this reward. Format: int64. minimum: 1. maximum: 10000000.
         * points_cost.anyOf[2] (Value): null. status (Optional): string or null. Whether the
         * reward is active, paused, or archived. Value enum: "active", "inactive", "archived".
         * status.anyOf[1] (Value): string. Whether the reward is active, paused, or archived.
         * Value enum: "active", "inactive", "archived". status.anyOf[2] (Value): null. type
         * (Optional): string or null. The reward's kind. Set on create. Value enum: "discount".
         * type.anyOf[1] (Value): string. The reward's kind. Set on create. Value enum: "discount".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. When the resource
         * last changed. updated_at.anyOf[1] (Value): string. When the resource last changed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null.
         * version (Optional): integer or null. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. version.anyOf[1]
         * (Value): integer. Persisted version of this resource's owned state. Expanded resources
         * and external observations can change independently. Format: uint64. minimum: 1.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Description shown to buyers. Null when no description is set. anyOf[1] (Value):
             * string. Description shown to buyers. Null when no description is set. minLength: 1.
             * maxLength: 500. anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * The deal. An order keeps a copy when it applies this reward. anyOf[1] (Value):
             * {@link LoyaltyRewardDiscountPreviousAttributes}. anyOf[2] (Value): null.
             */
            "discount"?: ((LoyaltyRewardDiscountPreviousAttributes) | (null));
            /**
             * The program's Flint ID. anyOf[1] (Value): string. The program's Flint ID. pattern:
             * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             * anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * The reward's Flint ID. anyOf[1] (Value): string. The reward's Flint ID. pattern:
             * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
             * anyOf[2] (Value): null.
             */
            "loyalty_reward_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Name shown in the catalog and on an order's discount line. anyOf[1] (Value): string.
             * Name shown in the catalog and on an order's discount line. minLength: 1. maxLength:
             * 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Number of points required for this reward. anyOf[1] (Value): integer. Number of
             * points required for this reward. Format: int64. minimum: 1. maximum: 10000000.
             * anyOf[2] (Value): null.
             */
            "points_cost"?: ((number) | (null));
            /**
             * Whether the reward is active, paused, or archived. Value enum: "active", "inactive",
             * "archived". anyOf[1] (Value): string. Whether the reward is active, paused, or
             * archived. Value enum: "active", "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * The reward's kind. Set on create. Value enum: "discount". anyOf[1] (Value): string.
             * The reward's kind. Set on create. Value enum: "discount". anyOf[2] (Value): null.
             */
            "type"?: (("discount" | (string & {})) | (null));
            /**
             * When the resource last changed. anyOf[1] (Value): string. When the resource last
             * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. anyOf[1] (Value): integer. Persisted version
             * of this resource's owned state. Expanded resources and external observations can
             * change independently. Format: uint64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "loyalty_reward.updated". */
    "event_type"?: "loyalty_reward.updated";
});
export type LoyaltyRewardsCreateParams = (InputValue<CreateLoyaltyRewardRequestInput>)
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
export type LoyaltyRewardsDeleteParams = LoyaltyAccountsDeleteParams;
export type LoyaltyRewardsGetParams = DisputesAcceptParams;
export type LoyaltyRewardsListParams = {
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
     * Exact loyalty program ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     */
    "loyalty_program_id"?: InputValue<string>;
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
export type LoyaltyRewardsUpdateParams = (InputValue<UpdateLoyaltyRewardRequestInput>)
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
/** The `spend` variant of `LoyaltyEarningRule`. */
export type LoyaltySpendEarningRule = {
    /**
     * Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts,
     * order.merchandise_subtotal_after_line_item_discounts, customer.segment, or
     * customer.is_merchant_verified. Null when the rule has no additional conditions. anyOf[1]
     * (Value): {@link PromotionRuleGroup}. A rule group is an object with exactly one nonempty all
     * (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are
     * invalid. Omit the field for no rules, or send null where the field is clearable. Responses
     * list rules before nested groups. Under any, a nested group containing only one rule reads
     * back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups. anyOf[2] (Value): null.
     */
    "eligibility_rules": ((PromotionRuleGroup) | (null) | (unknown));
    /**
     * Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id,
     * or line_item.categories. Null when the rule has no additional conditions. anyOf[1] (Value):
     * {@link PromotionRuleGroup}. A rule group is an object with exactly one nonempty all (AND) or
     * any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid.
     * Omit the field for no rules, or send null where the field is clearable. Responses list rules
     * before nested groups. Under any, a nested group containing only one rule reads back as that
     * rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal
     * scope. These deterministic normalizations stabilize after one round trip.
     * matched_items.subtotal sums the line items matched by the line_item.* rules in the same all
     * group, including its nested groups. anyOf[2] (Value): null.
     */
    "item_rules": ((PromotionRuleGroup) | (null) | (unknown));
    /**
     * The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern:
     * ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS".
     */
    "loyalty_earning_rule_id": string;
    /** Name shown to buyers. Null when the rule has no name. minLength: 1. maxLength: 255. */
    "name": string | null;
    /**
     * Number of points earned each time this rule awards points. Format: int64. minimum: 1.
     * maximum: 1000000.
     */
    "points": number;
    /**
     * When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@link
     * PromotionSchedule}. The time window in which an earning rule applies. anyOf[2] (Value):
     * null.
     */
    "schedule": ((PromotionSchedule) | (null));
    /**
     * Replaced as a whole: send the amount and currency. Each full unit of this spend earns the
     * rule's points. amount (Required): integer string. Amount in cents required to earn one
     * increment of points. Use an integer string (decimal digits), not a floating-point number.
     * Format: int64. minimum: 1. currency (Required): string. Uses ISO 4217 currency codes. Value
     * enum: "USD".
     */
    "spend_money": {
        /**
         * Amount in cents required to earn one increment of points. Use an integer string (decimal
         * digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}`;
        /** Uses ISO 4217 currency codes. Value enum: "USD". */
        "currency": "USD" | (string & {});
    };
    /** Selects how the rule earns points. Value enum: "spend". */
    "type": "spend" | (string & {});
};
/** The `spend` variant of `LoyaltyEarningRuleCreateInput`. */
export type LoyaltySpendEarningRuleCreateRequest = {
    /**
     * Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts,
     * order.merchandise_subtotal_after_line_item_discounts, customer.segment, or
     * customer.is_merchant_verified. anyOf[1] (Value): {@link PromotionRuleGroupRequest}. A rule
     * group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested
     * groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or
     * send null where the field is clearable. Responses list rules before nested groups. Under
     * any, a nested group containing only one rule reads back as that rule. Under all, nested
     * groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic
     * normalizations stabilize after one round trip. matched_items.subtotal sums the line items
     * matched by the line_item.* rules in the same all group, including its nested groups.
     * anyOf[2] (Value): null.
     */
    "eligibility_rules"?: ((PromotionRuleGroupRequest) | (null) | (unknown));
    /**
     * Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id,
     * or line_item.categories. anyOf[1] (Value): {@link PromotionRuleGroupRequest}. A rule group
     * is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested
     * groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or
     * send null where the field is clearable. Responses list rules before nested groups. Under
     * any, a nested group containing only one rule reads back as that rule. Under all, nested
     * groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic
     * normalizations stabilize after one round trip. matched_items.subtotal sums the line items
     * matched by the line_item.* rules in the same all group, including its nested groups.
     * anyOf[2] (Value): null.
     */
    "item_rules"?: ((PromotionRuleGroupRequest) | (null) | (unknown));
    /**
     * Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name"?: string | null;
    /**
     * Number of points earned each time this rule awards points. Format: int64. minimum: 1.
     * maximum: 1000000.
     */
    "points": number;
    /**
     * When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@link
     * PromotionSchedule}. Replaced as a whole: send every schedule field you want to keep.
     * minProperties: 1. anyOf[2] (Value): null.
     */
    "schedule"?: ((PromotionSchedule) | (null));
    /**
     * Replaced as a whole: send the amount and currency. Each full unit of this spend earns the
     * rule's points. amount (Required): integer string. Amount in cents required to earn one
     * increment of points. Use an integer string (decimal digits), not a floating-point number.
     * Format: int64. minimum: 1. currency (Required): string. Uses ISO 4217 currency codes. Value
     * enum: "USD".
     */
    "spend_money": {
        /**
         * Amount in cents required to earn one increment of points. Use an integer string (decimal
         * digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}`;
        /** Uses ISO 4217 currency codes. Value enum: "USD". */
        "currency": "USD" | (string & {});
    };
    /** Selects how the rule earns points. Value enum: "spend". */
    "type": "spend" | (string & {});
};
/** The `spend` variant of `LoyaltyEarningRuleCreateInput`. */
export type LoyaltySpendEarningRuleCreateRequestInput = {
    /**
     * Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts,
     * order.merchandise_subtotal_after_line_item_discounts, customer.segment, or
     * customer.is_merchant_verified. anyOf[1] (Value): {@link PromotionRuleGroupRequestInput}. A
     * rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
     * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no
     * rules, or send null where the field is clearable. Responses list rules before nested groups.
     * Under any, a nested group containing only one rule reads back as that rule. Under all,
     * nested groups keep their boundaries to preserve matched_items.subtotal scope. These
     * deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the
     * line items matched by the line_item.* rules in the same all group, including its nested
     * groups. anyOf[2] (Value): null.
     */
    "eligibility_rules"?: ((PromotionRuleGroupRequestInput) | (null));
    /**
     * Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id,
     * or line_item.categories. anyOf[1] (Value): {@link PromotionRuleGroupRequestInput}. A rule
     * group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested
     * groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or
     * send null where the field is clearable. Responses list rules before nested groups. Under
     * any, a nested group containing only one rule reads back as that rule. Under all, nested
     * groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic
     * normalizations stabilize after one round trip. matched_items.subtotal sums the line items
     * matched by the line_item.* rules in the same all group, including its nested groups.
     * anyOf[2] (Value): null.
     */
    "item_rules"?: ((PromotionRuleGroupRequestInput) | (null));
    /**
     * Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name"?: string | null;
    /**
     * Number of points earned each time this rule awards points. Format: int64. minimum: 1.
     * maximum: 1000000.
     */
    "points": number;
    /**
     * When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@link
     * LoyaltyEarningScheduleRequestInput}. Replaced as a whole: send every schedule field you want
     * to keep. minProperties: 1. anyOf[2] (Value): null.
     */
    "schedule"?: ((LoyaltyEarningScheduleRequestInput) | (null));
    /**
     * Replaced as a whole: send the amount and currency. Each full unit of this spend earns the
     * rule's points. amount (Required): integer string. Amount in cents required to earn one
     * increment of points. Use an integer string (decimal digits), not a floating-point number.
     * Format: int64. minimum: 1. currency (Required): string. Uses ISO 4217 currency codes. Value
     * enum: "USD".
     */
    "spend_money": {
        /**
         * Amount in cents required to earn one increment of points. Use an integer string (decimal
         * digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}` | bigint;
        /** Uses ISO 4217 currency codes. Value enum: "USD". */
        "currency": "USD";
    };
    /** Selects how the rule earns points. Value enum: "spend". */
    "type": "spend";
};
export type LoyaltySpendEarningRulePreviousAttributes = {
    /**
     * Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts,
     * order.merchandise_subtotal_after_line_item_discounts, customer.segment, or
     * customer.is_merchant_verified. Null when the rule has no additional conditions. anyOf[1]
     * (Value): ({@link PromotionRuleGroupPreviousAttributes} or null). Matches orders by
     * order.subtotal, order.merchandise_subtotal_before_discounts,
     * order.merchandise_subtotal_after_line_item_discounts, customer.segment, or
     * customer.is_merchant_verified. Null when the rule has no additional conditions.
     * anyOf[1].anyOf[1] (Value): {@link PromotionRuleGroupPreviousAttributes}. A rule group is an
     * object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups.
     * Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null
     * where the field is clearable. Responses list rules before nested groups. Under any, a nested
     * group containing only one rule reads back as that rule. Under all, nested groups keep their
     * boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
     * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
     * line_item.* rules in the same all group, including its nested groups. anyOf[1].anyOf[2]
     * (Value): null. anyOf[2] (Value): null.
     */
    "eligibility_rules"?: (((((PromotionRuleGroupPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
    /**
     * Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id,
     * or line_item.categories. Null when the rule has no additional conditions. anyOf[1] (Value):
     * ({@link PromotionRuleGroupPreviousAttributes} or null). Matches eligible items by
     * line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
     * Null when the rule has no additional conditions. anyOf[1].anyOf[1] (Value): {@link
     * PromotionRuleGroupPreviousAttributes}. A rule group is an object with exactly one nonempty
     * all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key
     * are invalid. Omit the field for no rules, or send null where the field is clearable.
     * Responses list rules before nested groups. Under any, a nested group containing only one
     * rule reads back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups. anyOf[1].anyOf[2] (Value): null. anyOf[2]
     * (Value): null.
     */
    "item_rules"?: (((((PromotionRuleGroupPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
    /**
     * The owned rule ID. Omit on update to add a new rule. anyOf[1] (Value): string. The owned
     * rule ID. Omit on update to add a new rule. minLength: 1. pattern:
     * ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS". anyOf[2]
     * (Value): null.
     */
    "loyalty_earning_rule_id"?: ((string) | (null));
    /**
     * Name shown to buyers. Null when the rule has no name. anyOf[1] (Value): string. Name shown
     * to buyers. Null when the rule has no name. minLength: 1. maxLength: 255. anyOf[2] (Value):
     * null.
     */
    "name"?: ((string) | (null));
    /**
     * Number of points earned each time this rule awards points. anyOf[1] (Value): integer. Number
     * of points earned each time this rule awards points. Format: int64. minimum: 1. maximum:
     * 1000000. anyOf[2] (Value): null.
     */
    "points"?: ((number) | (null));
    /**
     * When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@link
     * PromotionSchedulePreviousAttributes}. anyOf[2] (Value): null.
     */
    "schedule"?: ((PromotionSchedulePreviousAttributes) | (null));
    /**
     * Replaced as a whole: send the amount and currency. Each full unit of this spend earns the
     * rule's points. anyOf[1] (Value): object. anyOf[1].amount (Optional): integer string or null.
     * Amount in cents required to earn one increment of points. anyOf[1].amount.anyOf[1] (Value):
     * integer string. Amount in cents required to earn one increment of points. Use an integer
     * string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
     * anyOf[1].amount.anyOf[2] (Value): null. anyOf[1].currency (Optional): string or null. Uses
     * ISO 4217 currency codes. Value enum: "USD". anyOf[1].currency.anyOf[1] (Value): string. Uses
     * ISO 4217 currency codes. Value enum: "USD". anyOf[1].currency.anyOf[2] (Value): null.
     * anyOf[2] (Value): null.
     */
    "spend_money"?: (({
        /**
         * Amount in cents required to earn one increment of points. anyOf[1] (Value): integer
         * string. Amount in cents required to earn one increment of points. Use an integer string
         * (decimal digits), not a floating-point number. Format: int64. minimum: 1. anyOf[2]
         * (Value): null.
         */
        "amount"?: ((`${bigint}`) | (null));
        /**
         * Uses ISO 4217 currency codes. Value enum: "USD". anyOf[1] (Value): string. Uses ISO 4217
         * currency codes. Value enum: "USD". anyOf[2] (Value): null.
         */
        "currency"?: (("USD" | (string & {})) | (null));
    })
        | (null));
    /**
     * Selects how the rule earns points. Value enum: "spend". anyOf[1] (Value): string. Selects
     * how the rule earns points. Value enum: "spend". anyOf[2] (Value): null.
     */
    "type"?: (("spend" | (string & {})) | (null));
};
/** The `spend` variant of `LoyaltyEarningRuleUpdateInput`. */
export type LoyaltySpendEarningRuleUpdateRequest = {
    /**
     * Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts,
     * order.merchandise_subtotal_after_line_item_discounts, customer.segment, or
     * customer.is_merchant_verified. anyOf[1] (Value): {@link PromotionRuleGroupRequest}. A rule
     * group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested
     * groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or
     * send null where the field is clearable. Responses list rules before nested groups. Under
     * any, a nested group containing only one rule reads back as that rule. Under all, nested
     * groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic
     * normalizations stabilize after one round trip. matched_items.subtotal sums the line items
     * matched by the line_item.* rules in the same all group, including its nested groups.
     * anyOf[2] (Value): null.
     */
    "eligibility_rules"?: ((PromotionRuleGroupRequest) | (null) | (unknown));
    /**
     * Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id,
     * or line_item.categories. anyOf[1] (Value): {@link PromotionRuleGroupRequest}. A rule group
     * is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested
     * groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or
     * send null where the field is clearable. Responses list rules before nested groups. Under
     * any, a nested group containing only one rule reads back as that rule. Under all, nested
     * groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic
     * normalizations stabilize after one round trip. matched_items.subtotal sums the line items
     * matched by the line_item.* rules in the same all group, including its nested groups.
     * anyOf[2] (Value): null.
     */
    "item_rules"?: ((PromotionRuleGroupRequest) | (null) | (unknown));
    /**
     * The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern:
     * ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS".
     */
    "loyalty_earning_rule_id"?: string;
    /**
     * Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name"?: string | null;
    /**
     * Number of points earned each time this rule awards points. Format: int64. minimum: 1.
     * maximum: 1000000.
     */
    "points": number;
    /**
     * When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@link
     * PromotionSchedule}. Replaced as a whole: send every schedule field you want to keep.
     * minProperties: 1. anyOf[2] (Value): null.
     */
    "schedule"?: ((PromotionSchedule) | (null));
    /**
     * Replaced as a whole: send the amount and currency. Each full unit of this spend earns the
     * rule's points. amount (Required): integer string. Amount in cents required to earn one
     * increment of points. Use an integer string (decimal digits), not a floating-point number.
     * Format: int64. minimum: 1. currency (Required): string. Uses ISO 4217 currency codes. Value
     * enum: "USD".
     */
    "spend_money": {
        /**
         * Amount in cents required to earn one increment of points. Use an integer string (decimal
         * digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}`;
        /** Uses ISO 4217 currency codes. Value enum: "USD". */
        "currency": "USD" | (string & {});
    };
    /** Selects how the rule earns points. Value enum: "spend". */
    "type": "spend" | (string & {});
};
/** The `spend` variant of `LoyaltyEarningRuleUpdateInput`. */
export type LoyaltySpendEarningRuleUpdateRequestInput = {
    /**
     * Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts,
     * order.merchandise_subtotal_after_line_item_discounts, customer.segment, or
     * customer.is_merchant_verified. anyOf[1] (Value): {@link PromotionRuleGroupRequestInput}. A
     * rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
     * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no
     * rules, or send null where the field is clearable. Responses list rules before nested groups.
     * Under any, a nested group containing only one rule reads back as that rule. Under all,
     * nested groups keep their boundaries to preserve matched_items.subtotal scope. These
     * deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the
     * line items matched by the line_item.* rules in the same all group, including its nested
     * groups. anyOf[2] (Value): null.
     */
    "eligibility_rules"?: ((PromotionRuleGroupRequestInput) | (null));
    /**
     * Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id,
     * or line_item.categories. anyOf[1] (Value): {@link PromotionRuleGroupRequestInput}. A rule
     * group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested
     * groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or
     * send null where the field is clearable. Responses list rules before nested groups. Under
     * any, a nested group containing only one rule reads back as that rule. Under all, nested
     * groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic
     * normalizations stabilize after one round trip. matched_items.subtotal sums the line items
     * matched by the line_item.* rules in the same all group, including its nested groups.
     * anyOf[2] (Value): null.
     */
    "item_rules"?: ((PromotionRuleGroupRequestInput) | (null));
    /**
     * The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern:
     * ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS".
     */
    "loyalty_earning_rule_id"?: string;
    /**
     * Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name"?: string | null;
    /**
     * Number of points earned each time this rule awards points. Format: int64. minimum: 1.
     * maximum: 1000000.
     */
    "points": number;
    /**
     * When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@link
     * LoyaltyEarningScheduleRequestInput}. Replaced as a whole: send every schedule field you want
     * to keep. minProperties: 1. anyOf[2] (Value): null.
     */
    "schedule"?: ((LoyaltyEarningScheduleRequestInput) | (null));
    /**
     * Replaced as a whole: send the amount and currency. Each full unit of this spend earns the
     * rule's points. amount (Required): integer string. Amount in cents required to earn one
     * increment of points. Use an integer string (decimal digits), not a floating-point number.
     * Format: int64. minimum: 1. currency (Required): string. Uses ISO 4217 currency codes. Value
     * enum: "USD".
     */
    "spend_money": {
        /**
         * Amount in cents required to earn one increment of points. Use an integer string (decimal
         * digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}` | bigint;
        /** Uses ISO 4217 currency codes. Value enum: "USD". */
        "currency": "USD";
    };
    /** Selects how the rule earns points. Value enum: "spend". */
    "type": "spend";
};
/** An immutable signed change to a loyalty account's points balance. */
export type LoyaltyTransaction = {
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /** Description shown to the buyer. Null when no description is recorded. maxLength: 255. */
    "description": string | null;
    /**
     * Points per earning rule for program earns and earn reversals. Null when no program earning
     * rules contributed to the posting. [] (Value): {@link LoyaltyTransactionEarning}. The points
     * contributed by one earning rule.
     */
    "earnings": Array<LoyaltyTransactionEarning> | null;
    /**
     * The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     */
    "loyalty_account_id": string;
    /**
     * The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     */
    "loyalty_program_id": string;
    /**
     * The related reward ID for a redemption or redemption reversal. Null when the posting has no
     * associated reward. The reward must belong to the account's program. pattern:
     * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     */
    "loyalty_reward_id": string | null;
    /**
     * The Flint ID of the transaction. pattern: ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyt_01KEZF7C00T5DD31YDX4MD4FSK".
     */
    "loyalty_transaction_id": string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /**
     * The related order ID. Null when the posting has no associated order. On an API posting this
     * labels the transaction without affecting order earning. pattern:
     * ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string | null;
    /** Whether Flint or an API caller posted this entry. Value enum: "program", "api". */
    "origin": "program" | "api" | (string & {});
    /** The signed change to the account's balance. Always nonzero. Format: int64. */
    "points": number;
    /**
     * Why points were added or removed. Value enum: "earn", "earn_reversal", "redeem",
     * "redeem_reversal", "adjustment", "forfeiture".
     */
    "transaction_type": "earn"
        | "earn_reversal"
        | "redeem"
        | "redeem_reversal"
        | "adjustment"
        | "forfeiture"
        | (string & {});
};
export type LoyaltyTransactionCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "customer_id": string;
            "description": string | null;
            "earnings": Array<LoyaltyTransactionEarning> | null;
            "loyalty_account_id": string;
            "loyalty_program_id": string;
            "loyalty_reward_id": string | null;
            "loyalty_transaction_id": string;
            "metadata": MetadataMap;
            "order_id": string | null;
            "origin": "program" | "api" | (string & {});
            "points": number;
            "transaction_type": "earn"
                | "earn_reversal"
                | "redeem"
                | "redeem_reversal"
                | "adjustment"
                | "forfeiture"
                | (string & {});
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "loyalty_transaction.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "customer_id": string;
            "description": string | null;
            "earnings": Array<LoyaltyTransactionEarning> | null;
            "loyalty_account_id": string;
            "loyalty_program_id": string;
            "loyalty_reward_id": string | null;
            "loyalty_transaction_id": string;
            "metadata": MetadataMap;
            "order_id": string | null;
            "origin": "program" | "api" | (string & {});
            "points": number;
            "transaction_type": "earn"
                | "earn_reversal"
                | "redeem"
                | "redeem_reversal"
                | "adjustment"
                | "forfeiture"
                | (string & {});
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "loyalty_transaction.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_transaction.created";
});
/**
 * The `loyalty_transaction.created` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type LoyaltyTransactionCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id (Required): string.
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.description (Required): string or null. Description
     * shown to the buyer. Null when no description is recorded. maxLength: 255. object.earnings
     * (Required): Array of {@link LoyaltyTransactionEarning} or null. Points per earning rule for
     * program earns and earn reversals. Null when no program earning rules contributed to the
     * posting. object.earnings[] (Value): {@link LoyaltyTransactionEarning}. The points
     * contributed by one earning rule. object.loyalty_account_id (Required): string. The Flint ID
     * of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". object.loyalty_program_id (Required): string. The Flint ID
     * of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.loyalty_reward_id (Required): string or null. The
     * related reward ID for a redemption or redemption reversal. Null when the posting has no
     * associated reward. The reward must belong to the account's program. pattern:
     * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     * object.loyalty_transaction_id (Required): string. The Flint ID of the transaction. pattern:
     * ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyt_01KEZF7C00T5DD31YDX4MD4FSK".
     * object.metadata (Required): {@link MetadataMap}. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.order_id (Required): string or null. The related order ID. Null
     * when the posting has no associated order. On an API posting this labels the transaction
     * without affecting order earning. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.origin (Required): string. Whether Flint or an API
     * caller posted this entry. Value enum: "program", "api". object.points (Required): integer.
     * The signed change to the account's balance. Always nonzero. Format: int64.
     * object.transaction_type (Required): string. Why points were added or removed. Value enum:
     * "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". customer_id (Required): string. The Flint ID of the
         * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". description (Required): string or null. Description
         * shown to the buyer. Null when no description is recorded. maxLength: 255. earnings
         * (Required): Array of {@link LoyaltyTransactionEarning} or null. Points per earning rule
         * for program earns and earn reversals. Null when no program earning rules contributed to
         * the posting. earnings[] (Value): {@link LoyaltyTransactionEarning}. The points
         * contributed by one earning rule. loyalty_account_id (Required): string. The Flint ID of
         * the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". loyalty_program_id (Required): string. The Flint ID of
         * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_reward_id (Required): string or null. The
         * related reward ID for a redemption or redemption reversal. Null when the posting has no
         * associated reward. The reward must belong to the account's program. pattern:
         * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
         * loyalty_transaction_id (Required): string. The Flint ID of the transaction. pattern:
         * ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyt_01KEZF7C00T5DD31YDX4MD4FSK". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order_id (Required): string or null. The related order ID. Null when the
         * posting has no associated order. On an API posting this labels the transaction without
         * affecting order earning. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". origin (Required): string. Whether Flint or an API
         * caller posted this entry. Value enum: "program", "api". points (Required): integer. The
         * signed change to the account's balance. Always nonzero. Format: int64. transaction_type
         * (Required): string. Why points were added or removed. Value enum: "earn",
         * "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture".
         */
        "object": {
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * Description shown to the buyer. Null when no description is recorded. maxLength:
             * 255.
             */
            "description": string | null;
            /**
             * Points per earning rule for program earns and earn reversals. Null when no program
             * earning rules contributed to the posting. [] (Value): {@link
             * LoyaltyTransactionEarning}. The points contributed by one earning rule.
             */
            "earnings": Array<LoyaltyTransactionEarning> | null;
            /**
             * The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
             */
            "loyalty_account_id": string;
            /**
             * The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * The related reward ID for a redemption or redemption reversal. Null when the posting
             * has no associated reward. The reward must belong to the account's program. pattern:
             * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
             */
            "loyalty_reward_id": string | null;
            /**
             * The Flint ID of the transaction. pattern: ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
             * Example: "lyt_01KEZF7C00T5DD31YDX4MD4FSK".
             */
            "loyalty_transaction_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The related order ID. Null when the posting has no associated order. On an API
             * posting this labels the transaction without affecting order earning. pattern:
             * ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /** Whether Flint or an API caller posted this entry. Value enum: "program", "api". */
            "origin": "program" | "api" | (string & {});
            /** The signed change to the account's balance. Always nonzero. Format: int64. */
            "points": number;
            /**
             * Why points were added or removed. Value enum: "earn", "earn_reversal", "redeem",
             * "redeem_reversal", "adjustment", "forfeiture".
             */
            "transaction_type": "earn"
                | "earn_reversal"
                | "redeem"
                | "redeem_reversal"
                | "adjustment"
                | "forfeiture"
                | (string & {});
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "loyalty_transaction.created". */
    "event_type"?: "loyalty_transaction.created";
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
 * The `loyalty_transaction.created` webhook payload for the `merchant` event source. Fields shared
 * by merchant webhook payloads.
 */
export type LoyaltyTransactionCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id (Required): string.
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.description (Required): string or null. Description
     * shown to the buyer. Null when no description is recorded. maxLength: 255. object.earnings
     * (Required): Array of {@link LoyaltyTransactionEarning} or null. Points per earning rule for
     * program earns and earn reversals. Null when no program earning rules contributed to the
     * posting. object.earnings[] (Value): {@link LoyaltyTransactionEarning}. The points
     * contributed by one earning rule. object.loyalty_account_id (Required): string. The Flint ID
     * of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". object.loyalty_program_id (Required): string. The Flint ID
     * of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.loyalty_reward_id (Required): string or null. The
     * related reward ID for a redemption or redemption reversal. Null when the posting has no
     * associated reward. The reward must belong to the account's program. pattern:
     * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     * object.loyalty_transaction_id (Required): string. The Flint ID of the transaction. pattern:
     * ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyt_01KEZF7C00T5DD31YDX4MD4FSK".
     * object.metadata (Required): {@link MetadataMap}. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.order_id (Required): string or null. The related order ID. Null
     * when the posting has no associated order. On an API posting this labels the transaction
     * without affecting order earning. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.origin (Required): string. Whether Flint or an API
     * caller posted this entry. Value enum: "program", "api". object.points (Required): integer.
     * The signed change to the account's balance. Always nonzero. Format: int64.
     * object.transaction_type (Required): string. Why points were added or removed. Value enum:
     * "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". customer_id (Required): string. The Flint ID of the
         * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". description (Required): string or null. Description
         * shown to the buyer. Null when no description is recorded. maxLength: 255. earnings
         * (Required): Array of {@link LoyaltyTransactionEarning} or null. Points per earning rule
         * for program earns and earn reversals. Null when no program earning rules contributed to
         * the posting. earnings[] (Value): {@link LoyaltyTransactionEarning}. The points
         * contributed by one earning rule. loyalty_account_id (Required): string. The Flint ID of
         * the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". loyalty_program_id (Required): string. The Flint ID of
         * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_reward_id (Required): string or null. The
         * related reward ID for a redemption or redemption reversal. Null when the posting has no
         * associated reward. The reward must belong to the account's program. pattern:
         * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
         * loyalty_transaction_id (Required): string. The Flint ID of the transaction. pattern:
         * ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyt_01KEZF7C00T5DD31YDX4MD4FSK". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order_id (Required): string or null. The related order ID. Null when the
         * posting has no associated order. On an API posting this labels the transaction without
         * affecting order earning. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". origin (Required): string. Whether Flint or an API
         * caller posted this entry. Value enum: "program", "api". points (Required): integer. The
         * signed change to the account's balance. Always nonzero. Format: int64. transaction_type
         * (Required): string. Why points were added or removed. Value enum: "earn",
         * "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture".
         */
        "object": {
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * Description shown to the buyer. Null when no description is recorded. maxLength:
             * 255.
             */
            "description": string | null;
            /**
             * Points per earning rule for program earns and earn reversals. Null when no program
             * earning rules contributed to the posting. [] (Value): {@link
             * LoyaltyTransactionEarning}. The points contributed by one earning rule.
             */
            "earnings": Array<LoyaltyTransactionEarning> | null;
            /**
             * The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
             */
            "loyalty_account_id": string;
            /**
             * The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * The related reward ID for a redemption or redemption reversal. Null when the posting
             * has no associated reward. The reward must belong to the account's program. pattern:
             * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
             */
            "loyalty_reward_id": string | null;
            /**
             * The Flint ID of the transaction. pattern: ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
             * Example: "lyt_01KEZF7C00T5DD31YDX4MD4FSK".
             */
            "loyalty_transaction_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The related order ID. Null when the posting has no associated order. On an API
             * posting this labels the transaction without affecting order earning. pattern:
             * ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /** Whether Flint or an API caller posted this entry. Value enum: "program", "api". */
            "origin": "program" | "api" | (string & {});
            /** The signed change to the account's balance. Always nonzero. Format: int64. */
            "points": number;
            /**
             * Why points were added or removed. Value enum: "earn", "earn_reversal", "redeem",
             * "redeem_reversal", "adjustment", "forfeiture".
             */
            "transaction_type": "earn"
                | "earn_reversal"
                | "redeem"
                | "redeem_reversal"
                | "adjustment"
                | "forfeiture"
                | (string & {});
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "loyalty_transaction.created". */
    "event_type"?: "loyalty_transaction.created";
});
/** The points contributed by one earning rule. */
export type LoyaltyTransactionEarning = {
    /** The rule's name when points were posted. Null when the rule had no name. */
    "name": string | null;
    /** Signed points contributed by this rule. Format: int64. */
    "points": number;
    /** The type of the earning rule. Value enum: "spend", "order", "item", "enrollment". */
    "type": "spend" | "order" | "item" | "enrollment" | (string & {});
};
/** A page of `LoyaltyTransaction` objects. */
export type LoyaltyTransactionListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * LoyaltyTransaction}. An immutable signed change to a loyalty account's points balance.
     */
    "data": Array<LoyaltyTransaction>;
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
/** A response containing `LoyaltyTransaction` data. */
export type LoyaltyTransactionResponse = {
    /**
     * Resource, collection, or operation result returned by this request. An immutable signed
     * change to a loyalty account's points balance.
     */
    "data": LoyaltyTransaction;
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
export type LoyaltyTransactionsCreateParams = (InputValue<CreateLoyaltyTransactionRequestInput>)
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
export type LoyaltyTransactionsGetParams = DisputesAcceptParams;
export type LoyaltyTransactionsListParams = {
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
     * Exact loyalty account ID. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     */
    "loyalty_account_id"?: InputValue<string>;
    /**
     * Exact order ID. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: InputValue<string>;
    /**
     * Match any supplied transaction type. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "earn", "earn_reversal", "redeem", "redeem_reversal",
     * "adjustment", "forfeiture". Value enum: "earn", "earn_reversal", "redeem",
     * "redeem_reversal", "adjustment", "forfeiture". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment",
     * "forfeiture". anyOf[1][] (Value): string. Value enum: "earn", "earn_reversal", "redeem",
     * "redeem_reversal", "adjustment", "forfeiture". anyOf[2] (Value): string. Value enum: "earn",
     * "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture".
     */
    "transaction_type"?: InputValue<("earn" | "earn_reversal" | "redeem" | "redeem_reversal" | "adjustment" | "forfeiture")
        | readonly ("earn" | "earn_reversal" | "redeem" | "redeem_reversal" | "adjustment" | "forfeiture")[]>;
    /**
     * Match any supplied transaction origin. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "program", "api". Value enum: "program", "api". anyOf[1]
     * (Value): Array of string. minItems: 1. [] enum: "program", "api". anyOf[1][] (Value):
     * string. Value enum: "program", "api". anyOf[2] (Value): string. Value enum: "program",
     * "api".
     */
    "origin"?: InputValue<("program" | "api") | readonly ("program" | "api")[]>;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /**
     * Exact customer ID. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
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
/**
 * A discount you apply by hand to an order, with a name, an amount, and the order, line items, or
 * charges it applies to.
 */
export type ManualDiscountRequest = {
    /**
     * Fixed discount to apply to the order. The amount and every computed order amount must not
     * exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above
     * this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field.
     * Lower payment option limits can apply. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Which part of the order the discount reduces. Value enum: "order", "line_item",
     * "service_charge".
     */
    "discount_class"?: "order" | "line_item" | "service_charge" | (string & {});
    /**
     * Name of the discount. Surrounding whitespace is trimmed before length validation. A supplied
     * value cannot be blank; use null where clearing is supported. minLength: 1.
     */
    "name": string;
    /**
     * IDs of the charges this discount reduces. [] (Value): string. minLength: 1. Example:
     * "och_01KEZF7C00XX8AKACP0GHKFWWT".
     */
    "order_charge_ids"?: Array<string>;
    /**
     * IDs of the order line items this discount applies to. [] (Value): string. minLength: 1.
     * Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_ids"?: Array<string>;
    /**
     * Whether the discount applies to the whole order or to specific line items. Send
     * `discount_class` instead of `scope`; a conflicting pair is refused. Value enum: "order",
     * "line_item".
     */
    "scope"?: "order" | "line_item" | (string & {});
};
/**
 * A discount you apply by hand to an order, with a name, an amount, and the order, line items, or
 * charges it applies to.
 */
export type ManualDiscountRequestInput = {
    /**
     * Fixed discount to apply to the order. The amount and every computed order amount must not
     * exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above
     * this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field.
     * Lower payment option limits can apply. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValueInput;
    /**
     * Which part of the order the discount reduces. Value enum: "order", "line_item",
     * "service_charge".
     */
    "discount_class"?: "order" | "line_item" | "service_charge";
    /**
     * Name of the discount. Surrounding whitespace is trimmed before length validation. A supplied
     * value cannot be blank; use null where clearing is supported. minLength: 1.
     */
    "name": string;
    /**
     * IDs of the charges this discount reduces. [] (Value): string. minLength: 1. Example:
     * "och_01KEZF7C00XX8AKACP0GHKFWWT".
     */
    "order_charge_ids"?: Array<string>;
    /**
     * IDs of the order line items this discount applies to. [] (Value): string. minLength: 1.
     * Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_ids"?: Array<string>;
    /**
     * Whether the discount applies to the whole order or to specific line items. Send
     * `discount_class` instead of `scope`; a conflicting pair is refused. Value enum: "order",
     * "line_item".
     */
    "scope"?: "order" | "line_item";
};
/** Records a missed service appointment with a required no-show reason. */
export type MarkFulfillmentNoShowRequest = {
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the action occurred, as an RFC 3339 timestamp. On complete, also records completion
     * evidence. Use a time on or after the order's creation. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string;
    /**
     * Why fulfillment work is paused or the service appointment was missed. Value enum:
     * "customer_no_show", "provider_no_show", "location_unavailable", "scheduling_error", "other".
     */
    "reason": "customer_no_show"
        | "provider_no_show"
        | "location_unavailable"
        | "scheduling_error"
        | "other"
        | (string & {});
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
};
/** Records a missed service appointment with a required no-show reason. */
export type MarkFulfillmentNoShowRequestInput = {
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the action occurred, as an RFC 3339 timestamp. On complete, also records completion
     * evidence. Use a time on or after the order's creation. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string | globalThis.Date;
    /**
     * Why fulfillment work is paused or the service appointment was missed. Value enum:
     * "customer_no_show", "provider_no_show", "location_unavailable", "scheduling_error", "other".
     */
    "reason": "customer_no_show" | "provider_no_show" | "location_unavailable" | "scheduling_error" | "other";
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
};
/** Records that the items for a shipment fulfillment have been packed. */
export type MarkFulfillmentPackedRequestInput = AcceptFulfillmentRequestInput;
/** Records that the items for a shipment fulfillment have been picked. */
export type MarkFulfillmentPickedRequestInput = AcceptFulfillmentRequestInput;
/** Records that preparation of a pickup or delivery fulfillment has begun. */
export type MarkFulfillmentPreparingRequestInput = AcceptFulfillmentRequestInput;
/** Records that a pickup is ready for collection or a delivery is ready for dispatch. */
export type MarkFulfillmentReadyRequestInput = AcceptFulfillmentRequestInput;
/** Records the package action mark_delivered. */
export type MarkPackageDeliveredRequestInput = {
    /** Set to true to hand over units the buyer no longer paid for. Defaults to false. */
    "allow_refunded_units"?: boolean;
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the
     * order's creation time. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string | globalThis.Date;
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
};
/** Records the package action mark_delivery_attempted. */
export type MarkPackageDeliveryAttemptedRequestInput = MarkPackageDeliveredRequestInput;
/** Records the package action mark_exception. */
export type MarkPackageExceptionRequestInput = {
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the
     * order's creation time. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string | globalThis.Date;
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
};
/** Records the package action mark_in_transit. */
export type MarkPackageInTransitRequest = {
    /** Set to true to hand over units the buyer no longer paid for. Defaults to false. */
    "allow_refunded_units"?: boolean;
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the
     * order's creation time. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string;
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
};
/** Records the package action mark_in_transit. */
export type MarkPackageInTransitRequestInput = {
    /** Set to true to hand over units the buyer no longer paid for. Defaults to false. */
    "allow_refunded_units"?: boolean;
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | globalThis.Date | null;
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the
     * order's creation time. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string | globalThis.Date;
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
};
/** Records the package action mark_out_for_delivery. */
export type MarkPackageOutForDeliveryRequestInput = MarkPackageInTransitRequestInput;
/** Records the package action mark_packed. */
export type MarkPackagePackedRequestInput = MarkPackageExceptionRequestInput;
/** Records the package action mark_returned. */
export type MarkPackageReturnedRequestInput = MarkPackageDeliveredRequestInput;
/** Records the package action mark_shipped. */
export type MarkPackageShippedRequest = {
    /** Set to true to hand over units the buyer no longer paid for. Defaults to false. */
    "allow_refunded_units"?: boolean;
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /** Carrier handling this package. minLength: 1. maxLength: 100. */
    "carrier"?: string;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the
     * order's creation time. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string;
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
    /** Carrier service used for this package. minLength: 1. maxLength: 100. */
    "service_code"?: string;
    /** Carrier tracking number for this package. minLength: 1. maxLength: 255. */
    "tracking_number"?: string;
    /**
     * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1.
     * maxLength: 2048.
     */
    "tracking_url"?: string;
};
/** Records the package action mark_shipped. */
export type MarkPackageShippedRequestInput = {
    /** Set to true to hand over units the buyer no longer paid for. Defaults to false. */
    "allow_refunded_units"?: boolean;
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Carrier handling this package. minLength: 1. maxLength: 100. */
    "carrier"?: string;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | globalThis.Date | null;
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the
     * order's creation time. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string | globalThis.Date;
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
    /** Carrier service used for this package. minLength: 1. maxLength: 100. */
    "service_code"?: string;
    /** Carrier tracking number for this package. minLength: 1. maxLength: 255. */
    "tracking_number"?: string;
    /**
     * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1.
     * maxLength: 2048.
     */
    "tracking_url"?: string;
};
/** The buyer's recorded consent to receive marketing email at a specific address. */
export type MarketingConsent = {
    /**
     * The session where the buyer opted in. Present for checkout grants. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "checkout_session_id"?: string;
    /** The words the buyer agreed to. */
    "consent_text": string;
    /**
     * The address covered by this grant. Later changes to the customer's address leave this value
     * unchanged. Format: email. Example: "buyer@example.com".
     */
    "email": string;
    /**
     * When the buyer started payment with the box ticked or when they gave consent recorded by the
     * merchant. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "granted_at": string;
    /** Where the consent was collected. Value enum: "checkout", "merchant". */
    "source": "checkout" | "merchant" | (string & {});
    /** Send marketing email only while this is granted. Value enum: "granted", "withdrawn". */
    "status": "granted" | "withdrawn" | (string & {});
    /** Who withdrew this grant. Present after withdrawal. Value enum: "buyer", "merchant". */
    "withdrawal_source"?: "buyer" | "merchant" | (string & {});
    /**
     * When the buyer or merchant withdrew this grant. Present after withdrawal. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "withdrawn_at"?: string;
};
/** Records or withdraws consent for marketing email. */
export type MarketingConsentGrantRequest = {
    /** The exact words the buyer agreed to. minLength: 1. maxLength: 500. */
    "consent_text": string;
    /**
     * When the buyer gave consent. Defaults to the current time. Future timestamps are invalid.
     * Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "granted_at"?: string;
    /** Whether to record a grant or withdraw the current grant. Value enum: "granted". */
    "status": "granted" | (string & {});
};
/** Records or withdraws consent for marketing email. */
export type MarketingConsentGrantRequestInput = {
    /** The exact words the buyer agreed to. minLength: 1. maxLength: 500. */
    "consent_text": string;
    /**
     * When the buyer gave consent. Defaults to the current time. Future timestamps are invalid.
     * Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "granted_at"?: string | globalThis.Date;
    /** Whether to record a grant or withdraw the current grant. Value enum: "granted". */
    "status": "granted";
};
export type MarketingConsentPreviousAttributes = {
    /**
     * The session where the buyer opted in. Present for checkout grants. anyOf[1] (Value): string.
     * The session where the buyer opted in. Present for checkout grants. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
     */
    "checkout_session_id"?: ((string) | (null));
    /**
     * The words the buyer agreed to. anyOf[1] (Value): string. The words the buyer agreed to.
     * anyOf[2] (Value): null.
     */
    "consent_text"?: ((string) | (null));
    /**
     * The address covered by this grant. Later changes to the customer's address leave this value
     * unchanged. anyOf[1] (Value): string. The address covered by this grant. Later changes to the
     * customer's address leave this value unchanged. Format: email. Example: "buyer@example.com".
     * anyOf[2] (Value): null.
     */
    "email"?: ((string) | (null));
    /**
     * When the buyer started payment with the box ticked or when they gave consent recorded by the
     * merchant. anyOf[1] (Value): string. When the buyer started payment with the box ticked or
     * when they gave consent recorded by the merchant. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "granted_at"?: ((string) | (null));
    /**
     * Where the consent was collected. Value enum: "checkout", "merchant". anyOf[1] (Value):
     * string. Where the consent was collected. Value enum: "checkout", "merchant". anyOf[2]
     * (Value): null.
     */
    "source"?: (("checkout" | "merchant" | (string & {})) | (null));
    /**
     * Send marketing email only while this is granted. Value enum: "granted", "withdrawn".
     * anyOf[1] (Value): string. Send marketing email only while this is granted. Value enum:
     * "granted", "withdrawn". anyOf[2] (Value): null.
     */
    "status"?: (("granted" | "withdrawn" | (string & {})) | (null));
    /**
     * Who withdrew this grant. Present after withdrawal. Value enum: "buyer", "merchant". anyOf[1]
     * (Value): string. Who withdrew this grant. Present after withdrawal. Value enum: "buyer",
     * "merchant". anyOf[2] (Value): null.
     */
    "withdrawal_source"?: (("buyer" | "merchant" | (string & {})) | (null));
    /**
     * When the buyer or merchant withdrew this grant. Present after withdrawal. anyOf[1] (Value):
     * string. When the buyer or merchant withdrew this grant. Present after withdrawal. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "withdrawn_at"?: ((string) | (null));
};
/** Records or withdraws consent for marketing email. */
export type MarketingConsentRequest = ({
    /** The exact words the buyer agreed to. minLength: 1. maxLength: 500. */
    "consent_text"?: string;
    /**
     * When the buyer gave consent. Defaults to the current time. Future timestamps are invalid.
     * Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "granted_at"?: string;
    /**
     * Whether to record a grant or withdraw the current grant. Value enum: "granted", "withdrawn".
     */
    "status": "granted" | "withdrawn" | (string & {});
})
    & ((Exclude<MarketingConsentGrantRequest & object, readonly unknown[]>)
    | (Exclude<MarketingConsentWithdrawalRequest & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** Records or withdraws consent for marketing email. */
export type MarketingConsentRequestInput = ({
    /** The exact words the buyer agreed to. minLength: 1. maxLength: 500. */
    "consent_text"?: string;
    /**
     * When the buyer gave consent. Defaults to the current time. Future timestamps are invalid.
     * Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "granted_at"?: string | globalThis.Date;
    /**
     * Whether to record a grant or withdraw the current grant. Value enum: "granted", "withdrawn".
     */
    "status": "granted" | "withdrawn";
})
    & ((Exclude<MarketingConsentGrantRequestInput & object, readonly unknown[]>)
    | (Exclude<MarketingConsentWithdrawalRequestInput & object, readonly unknown[]>));
/** Records or withdraws consent for marketing email. */
export type MarketingConsentWithdrawalRequest = {
    /** Whether to record a grant or withdraw the current grant. Value enum: "withdrawn". */
    "status": "withdrawn" | (string & {});
};
/** Records or withdraws consent for marketing email. */
export type MarketingConsentWithdrawalRequestInput = {
    /** Whether to record a grant or withdraw the current grant. Value enum: "withdrawn". */
    "status": "withdrawn";
};
export type MeCancelReturnParams = (InputValue<BuyerCancelReturnRequestInput>);
export type MeCancelSubscriptionParams = (InputValue<CancelMeSubscriptionRequestInput>);
export type MeChangeSubscriptionPlanParams = (InputValue<ChangeMeSubscriptionPlanRequestInput>);
export type MeChangeSubscriptionQuantityParams = (InputValue<ChangeMeSubscriptionQuantityRequestInput>);
export type MeConfirmEmailChangeRequestParams = (InputValue<ConfirmEmailChangeRequestInput>);
export type MeCreateAddressParams = (InputValue<CreateCustomerAddressRequestInput>);
export type MeCreateCheckoutSessionParams = (CreateMeCheckoutSessionRequestInput);
export type MeCreateDeletionRequestParams = {};
export type MeCreateEmailChangeRequestParams = (InputValue<CreateEmailChangeRequestInput>);
