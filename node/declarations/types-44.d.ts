import type {
    LoyaltyEarningRule,
    LoyaltyEarningRulePreviousAttributes,
    LoyaltyPointsName,
    LoyaltyPointsNamePreviousAttributes,
    LoyaltyProgram,
    LoyaltyAccountsDeleteParams,
    LoyaltyEarningScheduleRequestInput
} from './types-43.js';
import type { MerchantWebhookEnvelope, MetadataMap, MoneyValue, MoneyValuePreviousAttributes } from './types-48.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { ResponseMeta } from './types-68.js';
import type { InputValue } from '../runtime.js';
import type { CreateLoyaltyProgramRequestInput, CreateLoyaltyRewardRequestInput } from './types-12.js';
import type { DisputesAcceptParams } from './types-27.js';
import type { UpdateLoyaltyProgramRequestInput, UpdateLoyaltyRewardRequestInput } from './types-82.js';
import type {
    PromotionRuleGroup,
    PromotionRuleGroupPreviousAttributes,
    PromotionRuleGroupRequest,
    PromotionRuleGroupRequestInput,
    PromotionSchedule
} from './types-64.js';
export type LoyaltyProgramArchivedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "automatic_enrollment_enabled": boolean;
            "created_at": string;
            "earning_enabled": boolean;
            "earning_rules": Array<LoyaltyEarningRule>;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "name": string;
            "points_name": LoyaltyPointsName;
            "redemption_enabled": boolean;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "automatic_enrollment_enabled"?: ((boolean) | (null));
            "created_at"?: ((string) | (null));
            "earning_enabled"?: ((boolean) | (null));
            "earning_rules"?: ((Array<LoyaltyEarningRulePreviousAttributes>) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "points_name"?: ((LoyaltyPointsNamePreviousAttributes) | (null));
            "redemption_enabled"?: ((boolean) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "loyalty_program.archived";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "automatic_enrollment_enabled": boolean;
            "created_at": string;
            "earning_enabled": boolean;
            "earning_rules": Array<LoyaltyEarningRule>;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "name": string;
            "points_name": LoyaltyPointsName;
            "redemption_enabled": boolean;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "automatic_enrollment_enabled"?: ((boolean) | (null));
            "created_at"?: ((string) | (null));
            "earning_enabled"?: ((boolean) | (null));
            "earning_rules"?: ((Array<LoyaltyEarningRulePreviousAttributes>) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "points_name"?: ((LoyaltyPointsNamePreviousAttributes) | (null));
            "redemption_enabled"?: ((boolean) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "loyalty_program.archived";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_program.archived";
});
/**
 * The `loyalty_program.archived` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type LoyaltyProgramArchivedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.automatic_enrollment_enabled (Required): boolean. Automatically
     * enrolls an eligible customer on their first paid order. object.created_at (Required):
     * string. When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.earning_enabled (Required): boolean. Controls new order earning decisions. Existing
     * earned points can still be taken back after refunds. object.earning_rules (Required): Array
     * of {@link LoyaltyEarningRule}. Owned members of the program. The rules add together and are
     * returned in ID order. The order you send them in has no effect. maxItems: 20.
     * object.earning_rules[] (Value): {@link LoyaltyEarningRule}. An earning rule whose type
     * determines what earns points. object.loyalty_program_id (Required): string. The program's
     * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string. Name of the program shown to buyers. minLength: 1. maxLength: 255.
     * object.points_name (Required): {@link LoyaltyPointsName}. The singular and plural names of
     * the program's points. The singular and plural names buyers see for program points.
     * object.redemption_enabled (Required): boolean. Allows new reward applications while the
     * program is active. object.status (Required): string. Whether the program is active, paused,
     * or archived. Value enum: "active", "inactive", "archived". object.updated_at (Required):
     * string. When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Persisted version of this resource's owned state.
     * Expanded resources and external observations can change independently. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.automatic_enrollment_enabled (Optional): boolean or null. Automatically
     * enrolls an eligible customer on their first paid order.
     * previous_attributes.automatic_enrollment_enabled.anyOf[1] (Value): boolean. Automatically
     * enrolls an eligible customer on their first paid order.
     * previous_attributes.automatic_enrollment_enabled.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.earning_enabled (Optional): boolean or null. Controls new
     * order earning decisions. Existing earned points can still be taken back after refunds.
     * previous_attributes.earning_enabled.anyOf[1] (Value): boolean. Controls new order earning
     * decisions. Existing earned points can still be taken back after refunds.
     * previous_attributes.earning_enabled.anyOf[2] (Value): null.
     * previous_attributes.earning_rules (Optional): Array of {@link
     * LoyaltyEarningRulePreviousAttributes} or null. Owned members of the program. The rules add
     * together and are returned in ID order. The order you send them in has no effect.
     * previous_attributes.earning_rules.anyOf[1] (Value): Array of {@link
     * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add together
     * and are returned in ID order. The order you send them in has no effect. maxItems: 20.
     * previous_attributes.earning_rules.anyOf[1][] (Value): {@link
     * LoyaltyEarningRulePreviousAttributes}. An earning rule whose type determines what earns
     * points. previous_attributes.earning_rules.anyOf[2] (Value): null.
     * previous_attributes.loyalty_program_id (Optional): string or null. The program's Flint ID.
     * previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The program's Flint ID.
     * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * previous_attributes.loyalty_program_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Name of the program shown to buyers.
     * previous_attributes.name.anyOf[1] (Value): string. Name of the program shown to buyers.
     * minLength: 1. maxLength: 255. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.points_name (Optional): {@link LoyaltyPointsNamePreviousAttributes} or
     * null. The singular and plural names of the program's points.
     * previous_attributes.points_name.anyOf[1] (Value): {@link
     * LoyaltyPointsNamePreviousAttributes}. previous_attributes.points_name.anyOf[2] (Value):
     * null. previous_attributes.redemption_enabled (Optional): boolean or null. Allows new reward
     * applications while the program is active. previous_attributes.redemption_enabled.anyOf[1]
     * (Value): boolean. Allows new reward applications while the program is active.
     * previous_attributes.redemption_enabled.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. Whether the program is active, paused, or archived. Value enum:
     * "active", "inactive", "archived". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the program is active, paused, or archived. Value enum: "active", "inactive",
     * "archived". previous_attributes.status.anyOf[2] (Value): null.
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
         * automatic_enrollment_enabled (Required): boolean. Automatically enrolls an eligible
         * customer on their first paid order. created_at (Required): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". earning_enabled (Required):
         * boolean. Controls new order earning decisions. Existing earned points can still be taken
         * back after refunds. earning_rules (Required): Array of {@link LoyaltyEarningRule}. Owned
         * members of the program. The rules add together and are returned in ID order. The order
         * you send them in has no effect. maxItems: 20. earning_rules[] (Value): {@link
         * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
         * loyalty_program_id (Required): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. name (Required): string. Name of the program shown to buyers. minLength:
         * 1. maxLength: 255. points_name (Required): {@link LoyaltyPointsName}. The singular and
         * plural names of the program's points. The singular and plural names buyers see for
         * program points. redemption_enabled (Required): boolean. Allows new reward applications
         * while the program is active. status (Required): string. Whether the program is active,
         * paused, or archived. Value enum: "active", "inactive", "archived". updated_at
         * (Required): string. When the resource last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Automatically enrolls an eligible customer on their first paid order. */
            "automatic_enrollment_enabled": boolean;
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds.
             */
            "earning_enabled": boolean;
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. maxItems: 20. [] (Value): {@link
             * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
             */
            "earning_rules": Array<LoyaltyEarningRule>;
            /**
             * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /** Name of the program shown to buyers. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * The singular and plural names of the program's points. The singular and plural names
             * buyers see for program points.
             */
            "points_name": LoyaltyPointsName;
            /** Allows new reward applications while the program is active. */
            "redemption_enabled": boolean;
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived".
             */
            "status": "active" | "inactive" | "archived" | (string & {});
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
         * state, including synthetic test events. automatic_enrollment_enabled (Optional): boolean
         * or null. Automatically enrolls an eligible customer on their first paid order.
         * automatic_enrollment_enabled.anyOf[1] (Value): boolean. Automatically enrolls an
         * eligible customer on their first paid order. automatic_enrollment_enabled.anyOf[2]
         * (Value): null. created_at (Optional): string or null. When the resource was created.
         * created_at.anyOf[1] (Value): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. earning_enabled
         * (Optional): boolean or null. Controls new order earning decisions. Existing earned
         * points can still be taken back after refunds. earning_enabled.anyOf[1] (Value): boolean.
         * Controls new order earning decisions. Existing earned points can still be taken back
         * after refunds. earning_enabled.anyOf[2] (Value): null. earning_rules (Optional): Array
         * of {@link LoyaltyEarningRulePreviousAttributes} or null. Owned members of the program.
         * The rules add together and are returned in ID order. The order you send them in has no
         * effect. earning_rules.anyOf[1] (Value): Array of {@link
         * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add
         * together and are returned in ID order. The order you send them in has no effect.
         * maxItems: 20. earning_rules.anyOf[1][] (Value): {@link
         * LoyaltyEarningRulePreviousAttributes}. An earning rule whose type determines what earns
         * points. earning_rules.anyOf[2] (Value): null. loyalty_program_id (Optional): string or
         * null. The program's Flint ID. loyalty_program_id.anyOf[1] (Value): string. The program's
         * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_program_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Name of
         * the program shown to buyers. name.anyOf[1] (Value): string. Name of the program shown to
         * buyers. minLength: 1. maxLength: 255. name.anyOf[2] (Value): null. points_name
         * (Optional): {@link LoyaltyPointsNamePreviousAttributes} or null. The singular and plural
         * names of the program's points. points_name.anyOf[1] (Value): {@link
         * LoyaltyPointsNamePreviousAttributes}. points_name.anyOf[2] (Value): null.
         * redemption_enabled (Optional): boolean or null. Allows new reward applications while the
         * program is active. redemption_enabled.anyOf[1] (Value): boolean. Allows new reward
         * applications while the program is active. redemption_enabled.anyOf[2] (Value): null.
         * status (Optional): string or null. Whether the program is active, paused, or archived.
         * Value enum: "active", "inactive", "archived". status.anyOf[1] (Value): string. Whether
         * the program is active, paused, or archived. Value enum: "active", "inactive",
         * "archived". status.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the resource last changed. updated_at.anyOf[1] (Value): string. When the resource last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Automatically enrolls an eligible customer on their first paid order. anyOf[1]
             * (Value): boolean. Automatically enrolls an eligible customer on their first paid
             * order. anyOf[2] (Value): null.
             */
            "automatic_enrollment_enabled"?: ((boolean) | (null));
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds. anyOf[1] (Value): boolean. Controls new order earning decisions.
             * Existing earned points can still be taken back after refunds. anyOf[2] (Value):
             * null.
             */
            "earning_enabled"?: ((boolean) | (null));
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. anyOf[1] (Value): Array of {@link
             * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add
             * together and are returned in ID order. The order you send them in has no effect.
             * maxItems: 20. anyOf[1][] (Value): {@link LoyaltyEarningRulePreviousAttributes}. An
             * earning rule whose type determines what earns points. anyOf[2] (Value): null.
             */
            "earning_rules"?: ((Array<LoyaltyEarningRulePreviousAttributes>) | (null));
            /**
             * The program's Flint ID. anyOf[1] (Value): string. The program's Flint ID. pattern:
             * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             * anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Name of the program shown to buyers. anyOf[1] (Value): string. Name of the program
             * shown to buyers. minLength: 1. maxLength: 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * The singular and plural names of the program's points. anyOf[1] (Value): {@link
             * LoyaltyPointsNamePreviousAttributes}. anyOf[2] (Value): null.
             */
            "points_name"?: ((LoyaltyPointsNamePreviousAttributes) | (null));
            /**
             * Allows new reward applications while the program is active. anyOf[1] (Value):
             * boolean. Allows new reward applications while the program is active. anyOf[2]
             * (Value): null.
             */
            "redemption_enabled"?: ((boolean) | (null));
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived". anyOf[1] (Value): string. Whether the program is active,
             * paused, or archived. Value enum: "active", "inactive", "archived". anyOf[2] (Value):
             * null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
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
    /** Value enum: "loyalty_program.archived". */
    "event_type"?: "loyalty_program.archived";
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
 * The `loyalty_program.archived` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LoyaltyProgramArchivedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.automatic_enrollment_enabled (Required): boolean. Automatically
     * enrolls an eligible customer on their first paid order. object.created_at (Required):
     * string. When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.earning_enabled (Required): boolean. Controls new order earning decisions. Existing
     * earned points can still be taken back after refunds. object.earning_rules (Required): Array
     * of {@link LoyaltyEarningRule}. Owned members of the program. The rules add together and are
     * returned in ID order. The order you send them in has no effect. maxItems: 20.
     * object.earning_rules[] (Value): {@link LoyaltyEarningRule}. An earning rule whose type
     * determines what earns points. object.loyalty_program_id (Required): string. The program's
     * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string. Name of the program shown to buyers. minLength: 1. maxLength: 255.
     * object.points_name (Required): {@link LoyaltyPointsName}. The singular and plural names of
     * the program's points. The singular and plural names buyers see for program points.
     * object.redemption_enabled (Required): boolean. Allows new reward applications while the
     * program is active. object.status (Required): string. Whether the program is active, paused,
     * or archived. Value enum: "active", "inactive", "archived". object.updated_at (Required):
     * string. When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Persisted version of this resource's owned state.
     * Expanded resources and external observations can change independently. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.automatic_enrollment_enabled (Optional): boolean or null. Automatically
     * enrolls an eligible customer on their first paid order.
     * previous_attributes.automatic_enrollment_enabled.anyOf[1] (Value): boolean. Automatically
     * enrolls an eligible customer on their first paid order.
     * previous_attributes.automatic_enrollment_enabled.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.earning_enabled (Optional): boolean or null. Controls new
     * order earning decisions. Existing earned points can still be taken back after refunds.
     * previous_attributes.earning_enabled.anyOf[1] (Value): boolean. Controls new order earning
     * decisions. Existing earned points can still be taken back after refunds.
     * previous_attributes.earning_enabled.anyOf[2] (Value): null.
     * previous_attributes.earning_rules (Optional): Array of {@link
     * LoyaltyEarningRulePreviousAttributes} or null. Owned members of the program. The rules add
     * together and are returned in ID order. The order you send them in has no effect.
     * previous_attributes.earning_rules.anyOf[1] (Value): Array of {@link
     * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add together
     * and are returned in ID order. The order you send them in has no effect. maxItems: 20.
     * previous_attributes.earning_rules.anyOf[1][] (Value): {@link
     * LoyaltyEarningRulePreviousAttributes}. An earning rule whose type determines what earns
     * points. previous_attributes.earning_rules.anyOf[2] (Value): null.
     * previous_attributes.loyalty_program_id (Optional): string or null. The program's Flint ID.
     * previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The program's Flint ID.
     * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * previous_attributes.loyalty_program_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Name of the program shown to buyers.
     * previous_attributes.name.anyOf[1] (Value): string. Name of the program shown to buyers.
     * minLength: 1. maxLength: 255. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.points_name (Optional): {@link LoyaltyPointsNamePreviousAttributes} or
     * null. The singular and plural names of the program's points.
     * previous_attributes.points_name.anyOf[1] (Value): {@link
     * LoyaltyPointsNamePreviousAttributes}. previous_attributes.points_name.anyOf[2] (Value):
     * null. previous_attributes.redemption_enabled (Optional): boolean or null. Allows new reward
     * applications while the program is active. previous_attributes.redemption_enabled.anyOf[1]
     * (Value): boolean. Allows new reward applications while the program is active.
     * previous_attributes.redemption_enabled.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. Whether the program is active, paused, or archived. Value enum:
     * "active", "inactive", "archived". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the program is active, paused, or archived. Value enum: "active", "inactive",
     * "archived". previous_attributes.status.anyOf[2] (Value): null.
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
         * automatic_enrollment_enabled (Required): boolean. Automatically enrolls an eligible
         * customer on their first paid order. created_at (Required): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". earning_enabled (Required):
         * boolean. Controls new order earning decisions. Existing earned points can still be taken
         * back after refunds. earning_rules (Required): Array of {@link LoyaltyEarningRule}. Owned
         * members of the program. The rules add together and are returned in ID order. The order
         * you send them in has no effect. maxItems: 20. earning_rules[] (Value): {@link
         * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
         * loyalty_program_id (Required): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. name (Required): string. Name of the program shown to buyers. minLength:
         * 1. maxLength: 255. points_name (Required): {@link LoyaltyPointsName}. The singular and
         * plural names of the program's points. The singular and plural names buyers see for
         * program points. redemption_enabled (Required): boolean. Allows new reward applications
         * while the program is active. status (Required): string. Whether the program is active,
         * paused, or archived. Value enum: "active", "inactive", "archived". updated_at
         * (Required): string. When the resource last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Automatically enrolls an eligible customer on their first paid order. */
            "automatic_enrollment_enabled": boolean;
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds.
             */
            "earning_enabled": boolean;
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. maxItems: 20. [] (Value): {@link
             * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
             */
            "earning_rules": Array<LoyaltyEarningRule>;
            /**
             * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /** Name of the program shown to buyers. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * The singular and plural names of the program's points. The singular and plural names
             * buyers see for program points.
             */
            "points_name": LoyaltyPointsName;
            /** Allows new reward applications while the program is active. */
            "redemption_enabled": boolean;
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived".
             */
            "status": "active" | "inactive" | "archived" | (string & {});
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
         * state, including synthetic test events. automatic_enrollment_enabled (Optional): boolean
         * or null. Automatically enrolls an eligible customer on their first paid order.
         * automatic_enrollment_enabled.anyOf[1] (Value): boolean. Automatically enrolls an
         * eligible customer on their first paid order. automatic_enrollment_enabled.anyOf[2]
         * (Value): null. created_at (Optional): string or null. When the resource was created.
         * created_at.anyOf[1] (Value): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. earning_enabled
         * (Optional): boolean or null. Controls new order earning decisions. Existing earned
         * points can still be taken back after refunds. earning_enabled.anyOf[1] (Value): boolean.
         * Controls new order earning decisions. Existing earned points can still be taken back
         * after refunds. earning_enabled.anyOf[2] (Value): null. earning_rules (Optional): Array
         * of {@link LoyaltyEarningRulePreviousAttributes} or null. Owned members of the program.
         * The rules add together and are returned in ID order. The order you send them in has no
         * effect. earning_rules.anyOf[1] (Value): Array of {@link
         * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add
         * together and are returned in ID order. The order you send them in has no effect.
         * maxItems: 20. earning_rules.anyOf[1][] (Value): {@link
         * LoyaltyEarningRulePreviousAttributes}. An earning rule whose type determines what earns
         * points. earning_rules.anyOf[2] (Value): null. loyalty_program_id (Optional): string or
         * null. The program's Flint ID. loyalty_program_id.anyOf[1] (Value): string. The program's
         * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_program_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Name of
         * the program shown to buyers. name.anyOf[1] (Value): string. Name of the program shown to
         * buyers. minLength: 1. maxLength: 255. name.anyOf[2] (Value): null. points_name
         * (Optional): {@link LoyaltyPointsNamePreviousAttributes} or null. The singular and plural
         * names of the program's points. points_name.anyOf[1] (Value): {@link
         * LoyaltyPointsNamePreviousAttributes}. points_name.anyOf[2] (Value): null.
         * redemption_enabled (Optional): boolean or null. Allows new reward applications while the
         * program is active. redemption_enabled.anyOf[1] (Value): boolean. Allows new reward
         * applications while the program is active. redemption_enabled.anyOf[2] (Value): null.
         * status (Optional): string or null. Whether the program is active, paused, or archived.
         * Value enum: "active", "inactive", "archived". status.anyOf[1] (Value): string. Whether
         * the program is active, paused, or archived. Value enum: "active", "inactive",
         * "archived". status.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the resource last changed. updated_at.anyOf[1] (Value): string. When the resource last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Automatically enrolls an eligible customer on their first paid order. anyOf[1]
             * (Value): boolean. Automatically enrolls an eligible customer on their first paid
             * order. anyOf[2] (Value): null.
             */
            "automatic_enrollment_enabled"?: ((boolean) | (null));
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds. anyOf[1] (Value): boolean. Controls new order earning decisions.
             * Existing earned points can still be taken back after refunds. anyOf[2] (Value):
             * null.
             */
            "earning_enabled"?: ((boolean) | (null));
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. anyOf[1] (Value): Array of {@link
             * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add
             * together and are returned in ID order. The order you send them in has no effect.
             * maxItems: 20. anyOf[1][] (Value): {@link LoyaltyEarningRulePreviousAttributes}. An
             * earning rule whose type determines what earns points. anyOf[2] (Value): null.
             */
            "earning_rules"?: ((Array<LoyaltyEarningRulePreviousAttributes>) | (null));
            /**
             * The program's Flint ID. anyOf[1] (Value): string. The program's Flint ID. pattern:
             * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             * anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Name of the program shown to buyers. anyOf[1] (Value): string. Name of the program
             * shown to buyers. minLength: 1. maxLength: 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * The singular and plural names of the program's points. anyOf[1] (Value): {@link
             * LoyaltyPointsNamePreviousAttributes}. anyOf[2] (Value): null.
             */
            "points_name"?: ((LoyaltyPointsNamePreviousAttributes) | (null));
            /**
             * Allows new reward applications while the program is active. anyOf[1] (Value):
             * boolean. Allows new reward applications while the program is active. anyOf[2]
             * (Value): null.
             */
            "redemption_enabled"?: ((boolean) | (null));
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived". anyOf[1] (Value): string. Whether the program is active,
             * paused, or archived. Value enum: "active", "inactive", "archived". anyOf[2] (Value):
             * null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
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
    /** Value enum: "loyalty_program.archived". */
    "event_type"?: "loyalty_program.archived";
});
export type LoyaltyProgramCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "automatic_enrollment_enabled": boolean;
            "created_at": string;
            "earning_enabled": boolean;
            "earning_rules": Array<LoyaltyEarningRule>;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "name": string;
            "points_name": LoyaltyPointsName;
            "redemption_enabled": boolean;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "loyalty_program.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "automatic_enrollment_enabled": boolean;
            "created_at": string;
            "earning_enabled": boolean;
            "earning_rules": Array<LoyaltyEarningRule>;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "name": string;
            "points_name": LoyaltyPointsName;
            "redemption_enabled": boolean;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "loyalty_program.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_program.created";
});
/**
 * The `loyalty_program.created` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LoyaltyProgramCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.automatic_enrollment_enabled (Required): boolean. Automatically
     * enrolls an eligible customer on their first paid order. object.created_at (Required):
     * string. When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.earning_enabled (Required): boolean. Controls new order earning decisions. Existing
     * earned points can still be taken back after refunds. object.earning_rules (Required): Array
     * of {@link LoyaltyEarningRule}. Owned members of the program. The rules add together and are
     * returned in ID order. The order you send them in has no effect. maxItems: 20.
     * object.earning_rules[] (Value): {@link LoyaltyEarningRule}. An earning rule whose type
     * determines what earns points. object.loyalty_program_id (Required): string. The program's
     * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string. Name of the program shown to buyers. minLength: 1. maxLength: 255.
     * object.points_name (Required): {@link LoyaltyPointsName}. The singular and plural names of
     * the program's points. The singular and plural names buyers see for program points.
     * object.redemption_enabled (Required): boolean. Allows new reward applications while the
     * program is active. object.status (Required): string. Whether the program is active, paused,
     * or archived. Value enum: "active", "inactive", "archived". object.updated_at (Required):
     * string. When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Persisted version of this resource's owned state.
     * Expanded resources and external observations can change independently. Format: uint64.
     * minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * automatic_enrollment_enabled (Required): boolean. Automatically enrolls an eligible
         * customer on their first paid order. created_at (Required): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". earning_enabled (Required):
         * boolean. Controls new order earning decisions. Existing earned points can still be taken
         * back after refunds. earning_rules (Required): Array of {@link LoyaltyEarningRule}. Owned
         * members of the program. The rules add together and are returned in ID order. The order
         * you send them in has no effect. maxItems: 20. earning_rules[] (Value): {@link
         * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
         * loyalty_program_id (Required): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. name (Required): string. Name of the program shown to buyers. minLength:
         * 1. maxLength: 255. points_name (Required): {@link LoyaltyPointsName}. The singular and
         * plural names of the program's points. The singular and plural names buyers see for
         * program points. redemption_enabled (Required): boolean. Allows new reward applications
         * while the program is active. status (Required): string. Whether the program is active,
         * paused, or archived. Value enum: "active", "inactive", "archived". updated_at
         * (Required): string. When the resource last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Automatically enrolls an eligible customer on their first paid order. */
            "automatic_enrollment_enabled": boolean;
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds.
             */
            "earning_enabled": boolean;
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. maxItems: 20. [] (Value): {@link
             * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
             */
            "earning_rules": Array<LoyaltyEarningRule>;
            /**
             * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /** Name of the program shown to buyers. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * The singular and plural names of the program's points. The singular and plural names
             * buyers see for program points.
             */
            "points_name": LoyaltyPointsName;
            /** Allows new reward applications while the program is active. */
            "redemption_enabled": boolean;
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived".
             */
            "status": "active" | "inactive" | "archived" | (string & {});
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
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "loyalty_program.created". */
    "event_type"?: "loyalty_program.created";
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
 * The `loyalty_program.created` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LoyaltyProgramCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.automatic_enrollment_enabled (Required): boolean. Automatically
     * enrolls an eligible customer on their first paid order. object.created_at (Required):
     * string. When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.earning_enabled (Required): boolean. Controls new order earning decisions. Existing
     * earned points can still be taken back after refunds. object.earning_rules (Required): Array
     * of {@link LoyaltyEarningRule}. Owned members of the program. The rules add together and are
     * returned in ID order. The order you send them in has no effect. maxItems: 20.
     * object.earning_rules[] (Value): {@link LoyaltyEarningRule}. An earning rule whose type
     * determines what earns points. object.loyalty_program_id (Required): string. The program's
     * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string. Name of the program shown to buyers. minLength: 1. maxLength: 255.
     * object.points_name (Required): {@link LoyaltyPointsName}. The singular and plural names of
     * the program's points. The singular and plural names buyers see for program points.
     * object.redemption_enabled (Required): boolean. Allows new reward applications while the
     * program is active. object.status (Required): string. Whether the program is active, paused,
     * or archived. Value enum: "active", "inactive", "archived". object.updated_at (Required):
     * string. When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Persisted version of this resource's owned state.
     * Expanded resources and external observations can change independently. Format: uint64.
     * minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * automatic_enrollment_enabled (Required): boolean. Automatically enrolls an eligible
         * customer on their first paid order. created_at (Required): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". earning_enabled (Required):
         * boolean. Controls new order earning decisions. Existing earned points can still be taken
         * back after refunds. earning_rules (Required): Array of {@link LoyaltyEarningRule}. Owned
         * members of the program. The rules add together and are returned in ID order. The order
         * you send them in has no effect. maxItems: 20. earning_rules[] (Value): {@link
         * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
         * loyalty_program_id (Required): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. name (Required): string. Name of the program shown to buyers. minLength:
         * 1. maxLength: 255. points_name (Required): {@link LoyaltyPointsName}. The singular and
         * plural names of the program's points. The singular and plural names buyers see for
         * program points. redemption_enabled (Required): boolean. Allows new reward applications
         * while the program is active. status (Required): string. Whether the program is active,
         * paused, or archived. Value enum: "active", "inactive", "archived". updated_at
         * (Required): string. When the resource last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Automatically enrolls an eligible customer on their first paid order. */
            "automatic_enrollment_enabled": boolean;
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds.
             */
            "earning_enabled": boolean;
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. maxItems: 20. [] (Value): {@link
             * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
             */
            "earning_rules": Array<LoyaltyEarningRule>;
            /**
             * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /** Name of the program shown to buyers. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * The singular and plural names of the program's points. The singular and plural names
             * buyers see for program points.
             */
            "points_name": LoyaltyPointsName;
            /** Allows new reward applications while the program is active. */
            "redemption_enabled": boolean;
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived".
             */
            "status": "active" | "inactive" | "archived" | (string & {});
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
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "loyalty_program.created". */
    "event_type"?: "loyalty_program.created";
});
/** A page of `LoyaltyProgram` objects. */
export type LoyaltyProgramListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * LoyaltyProgram}. The merchant environment's rules and settings for earning and redeeming
     * points.
     */
    "data": Array<LoyaltyProgram>;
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
/** A response containing `LoyaltyProgram` data. */
export type LoyaltyProgramResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The merchant
     * environment's rules and settings for earning and redeeming points.
     */
    "data": LoyaltyProgram;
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
export type LoyaltyProgramUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "automatic_enrollment_enabled": boolean;
            "created_at": string;
            "earning_enabled": boolean;
            "earning_rules": Array<LoyaltyEarningRule>;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "name": string;
            "points_name": LoyaltyPointsName;
            "redemption_enabled": boolean;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "automatic_enrollment_enabled"?: ((boolean) | (null));
            "created_at"?: ((string) | (null));
            "earning_enabled"?: ((boolean) | (null));
            "earning_rules"?: ((Array<LoyaltyEarningRulePreviousAttributes>) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "points_name"?: ((LoyaltyPointsNamePreviousAttributes) | (null));
            "redemption_enabled"?: ((boolean) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "loyalty_program.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "automatic_enrollment_enabled": boolean;
            "created_at": string;
            "earning_enabled": boolean;
            "earning_rules": Array<LoyaltyEarningRule>;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "name": string;
            "points_name": LoyaltyPointsName;
            "redemption_enabled": boolean;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "automatic_enrollment_enabled"?: ((boolean) | (null));
            "created_at"?: ((string) | (null));
            "earning_enabled"?: ((boolean) | (null));
            "earning_rules"?: ((Array<LoyaltyEarningRulePreviousAttributes>) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "points_name"?: ((LoyaltyPointsNamePreviousAttributes) | (null));
            "redemption_enabled"?: ((boolean) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "loyalty_program.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_program.updated";
});
/**
 * The `loyalty_program.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LoyaltyProgramUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.automatic_enrollment_enabled (Required): boolean. Automatically
     * enrolls an eligible customer on their first paid order. object.created_at (Required):
     * string. When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.earning_enabled (Required): boolean. Controls new order earning decisions. Existing
     * earned points can still be taken back after refunds. object.earning_rules (Required): Array
     * of {@link LoyaltyEarningRule}. Owned members of the program. The rules add together and are
     * returned in ID order. The order you send them in has no effect. maxItems: 20.
     * object.earning_rules[] (Value): {@link LoyaltyEarningRule}. An earning rule whose type
     * determines what earns points. object.loyalty_program_id (Required): string. The program's
     * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string. Name of the program shown to buyers. minLength: 1. maxLength: 255.
     * object.points_name (Required): {@link LoyaltyPointsName}. The singular and plural names of
     * the program's points. The singular and plural names buyers see for program points.
     * object.redemption_enabled (Required): boolean. Allows new reward applications while the
     * program is active. object.status (Required): string. Whether the program is active, paused,
     * or archived. Value enum: "active", "inactive", "archived". object.updated_at (Required):
     * string. When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Persisted version of this resource's owned state.
     * Expanded resources and external observations can change independently. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.automatic_enrollment_enabled (Optional): boolean or null. Automatically
     * enrolls an eligible customer on their first paid order.
     * previous_attributes.automatic_enrollment_enabled.anyOf[1] (Value): boolean. Automatically
     * enrolls an eligible customer on their first paid order.
     * previous_attributes.automatic_enrollment_enabled.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.earning_enabled (Optional): boolean or null. Controls new
     * order earning decisions. Existing earned points can still be taken back after refunds.
     * previous_attributes.earning_enabled.anyOf[1] (Value): boolean. Controls new order earning
     * decisions. Existing earned points can still be taken back after refunds.
     * previous_attributes.earning_enabled.anyOf[2] (Value): null.
     * previous_attributes.earning_rules (Optional): Array of {@link
     * LoyaltyEarningRulePreviousAttributes} or null. Owned members of the program. The rules add
     * together and are returned in ID order. The order you send them in has no effect.
     * previous_attributes.earning_rules.anyOf[1] (Value): Array of {@link
     * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add together
     * and are returned in ID order. The order you send them in has no effect. maxItems: 20.
     * previous_attributes.earning_rules.anyOf[1][] (Value): {@link
     * LoyaltyEarningRulePreviousAttributes}. An earning rule whose type determines what earns
     * points. previous_attributes.earning_rules.anyOf[2] (Value): null.
     * previous_attributes.loyalty_program_id (Optional): string or null. The program's Flint ID.
     * previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The program's Flint ID.
     * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * previous_attributes.loyalty_program_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Name of the program shown to buyers.
     * previous_attributes.name.anyOf[1] (Value): string. Name of the program shown to buyers.
     * minLength: 1. maxLength: 255. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.points_name (Optional): {@link LoyaltyPointsNamePreviousAttributes} or
     * null. The singular and plural names of the program's points.
     * previous_attributes.points_name.anyOf[1] (Value): {@link
     * LoyaltyPointsNamePreviousAttributes}. previous_attributes.points_name.anyOf[2] (Value):
     * null. previous_attributes.redemption_enabled (Optional): boolean or null. Allows new reward
     * applications while the program is active. previous_attributes.redemption_enabled.anyOf[1]
     * (Value): boolean. Allows new reward applications while the program is active.
     * previous_attributes.redemption_enabled.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. Whether the program is active, paused, or archived. Value enum:
     * "active", "inactive", "archived". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the program is active, paused, or archived. Value enum: "active", "inactive",
     * "archived". previous_attributes.status.anyOf[2] (Value): null.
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
         * automatic_enrollment_enabled (Required): boolean. Automatically enrolls an eligible
         * customer on their first paid order. created_at (Required): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". earning_enabled (Required):
         * boolean. Controls new order earning decisions. Existing earned points can still be taken
         * back after refunds. earning_rules (Required): Array of {@link LoyaltyEarningRule}. Owned
         * members of the program. The rules add together and are returned in ID order. The order
         * you send them in has no effect. maxItems: 20. earning_rules[] (Value): {@link
         * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
         * loyalty_program_id (Required): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. name (Required): string. Name of the program shown to buyers. minLength:
         * 1. maxLength: 255. points_name (Required): {@link LoyaltyPointsName}. The singular and
         * plural names of the program's points. The singular and plural names buyers see for
         * program points. redemption_enabled (Required): boolean. Allows new reward applications
         * while the program is active. status (Required): string. Whether the program is active,
         * paused, or archived. Value enum: "active", "inactive", "archived". updated_at
         * (Required): string. When the resource last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Automatically enrolls an eligible customer on their first paid order. */
            "automatic_enrollment_enabled": boolean;
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds.
             */
            "earning_enabled": boolean;
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. maxItems: 20. [] (Value): {@link
             * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
             */
            "earning_rules": Array<LoyaltyEarningRule>;
            /**
             * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /** Name of the program shown to buyers. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * The singular and plural names of the program's points. The singular and plural names
             * buyers see for program points.
             */
            "points_name": LoyaltyPointsName;
            /** Allows new reward applications while the program is active. */
            "redemption_enabled": boolean;
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived".
             */
            "status": "active" | "inactive" | "archived" | (string & {});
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
         * state, including synthetic test events. automatic_enrollment_enabled (Optional): boolean
         * or null. Automatically enrolls an eligible customer on their first paid order.
         * automatic_enrollment_enabled.anyOf[1] (Value): boolean. Automatically enrolls an
         * eligible customer on their first paid order. automatic_enrollment_enabled.anyOf[2]
         * (Value): null. created_at (Optional): string or null. When the resource was created.
         * created_at.anyOf[1] (Value): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. earning_enabled
         * (Optional): boolean or null. Controls new order earning decisions. Existing earned
         * points can still be taken back after refunds. earning_enabled.anyOf[1] (Value): boolean.
         * Controls new order earning decisions. Existing earned points can still be taken back
         * after refunds. earning_enabled.anyOf[2] (Value): null. earning_rules (Optional): Array
         * of {@link LoyaltyEarningRulePreviousAttributes} or null. Owned members of the program.
         * The rules add together and are returned in ID order. The order you send them in has no
         * effect. earning_rules.anyOf[1] (Value): Array of {@link
         * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add
         * together and are returned in ID order. The order you send them in has no effect.
         * maxItems: 20. earning_rules.anyOf[1][] (Value): {@link
         * LoyaltyEarningRulePreviousAttributes}. An earning rule whose type determines what earns
         * points. earning_rules.anyOf[2] (Value): null. loyalty_program_id (Optional): string or
         * null. The program's Flint ID. loyalty_program_id.anyOf[1] (Value): string. The program's
         * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_program_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Name of
         * the program shown to buyers. name.anyOf[1] (Value): string. Name of the program shown to
         * buyers. minLength: 1. maxLength: 255. name.anyOf[2] (Value): null. points_name
         * (Optional): {@link LoyaltyPointsNamePreviousAttributes} or null. The singular and plural
         * names of the program's points. points_name.anyOf[1] (Value): {@link
         * LoyaltyPointsNamePreviousAttributes}. points_name.anyOf[2] (Value): null.
         * redemption_enabled (Optional): boolean or null. Allows new reward applications while the
         * program is active. redemption_enabled.anyOf[1] (Value): boolean. Allows new reward
         * applications while the program is active. redemption_enabled.anyOf[2] (Value): null.
         * status (Optional): string or null. Whether the program is active, paused, or archived.
         * Value enum: "active", "inactive", "archived". status.anyOf[1] (Value): string. Whether
         * the program is active, paused, or archived. Value enum: "active", "inactive",
         * "archived". status.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the resource last changed. updated_at.anyOf[1] (Value): string. When the resource last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Automatically enrolls an eligible customer on their first paid order. anyOf[1]
             * (Value): boolean. Automatically enrolls an eligible customer on their first paid
             * order. anyOf[2] (Value): null.
             */
            "automatic_enrollment_enabled"?: ((boolean) | (null));
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds. anyOf[1] (Value): boolean. Controls new order earning decisions.
             * Existing earned points can still be taken back after refunds. anyOf[2] (Value):
             * null.
             */
            "earning_enabled"?: ((boolean) | (null));
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. anyOf[1] (Value): Array of {@link
             * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add
             * together and are returned in ID order. The order you send them in has no effect.
             * maxItems: 20. anyOf[1][] (Value): {@link LoyaltyEarningRulePreviousAttributes}. An
             * earning rule whose type determines what earns points. anyOf[2] (Value): null.
             */
            "earning_rules"?: ((Array<LoyaltyEarningRulePreviousAttributes>) | (null));
            /**
             * The program's Flint ID. anyOf[1] (Value): string. The program's Flint ID. pattern:
             * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             * anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Name of the program shown to buyers. anyOf[1] (Value): string. Name of the program
             * shown to buyers. minLength: 1. maxLength: 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * The singular and plural names of the program's points. anyOf[1] (Value): {@link
             * LoyaltyPointsNamePreviousAttributes}. anyOf[2] (Value): null.
             */
            "points_name"?: ((LoyaltyPointsNamePreviousAttributes) | (null));
            /**
             * Allows new reward applications while the program is active. anyOf[1] (Value):
             * boolean. Allows new reward applications while the program is active. anyOf[2]
             * (Value): null.
             */
            "redemption_enabled"?: ((boolean) | (null));
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived". anyOf[1] (Value): string. Whether the program is active,
             * paused, or archived. Value enum: "active", "inactive", "archived". anyOf[2] (Value):
             * null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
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
    /** Value enum: "loyalty_program.updated". */
    "event_type"?: "loyalty_program.updated";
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
 * The `loyalty_program.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LoyaltyProgramUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.automatic_enrollment_enabled (Required): boolean. Automatically
     * enrolls an eligible customer on their first paid order. object.created_at (Required):
     * string. When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.earning_enabled (Required): boolean. Controls new order earning decisions. Existing
     * earned points can still be taken back after refunds. object.earning_rules (Required): Array
     * of {@link LoyaltyEarningRule}. Owned members of the program. The rules add together and are
     * returned in ID order. The order you send them in has no effect. maxItems: 20.
     * object.earning_rules[] (Value): {@link LoyaltyEarningRule}. An earning rule whose type
     * determines what earns points. object.loyalty_program_id (Required): string. The program's
     * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string. Name of the program shown to buyers. minLength: 1. maxLength: 255.
     * object.points_name (Required): {@link LoyaltyPointsName}. The singular and plural names of
     * the program's points. The singular and plural names buyers see for program points.
     * object.redemption_enabled (Required): boolean. Allows new reward applications while the
     * program is active. object.status (Required): string. Whether the program is active, paused,
     * or archived. Value enum: "active", "inactive", "archived". object.updated_at (Required):
     * string. When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Persisted version of this resource's owned state.
     * Expanded resources and external observations can change independently. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.automatic_enrollment_enabled (Optional): boolean or null. Automatically
     * enrolls an eligible customer on their first paid order.
     * previous_attributes.automatic_enrollment_enabled.anyOf[1] (Value): boolean. Automatically
     * enrolls an eligible customer on their first paid order.
     * previous_attributes.automatic_enrollment_enabled.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.earning_enabled (Optional): boolean or null. Controls new
     * order earning decisions. Existing earned points can still be taken back after refunds.
     * previous_attributes.earning_enabled.anyOf[1] (Value): boolean. Controls new order earning
     * decisions. Existing earned points can still be taken back after refunds.
     * previous_attributes.earning_enabled.anyOf[2] (Value): null.
     * previous_attributes.earning_rules (Optional): Array of {@link
     * LoyaltyEarningRulePreviousAttributes} or null. Owned members of the program. The rules add
     * together and are returned in ID order. The order you send them in has no effect.
     * previous_attributes.earning_rules.anyOf[1] (Value): Array of {@link
     * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add together
     * and are returned in ID order. The order you send them in has no effect. maxItems: 20.
     * previous_attributes.earning_rules.anyOf[1][] (Value): {@link
     * LoyaltyEarningRulePreviousAttributes}. An earning rule whose type determines what earns
     * points. previous_attributes.earning_rules.anyOf[2] (Value): null.
     * previous_attributes.loyalty_program_id (Optional): string or null. The program's Flint ID.
     * previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The program's Flint ID.
     * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * previous_attributes.loyalty_program_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Name of the program shown to buyers.
     * previous_attributes.name.anyOf[1] (Value): string. Name of the program shown to buyers.
     * minLength: 1. maxLength: 255. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.points_name (Optional): {@link LoyaltyPointsNamePreviousAttributes} or
     * null. The singular and plural names of the program's points.
     * previous_attributes.points_name.anyOf[1] (Value): {@link
     * LoyaltyPointsNamePreviousAttributes}. previous_attributes.points_name.anyOf[2] (Value):
     * null. previous_attributes.redemption_enabled (Optional): boolean or null. Allows new reward
     * applications while the program is active. previous_attributes.redemption_enabled.anyOf[1]
     * (Value): boolean. Allows new reward applications while the program is active.
     * previous_attributes.redemption_enabled.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. Whether the program is active, paused, or archived. Value enum:
     * "active", "inactive", "archived". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the program is active, paused, or archived. Value enum: "active", "inactive",
     * "archived". previous_attributes.status.anyOf[2] (Value): null.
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
         * automatic_enrollment_enabled (Required): boolean. Automatically enrolls an eligible
         * customer on their first paid order. created_at (Required): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". earning_enabled (Required):
         * boolean. Controls new order earning decisions. Existing earned points can still be taken
         * back after refunds. earning_rules (Required): Array of {@link LoyaltyEarningRule}. Owned
         * members of the program. The rules add together and are returned in ID order. The order
         * you send them in has no effect. maxItems: 20. earning_rules[] (Value): {@link
         * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
         * loyalty_program_id (Required): string. The program's Flint ID. pattern:
         * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata
         * (Required): {@link MetadataMap}. Stored caller-owned key-value data. See `MetadataInput`
         * for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. name (Required): string. Name of the program shown to buyers. minLength:
         * 1. maxLength: 255. points_name (Required): {@link LoyaltyPointsName}. The singular and
         * plural names of the program's points. The singular and plural names buyers see for
         * program points. redemption_enabled (Required): boolean. Allows new reward applications
         * while the program is active. status (Required): string. Whether the program is active,
         * paused, or archived. Value enum: "active", "inactive", "archived". updated_at
         * (Required): string. When the resource last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Automatically enrolls an eligible customer on their first paid order. */
            "automatic_enrollment_enabled": boolean;
            /**
             * When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds.
             */
            "earning_enabled": boolean;
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. maxItems: 20. [] (Value): {@link
             * LoyaltyEarningRule}. An earning rule whose type determines what earns points.
             */
            "earning_rules": Array<LoyaltyEarningRule>;
            /**
             * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             */
            "loyalty_program_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /** Name of the program shown to buyers. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * The singular and plural names of the program's points. The singular and plural names
             * buyers see for program points.
             */
            "points_name": LoyaltyPointsName;
            /** Allows new reward applications while the program is active. */
            "redemption_enabled": boolean;
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived".
             */
            "status": "active" | "inactive" | "archived" | (string & {});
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
         * state, including synthetic test events. automatic_enrollment_enabled (Optional): boolean
         * or null. Automatically enrolls an eligible customer on their first paid order.
         * automatic_enrollment_enabled.anyOf[1] (Value): boolean. Automatically enrolls an
         * eligible customer on their first paid order. automatic_enrollment_enabled.anyOf[2]
         * (Value): null. created_at (Optional): string or null. When the resource was created.
         * created_at.anyOf[1] (Value): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. earning_enabled
         * (Optional): boolean or null. Controls new order earning decisions. Existing earned
         * points can still be taken back after refunds. earning_enabled.anyOf[1] (Value): boolean.
         * Controls new order earning decisions. Existing earned points can still be taken back
         * after refunds. earning_enabled.anyOf[2] (Value): null. earning_rules (Optional): Array
         * of {@link LoyaltyEarningRulePreviousAttributes} or null. Owned members of the program.
         * The rules add together and are returned in ID order. The order you send them in has no
         * effect. earning_rules.anyOf[1] (Value): Array of {@link
         * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add
         * together and are returned in ID order. The order you send them in has no effect.
         * maxItems: 20. earning_rules.anyOf[1][] (Value): {@link
         * LoyaltyEarningRulePreviousAttributes}. An earning rule whose type determines what earns
         * points. earning_rules.anyOf[2] (Value): null. loyalty_program_id (Optional): string or
         * null. The program's Flint ID. loyalty_program_id.anyOf[1] (Value): string. The program's
         * Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_program_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Name of
         * the program shown to buyers. name.anyOf[1] (Value): string. Name of the program shown to
         * buyers. minLength: 1. maxLength: 255. name.anyOf[2] (Value): null. points_name
         * (Optional): {@link LoyaltyPointsNamePreviousAttributes} or null. The singular and plural
         * names of the program's points. points_name.anyOf[1] (Value): {@link
         * LoyaltyPointsNamePreviousAttributes}. points_name.anyOf[2] (Value): null.
         * redemption_enabled (Optional): boolean or null. Allows new reward applications while the
         * program is active. redemption_enabled.anyOf[1] (Value): boolean. Allows new reward
         * applications while the program is active. redemption_enabled.anyOf[2] (Value): null.
         * status (Optional): string or null. Whether the program is active, paused, or archived.
         * Value enum: "active", "inactive", "archived". status.anyOf[1] (Value): string. Whether
         * the program is active, paused, or archived. Value enum: "active", "inactive",
         * "archived". status.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the resource last changed. updated_at.anyOf[1] (Value): string. When the resource last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Automatically enrolls an eligible customer on their first paid order. anyOf[1]
             * (Value): boolean. Automatically enrolls an eligible customer on their first paid
             * order. anyOf[2] (Value): null.
             */
            "automatic_enrollment_enabled"?: ((boolean) | (null));
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Controls new order earning decisions. Existing earned points can still be taken back
             * after refunds. anyOf[1] (Value): boolean. Controls new order earning decisions.
             * Existing earned points can still be taken back after refunds. anyOf[2] (Value):
             * null.
             */
            "earning_enabled"?: ((boolean) | (null));
            /**
             * Owned members of the program. The rules add together and are returned in ID order.
             * The order you send them in has no effect. anyOf[1] (Value): Array of {@link
             * LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add
             * together and are returned in ID order. The order you send them in has no effect.
             * maxItems: 20. anyOf[1][] (Value): {@link LoyaltyEarningRulePreviousAttributes}. An
             * earning rule whose type determines what earns points. anyOf[2] (Value): null.
             */
            "earning_rules"?: ((Array<LoyaltyEarningRulePreviousAttributes>) | (null));
            /**
             * The program's Flint ID. anyOf[1] (Value): string. The program's Flint ID. pattern:
             * ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
             * anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Name of the program shown to buyers. anyOf[1] (Value): string. Name of the program
             * shown to buyers. minLength: 1. maxLength: 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * The singular and plural names of the program's points. anyOf[1] (Value): {@link
             * LoyaltyPointsNamePreviousAttributes}. anyOf[2] (Value): null.
             */
            "points_name"?: ((LoyaltyPointsNamePreviousAttributes) | (null));
            /**
             * Allows new reward applications while the program is active. anyOf[1] (Value):
             * boolean. Allows new reward applications while the program is active. anyOf[2]
             * (Value): null.
             */
            "redemption_enabled"?: ((boolean) | (null));
            /**
             * Whether the program is active, paused, or archived. Value enum: "active",
             * "inactive", "archived". anyOf[1] (Value): string. Whether the program is active,
             * paused, or archived. Value enum: "active", "inactive", "archived". anyOf[2] (Value):
             * null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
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
    /** Value enum: "loyalty_program.updated". */
    "event_type"?: "loyalty_program.updated";
});
export type LoyaltyProgramsCreateParams = (InputValue<CreateLoyaltyProgramRequestInput>)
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
export type LoyaltyProgramsDeleteParams = LoyaltyAccountsDeleteParams;
export type LoyaltyProgramsGetParams = DisputesAcceptParams;
export type LoyaltyProgramsListParams = {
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
export type LoyaltyProgramsUpdateParams = (InputValue<UpdateLoyaltyProgramRequestInput>)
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
/** A discount available in a program's catalog at a fixed points cost. */
export type LoyaltyReward = {
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Description shown to buyers. Null when no description is set. minLength: 1. maxLength: 500.
     */
    "description": string | null;
    /**
     * The deal. An order keeps a copy when it applies this reward. The discount buyers receive
     * when they redeem a reward.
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
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /** Name shown in the catalog and on an order's discount line. minLength: 1. maxLength: 255. */
    "name": string;
    /** Number of points required for this reward. Format: int64. minimum: 1. maximum: 10000000. */
    "points_cost": number;
    /**
     * Whether the reward is active, paused, or archived. Value enum: "active", "inactive",
     * "archived".
     */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** The reward's kind. Set on create. Value enum: "discount". */
    "type": "discount" | (string & {});
    /** When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** The `amount_off` variant of `LoyaltyRewardApplicationMethod`. */
export type LoyaltyRewardAmountOffMethod = {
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
     * Positive fixed discount in the primary currency. allocation determines whether it applies to
     * each matched item or once across the matched set. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_off_money": MoneyValue;
    /**
     * What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used
     * by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Value enum:
     * "subtotal_pre_tax", "subtotal_post_tax".
     */
    "calculation_basis"?: "subtotal_pre_tax" | "subtotal_post_tax" | (string & {});
    /**
     * Alternative positive fixed discounts, keyed by currency code. Each Money currency must match
     * its key. * (Value): {@link MoneyValue}. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "currency_options"?: Record<string, MoneyValue>;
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
    /** Selects the amount_off discount effect and its allowed fields. Value enum: "amount_off". */
    "type": "amount_off" | (string & {});
};
export type LoyaltyRewardAmountOffMethodPreviousAttributes = {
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
     * Positive fixed discount in the primary currency. allocation determines whether it applies to
     * each matched item or once across the matched set. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_off_money"?: ((MoneyValuePreviousAttributes) | (null));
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
     * Alternative positive fixed discounts, keyed by currency code. Each Money currency must match
     * its key. anyOf[1] (Value): Map of {@link MoneyValuePreviousAttributes}. anyOf[1].* (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "currency_options"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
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
     * Selects the amount_off discount effect and its allowed fields. Value enum: "amount_off".
     * anyOf[1] (Value): string. Selects the amount_off discount effect and its allowed fields.
     * Value enum: "amount_off". anyOf[2] (Value): null.
     */
    "type"?: (("amount_off" | (string & {})) | (null));
};
/** The `amount_off` variant of `LoyaltyRewardApplicationMethodInput`. */
export type LoyaltyRewardAmountOffMethodRequest = {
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
     * Positive fixed discount in the primary currency. allocation determines whether it applies to
     * each matched item or once across the matched set. amount (Required): integer string.
     * Positive amount in the currency's minor unit, such as cents for USD. Use an integer string
     * (decimal digits), not a floating-point number. Format: int64. minimum: 1. maximum: 99999999.
     * currency (Required): string. Three-letter uppercase ISO 4217 currency code for this amount,
     * such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "amount_off_money": {
        /**
         * Positive amount in the currency's minor unit, such as cents for USD. Use an integer
         * string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
         * maximum: 99999999.
         */
        "amount": `${bigint}`;
        /**
         * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength:
         * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
         */
        "currency": string;
    };
    /**
     * What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used
     * by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Value enum:
     * "subtotal_pre_tax", "subtotal_post_tax".
     */
    "calculation_basis"?: "subtotal_pre_tax" | "subtotal_post_tax" | (string & {});
    /**
     * Alternative positive fixed discounts, keyed by currency code. Each Money currency must match
     * its key. * (Value): object. *.amount (Required): integer string. Positive amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 1. maximum: 99999999. *.currency (Required):
     * string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
     * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "currency_options"?: Record<string, {
        /**
         * Positive amount in the currency's minor unit, such as cents for USD. Use an integer
         * string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
         * maximum: 99999999.
         */
        "amount": `${bigint}`;
        /**
         * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength:
         * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
         */
        "currency": string;
    }>;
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
    /** Selects the amount_off discount effect and its allowed fields. Value enum: "amount_off". */
    "type": "amount_off" | (string & {});
};
/** The `amount_off` variant of `LoyaltyRewardApplicationMethodInput`. */
export type LoyaltyRewardAmountOffMethodRequestInput = {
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
     * Positive fixed discount in the primary currency. allocation determines whether it applies to
     * each matched item or once across the matched set. amount (Required): integer string.
     * Positive amount in the currency's minor unit, such as cents for USD. Use an integer string
     * (decimal digits), not a floating-point number. Format: int64. minimum: 1. maximum: 99999999.
     * currency (Required): string. Three-letter uppercase ISO 4217 currency code for this amount,
     * such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "amount_off_money": {
        /**
         * Positive amount in the currency's minor unit, such as cents for USD. Use an integer
         * string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
         * maximum: 99999999.
         */
        "amount": `${bigint}` | bigint;
        /**
         * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength:
         * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
         */
        "currency": string;
    };
    /**
     * What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used
     * by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Value enum:
     * "subtotal_pre_tax", "subtotal_post_tax".
     */
    "calculation_basis"?: "subtotal_pre_tax" | "subtotal_post_tax";
    /**
     * Alternative positive fixed discounts, keyed by currency code. Each Money currency must match
     * its key. * (Value): object. *.amount (Required): integer string. Positive amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 1. maximum: 99999999. *.currency (Required):
     * string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
     * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "currency_options"?: Record<string, {
        /**
         * Positive amount in the currency's minor unit, such as cents for USD. Use an integer
         * string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
         * maximum: 99999999.
         */
        "amount": `${bigint}` | bigint;
        /**
         * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength:
         * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
         */
        "currency": string;
    }>;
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
    /** Selects the amount_off discount effect and its allowed fields. Value enum: "amount_off". */
    "type": "amount_off";
};
/** A reward's discount effect. The type selects the fields required to calculate it. */
export type LoyaltyRewardApplicationMethod = ((LoyaltyRewardPercentOffMethod)
    | (LoyaltyRewardAmountOffMethod)
    | (LoyaltyRewardBuyXGetYMethod)
    | (Record<string, unknown>));
/** A reward's discount effect. The type selects the fields required to calculate it. */
export type LoyaltyRewardApplicationMethodPreviousAttributes = (((LoyaltyRewardPercentOffMethodPreviousAttributes)
    | (LoyaltyRewardAmountOffMethodPreviousAttributes)
    | (LoyaltyRewardBuyXGetYMethodPreviousAttributes)
    | (unknown)));
/** A reward's discount effect. The type selects the fields required to calculate it. */
export type LoyaltyRewardApplicationMethodRequest = ((LoyaltyRewardPercentOffMethodRequest)
    | (LoyaltyRewardAmountOffMethodRequest)
    | (LoyaltyRewardBuyXGetYMethodRequest)
    | (Record<string, unknown>));
/** A reward's discount effect. The type selects the fields required to calculate it. */
export type LoyaltyRewardApplicationMethodRequestInput = ((LoyaltyRewardPercentOffMethodRequestInput)
    | (LoyaltyRewardAmountOffMethodRequestInput)
    | (LoyaltyRewardBuyXGetYMethodRequestInput));
export type LoyaltyRewardArchivedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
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
    "event_type"?: "loyalty_reward.archived";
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
    "event_type"?: "loyalty_reward.archived";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_reward.archived";
});
/**
 * The `loyalty_reward.archived` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LoyaltyRewardArchivedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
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
    /** Value enum: "loyalty_reward.archived". */
    "event_type"?: "loyalty_reward.archived";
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
 * The `loyalty_reward.archived` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LoyaltyRewardArchivedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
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
    /** Value enum: "loyalty_reward.archived". */
    "event_type"?: "loyalty_reward.archived";
});
/** The `buy_x_get_y` variant of `LoyaltyRewardApplicationMethod`. */
export type LoyaltyRewardBuyXGetYMethod = {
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
     * Number of qualifying units needed for one application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     */
    "buy_min_quantity": number;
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
    "discounted_item_rules": PromotionRuleGroup;
    /**
     * Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items
     * free. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "get_percent_off": number;
    /**
     * Maximum number of reward units discounted per application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     */
    "get_quantity": number;
    /**
     * Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit
     * beyond the qualifying and reward quantities. Format: int32. minimum: 1.
     */
    "max_applications_per_order"?: number;
    /**
     * Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion. A
     * rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
     * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no
     * rules, or send null where the field is clearable. Responses list rules before nested groups.
     * Under any, a nested group containing only one rule reads back as that rule. Under all,
     * nested groups keep their boundaries to preserve matched_items.subtotal scope. These
     * deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the
     * line items matched by the line_item.* rules in the same all group, including its nested
     * groups.
     */
    "qualifying_item_rules": PromotionRuleGroup;
    /**
     * Which matching reward items receive the discount: the cheapest, the highest priced, or those
     * added first to the order. Defaults to cheapest. Default: "cheapest". Value enum: "cheapest",
     * "highest_price", "first_added".
     */
    "reward_selection"?: "cheapest" | "highest_price" | "first_added" | (string & {});
    /**
     * Selects the buy_x_get_y discount effect and its allowed fields. Value enum: "buy_x_get_y".
     */
    "type": "buy_x_get_y" | (string & {});
};
export type LoyaltyRewardBuyXGetYMethodPreviousAttributes = {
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
     * Number of qualifying units needed for one application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Number of qualifying units needed for one application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     * anyOf[2] (Value): null.
     */
    "buy_min_quantity"?: ((number) | (null));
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
     * Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items
     * free. anyOf[1] (Value): number. Percentage to discount from reward items, from 1 to 100. Use
     * 100 to make the reward items free. minimum: 1. maximum: 100. multipleOf: 0.0001. anyOf[2]
     * (Value): null.
     */
    "get_percent_off"?: ((number) | (null));
    /**
     * Maximum number of reward units discounted per application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Maximum number of reward units discounted per application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     * anyOf[2] (Value): null.
     */
    "get_quantity"?: ((number) | (null));
    /**
     * Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit
     * beyond the qualifying and reward quantities. anyOf[1] (Value): integer. Maximum number of
     * times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the
     * qualifying and reward quantities. Format: int32. minimum: 1. anyOf[2] (Value): null.
     */
    "max_applications_per_order"?: ((number) | (null));
    /**
     * Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion.
     * anyOf[1] (Value): {@link PromotionRuleGroupPreviousAttributes}. A rule group is an object
     * with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays,
     * empty groups, and a rules key are invalid. Omit the field for no rules, or send null where
     * the field is clearable. Responses list rules before nested groups. Under any, a nested group
     * containing only one rule reads back as that rule. Under all, nested groups keep their
     * boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
     * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
     * line_item.* rules in the same all group, including its nested groups. anyOf[2] (Value):
     * null.
     */
    "qualifying_item_rules"?: ((PromotionRuleGroupPreviousAttributes) | (null) | (unknown));
    /**
     * Which matching reward items receive the discount: the cheapest, the highest priced, or those
     * added first to the order. Defaults to cheapest. Value enum: "cheapest", "highest_price",
     * "first_added". anyOf[1] (Value): string. Which matching reward items receive the discount:
     * the cheapest, the highest priced, or those added first to the order. Defaults to cheapest.
     * Default: "cheapest". Value enum: "cheapest", "highest_price", "first_added". anyOf[2]
     * (Value): null.
     */
    "reward_selection"?: (("cheapest" | "highest_price" | "first_added" | (string & {})) | (null));
    /**
     * Selects the buy_x_get_y discount effect and its allowed fields. Value enum: "buy_x_get_y".
     * anyOf[1] (Value): string. Selects the buy_x_get_y discount effect and its allowed fields.
     * Value enum: "buy_x_get_y". anyOf[2] (Value): null.
     */
    "type"?: (("buy_x_get_y" | (string & {})) | (null));
};
/** The `buy_x_get_y` variant of `LoyaltyRewardApplicationMethodInput`. */
export type LoyaltyRewardBuyXGetYMethodRequest = {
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
     * Number of qualifying units needed for one application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     */
    "buy_min_quantity": number;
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
    "discounted_item_rules": PromotionRuleGroupRequest;
    /**
     * Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items
     * free. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "get_percent_off": number;
    /**
     * Maximum number of reward units discounted per application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     */
    "get_quantity": number;
    /**
     * Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit
     * beyond the qualifying and reward quantities. Format: int32. minimum: 1.
     */
    "max_applications_per_order"?: number;
    /**
     * Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion. A
     * rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
     * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no
     * rules, or send null where the field is clearable. Responses list rules before nested groups.
     * Under any, a nested group containing only one rule reads back as that rule. Under all,
     * nested groups keep their boundaries to preserve matched_items.subtotal scope. These
     * deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the
     * line items matched by the line_item.* rules in the same all group, including its nested
     * groups.
     */
    "qualifying_item_rules": PromotionRuleGroupRequest;
    /**
     * Which matching reward items receive the discount: the cheapest, the highest priced, or those
     * added first to the order. Defaults to cheapest. Default: "cheapest". Value enum: "cheapest",
     * "highest_price", "first_added".
     */
    "reward_selection"?: "cheapest" | "highest_price" | "first_added" | (string & {});
    /**
     * Selects the buy_x_get_y discount effect and its allowed fields. Value enum: "buy_x_get_y".
     */
    "type": "buy_x_get_y" | (string & {});
};
/** The `buy_x_get_y` variant of `LoyaltyRewardApplicationMethodInput`. */
export type LoyaltyRewardBuyXGetYMethodRequestInput = {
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
     * Number of qualifying units needed for one application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     */
    "buy_min_quantity": number;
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
    "discounted_item_rules": PromotionRuleGroupRequestInput;
    /**
     * Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items
     * free. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "get_percent_off": number;
    /**
     * Maximum number of reward units discounted per application of a buy_x_get_y promotion.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     */
    "get_quantity": number;
    /**
     * Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit
     * beyond the qualifying and reward quantities. Format: int32. minimum: 1.
     */
    "max_applications_per_order"?: number;
    /**
     * Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion. A
     * rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
     * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no
     * rules, or send null where the field is clearable. Responses list rules before nested groups.
     * Under any, a nested group containing only one rule reads back as that rule. Under all,
     * nested groups keep their boundaries to preserve matched_items.subtotal scope. These
     * deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the
     * line items matched by the line_item.* rules in the same all group, including its nested
     * groups.
     */
    "qualifying_item_rules": PromotionRuleGroupRequestInput;
    /**
     * Which matching reward items receive the discount: the cheapest, the highest priced, or those
     * added first to the order. Defaults to cheapest. Default: "cheapest". Value enum: "cheapest",
     * "highest_price", "first_added".
     */
    "reward_selection"?: "cheapest" | "highest_price" | "first_added";
    /**
     * Selects the buy_x_get_y discount effect and its allowed fields. Value enum: "buy_x_get_y".
     */
    "type": "buy_x_get_y";
};
export type LoyaltyRewardCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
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
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "loyalty_reward.created";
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
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "loyalty_reward.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_reward.created";
});
/**
 * The `loyalty_reward.created` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LoyaltyRewardCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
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
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "loyalty_reward.created". */
    "event_type"?: "loyalty_reward.created";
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
 * The `loyalty_reward.created` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LoyaltyRewardCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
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
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "loyalty_reward.created". */
    "event_type"?: "loyalty_reward.created";
});
/** The discount buyers receive when they redeem a reward. */
export type LoyaltyRewardDiscount = {
    /**
     * How the discount is calculated. A reward's discount effect. The type selects the fields
     * required to calculate it.
     */
    "application_method": LoyaltyRewardApplicationMethod;
    /**
     * Whether the deal discounts the order, line items, or service charges. Value enum: "order",
     * "line_item", "service_charge".
     */
    "discount_class": "order" | "line_item" | "service_charge" | (string & {});
    /**
     * Conditions for applying the deal. Null when there are no additional conditions. anyOf[1]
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
};
export type LoyaltyRewardDiscountPreviousAttributes = {
    /**
     * How the discount is calculated. anyOf[1] (Value): {@link
     * LoyaltyRewardApplicationMethodPreviousAttributes}. A reward's discount effect. The type
     * selects the fields required to calculate it. anyOf[2] (Value): null.
     */
    "application_method"?: ((LoyaltyRewardApplicationMethodPreviousAttributes) | (null) | (unknown));
    /**
     * Whether the deal discounts the order, line items, or service charges. Value enum: "order",
     * "line_item", "service_charge". anyOf[1] (Value): string. Whether the deal discounts the
     * order, line items, or service charges. Value enum: "order", "line_item", "service_charge".
     * anyOf[2] (Value): null.
     */
    "discount_class"?: (("order" | "line_item" | "service_charge" | (string & {})) | (null));
    /**
     * Conditions for applying the deal. Null when there are no additional conditions. anyOf[1]
     * (Value): ({@link PromotionRuleGroupPreviousAttributes} or null). Conditions for applying the
     * deal. Null when there are no additional conditions. anyOf[1].anyOf[1] (Value): {@link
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
    "eligibility_rules"?: (((((PromotionRuleGroupPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
};
/**
 * Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal
 * uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or
 * orders.
 */
export type LoyaltyRewardDiscountRequest = {
    /**
     * The complete discount effect to apply. A reward's discount effect. The type selects the
     * fields required to calculate it.
     */
    "application_method": LoyaltyRewardApplicationMethodRequest;
    /**
     * What the deal discounts. The default is order. Default: "order". Value enum: "order",
     * "line_item", "service_charge".
     */
    "discount_class"?: "order" | "line_item" | "service_charge" | (string & {});
    /**
     * Conditions for applying the deal. Send null to clear all eligibility conditions. anyOf[1]
     * (Value): {@link PromotionRuleGroupRequest}. A rule group is an object with exactly one
     * nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a
     * rules key are invalid. Omit the field for no rules, or send null where the field is
     * clearable. Responses list rules before nested groups. Under any, a nested group containing
     * only one rule reads back as that rule. Under all, nested groups keep their boundaries to
     * preserve matched_items.subtotal scope. These deterministic normalizations stabilize after
     * one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules
     * in the same all group, including its nested groups. anyOf[2] (Value): null.
     */
    "eligibility_rules"?: ((PromotionRuleGroupRequest) | (null) | (unknown));
};
/**
 * Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal
 * uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or
 * orders.
 */
export type LoyaltyRewardDiscountRequestInput = {
    /**
     * The complete discount effect to apply. A reward's discount effect. The type selects the
     * fields required to calculate it.
     */
    "application_method": LoyaltyRewardApplicationMethodRequestInput;
    /**
     * What the deal discounts. The default is order. Default: "order". Value enum: "order",
     * "line_item", "service_charge".
     */
    "discount_class"?: "order" | "line_item" | "service_charge";
    /**
     * Conditions for applying the deal. Send null to clear all eligibility conditions. anyOf[1]
     * (Value): {@link PromotionRuleGroupRequestInput}. A rule group is an object with exactly one
     * nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a
     * rules key are invalid. Omit the field for no rules, or send null where the field is
     * clearable. Responses list rules before nested groups. Under any, a nested group containing
     * only one rule reads back as that rule. Under all, nested groups keep their boundaries to
     * preserve matched_items.subtotal scope. These deterministic normalizations stabilize after
     * one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules
     * in the same all group, including its nested groups. anyOf[2] (Value): null.
     */
    "eligibility_rules"?: ((PromotionRuleGroupRequestInput) | (null));
};
/** A page of `LoyaltyReward` objects. */
export type LoyaltyRewardListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * LoyaltyReward}. A discount available in a program's catalog at a fixed points cost.
     */
    "data": Array<LoyaltyReward>;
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
/** The `percent_off` variant of `LoyaltyRewardApplicationMethod`. */
export type LoyaltyRewardPercentOffMethod = {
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
     * Selects the percent_off discount effect and its allowed fields. Value enum: "percent_off".
     */
    "type": "percent_off" | (string & {});
};
export type LoyaltyRewardPercentOffMethodPreviousAttributes = {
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
     * Selects the percent_off discount effect and its allowed fields. Value enum: "percent_off".
     * anyOf[1] (Value): string. Selects the percent_off discount effect and its allowed fields.
     * Value enum: "percent_off". anyOf[2] (Value): null.
     */
    "type"?: (("percent_off" | (string & {})) | (null));
};
/** The `percent_off` variant of `LoyaltyRewardApplicationMethodInput`. */
export type LoyaltyRewardPercentOffMethodRequest = {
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
     * Selects the percent_off discount effect and its allowed fields. Value enum: "percent_off".
     */
    "type": "percent_off" | (string & {});
};
/** The `percent_off` variant of `LoyaltyRewardApplicationMethodInput`. */
export type LoyaltyRewardPercentOffMethodRequestInput = {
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
     * Selects the percent_off discount effect and its allowed fields. Value enum: "percent_off".
     */
    "type": "percent_off";
};
/** The customer's points and the availability of each active reward for the order. */
export type LoyaltyRewardPreview = {
    /** Points the customer can spend now. Format: int64. */
    "available_points": number;
    /**
     * Points this customer would earn from the order if paid now, excluding any enrollment bonus.
     * Format: int64.
     */
    "estimated_points": number;
    /**
     * The customer's loyalty account. Null when the customer has no account. pattern:
     * ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     */
    "loyalty_account_id": string | null;
    /**
     * The program's singular and plural points names. Null when there is no current program.
     * anyOf[1] (Value): {@link LoyaltyPointsName}. The singular and plural names buyers see for
     * program points. anyOf[2] (Value): null.
     */
    "points_name": ((LoyaltyPointsName) | (null));
    /**
     * Active rewards evaluated against the order. [] (Value): {@link LoyaltyRewardPreviewEntry}.
     * The result for one active reward.
     */
    "rewards": Array<LoyaltyRewardPreviewEntry>;
};
/** The result for one active reward. */
export type LoyaltyRewardPreviewEntry = {
    /** Whether the customer can apply the reward now. */
    "can_apply": boolean;
    /**
     * Why the reward cannot be applied. Null when it can be applied. Value enum:
     * "insufficient_points", "not_eligible", "already_applied", "reward_limit_reached",
     * "not_offered", "not_enrolled", null.
     */
    "decline_reason": "insufficient_points"
        | "not_eligible"
        | "already_applied"
        | "reward_limit_reached"
        | "not_offered"
        | "not_enrolled"
        | null
        | (string & {})
        | null;
    /** Catalog description. Null when the merchant has not provided one. */
    "description": string | null;
    /**
     * The discount this reward would apply. Null when the reward cannot be applied. anyOf[1]
     * (Value): {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. anyOf[2] (Value): null.
     */
    "discount_money": ((MoneyValue) | (null));
    /**
     * The reward being evaluated. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     */
    "loyalty_reward_id": string;
    /** The reward name shown to the customer. */
    "name": string;
    /** Points the reward costs. Format: int64. */
    "points_cost": number;
};
/** The order to evaluate against the loyalty catalog. */
export type LoyaltyRewardPreviewRequest = {
    /**
     * The order to evaluate. minLength: 1. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
};
/** The order to evaluate against the loyalty catalog. */
export type LoyaltyRewardPreviewRequestInput = LoyaltyRewardPreviewRequest;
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
