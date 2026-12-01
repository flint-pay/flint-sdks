import type { MerchantWebhookEnvelope, MetadataMap } from './types-45.js';
import type { PartnerWebhookEnvelope } from './types-52.js';
import type { SubscriptionQuantityChangeLineItemRequest, SubscriptionQuantityChangeLineItemRequestInput } from './types-75.js';
import type { SubscriptionPlanChangeLineItemRequest, SubscriptionPlanChangeLineItemRequestInput } from './types-74.js';
import type { Address, AddressPreviousAttributes, AddressRequest, AddressRequestInput } from './types-0.js';
import type {
    DeliveryInputRequirement,
    DeliveryMerchantDiagnostic,
    DeliveryInputRequirementPreviousAttributes,
    DeliveryMerchantDiagnosticPreviousAttributes
} from './types-20.js';
import type { DeliveryQuoteChoiceGroupResource, DeliveryQuoteChoiceGroupResourcePreviousAttributes } from './types-23.js';
import type {
    ExpandedCustomerSummary,
    ExpandedOrderSummary,
    ErrorRemediation,
    ErrorRemediationPreviousAttributes
} from './types-27.js';
import type { LicenseKeyRestriction } from './types-41.js';
import type { OrderLineItemTax } from './types-48.js';
import type { OrderLineItemTaxRequestInput } from './types-49.js';
export type CategoryUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "assigned_bundle_count": number;
            "assigned_product_count": number;
            "category_id": string;
            "created_at": string;
            "description"?: string;
            "external_reference_id"?: string;
            "handle": string;
            "merchant_id": string;
            "metadata"?: MetadataMap;
            "name": string;
            "status": "active" | "deleted" | (string & {});
            "targeting_reference_count": number;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "assigned_bundle_count"?: ((number) | (null));
            "assigned_product_count"?: ((number) | (null));
            "category_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "description"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "handle"?: ((string) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "status"?: (("active" | "deleted" | (string & {})) | (null));
            "targeting_reference_count"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "category.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "assigned_bundle_count": number;
            "assigned_product_count": number;
            "category_id": string;
            "created_at": string;
            "description"?: string;
            "external_reference_id"?: string;
            "handle": string;
            "merchant_id": string;
            "metadata"?: MetadataMap;
            "name": string;
            "status": "active" | "deleted" | (string & {});
            "targeting_reference_count": number;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "assigned_bundle_count"?: ((number) | (null));
            "assigned_product_count"?: ((number) | (null));
            "category_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "description"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "handle"?: ((string) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "status"?: (("active" | "deleted" | (string & {})) | (null));
            "targeting_reference_count"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "category.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "category.updated";
});
/**
 * The `category.updated` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type CategoryUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.assigned_bundle_count (Required): integer. Number of bundles
     * currently assigned to the category. Format: int64. object.assigned_product_count (Required):
     * integer. Number of products currently assigned to the category. Format: int64.
     * object.category_id (Required): string. Stable identifier of the category. Example:
     * "ctg_01KEZF7C001T4WWBPVGWRZD88Q". object.created_at (Required): string. When this resource
     * was created, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.description (Optional): string. Description of the category.
     * object.external_reference_id (Optional): string. Caller-owned identifier for this resource
     * in an external system. maxLength: 255. Example: "warehouse-1842". object.handle (Required):
     * string. Immutable handle used to assign this category to products and bundles.
     * object.merchant_id (Required): string. Identifier of the merchant that owns this resource.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.metadata (Optional): {@link MetadataMap}.
     * Caller-owned metadata stored on this resource. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Category name shown to buyers.
     * object.status (Required): string. Category lifecycle status. Active categories can be
     * assigned; deleted is returned only by DELETE. Value enum: "active", "deleted".
     * object.targeting_reference_count (Required): integer. Number of promotions, return reasons
     * and return policy versions that reference this category. Deleting the category is refused
     * with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or `assigned_bundle_count`
     * is above zero. Format: int64. object.updated_at (Required): string. When this resource last
     * changed, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Persisted owned-state version. Clock-based availability
     * and expanded resources do not advance this counter. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.assigned_bundle_count (Optional): integer or null. Number of bundles
     * currently assigned to the category. previous_attributes.assigned_bundle_count.anyOf[1]
     * (Value): integer. Number of bundles currently assigned to the category. Format: int64.
     * previous_attributes.assigned_bundle_count.anyOf[2] (Value): null.
     * previous_attributes.assigned_product_count (Optional): integer or null. Number of products
     * currently assigned to the category. previous_attributes.assigned_product_count.anyOf[1]
     * (Value): integer. Number of products currently assigned to the category. Format: int64.
     * previous_attributes.assigned_product_count.anyOf[2] (Value): null.
     * previous_attributes.category_id (Optional): string or null. Stable identifier of the
     * category. previous_attributes.category_id.anyOf[1] (Value): string. Stable identifier of the
     * category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q".
     * previous_attributes.category_id.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. When this resource was created, as an RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. When this resource was created, as
     * an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.description
     * (Optional): string or null. Description of the category.
     * previous_attributes.description.anyOf[1] (Value): string. Description of the category.
     * previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.handle
     * (Optional): string or null. Immutable handle used to assign this category to products and
     * bundles. previous_attributes.handle.anyOf[1] (Value): string. Immutable handle used to
     * assign this category to products and bundles. previous_attributes.handle.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. Identifier of the merchant
     * that owns this resource. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * Identifier of the merchant that owns this resource. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Caller-owned metadata
     * stored on this resource. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. Category name shown to buyers. previous_attributes.name.anyOf[1] (Value):
     * string. Category name shown to buyers. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Category lifecycle status. Active
     * categories can be assigned; deleted is returned only by DELETE. Value enum: "active",
     * "deleted". previous_attributes.status.anyOf[1] (Value): string. Category lifecycle status.
     * Active categories can be assigned; deleted is returned only by DELETE. Value enum: "active",
     * "deleted". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.targeting_reference_count (Optional): integer or null. Number of
     * promotions, return reasons and return policy versions that reference this category. Deleting
     * the category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or
     * `assigned_bundle_count` is above zero.
     * previous_attributes.targeting_reference_count.anyOf[1] (Value): integer. Number of
     * promotions, return reasons and return policy versions that reference this category. Deleting
     * the category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or
     * `assigned_bundle_count` is above zero. Format: int64.
     * previous_attributes.targeting_reference_count.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When this resource last changed,
     * as an RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string. When this
     * resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted owned-state version.
     * Clock-based availability and expanded resources do not advance this counter.
     * previous_attributes.version.anyOf[1] (Value): integer. Persisted owned-state version.
     * Clock-based availability and expanded resources do not advance this counter. Format: uint64.
     * minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * assigned_bundle_count (Required): integer. Number of bundles currently assigned to the
         * category. Format: int64. assigned_product_count (Required): integer. Number of products
         * currently assigned to the category. Format: int64. category_id (Required): string.
         * Stable identifier of the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q". created_at
         * (Required): string. When this resource was created, as an RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". description (Optional): string. Description
         * of the category. external_reference_id (Optional): string. Caller-owned identifier for
         * this resource in an external system. maxLength: 255. Example: "warehouse-1842". handle
         * (Required): string. Immutable handle used to assign this category to products and
         * bundles. merchant_id (Required): string. Identifier of the merchant that owns this
         * resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". metadata (Optional): {@link
         * MetadataMap}. Caller-owned metadata stored on this resource. Caller-owned key-value data
         * stored on a resource. Keys starting with flint_ are reserved for Flint and are not
         * returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written
         * before those limits may not satisfy them. name (Required): string. Category name shown
         * to buyers. status (Required): string. Category lifecycle status. Active categories can
         * be assigned; deleted is returned only by DELETE. Value enum: "active", "deleted".
         * targeting_reference_count (Required): integer. Number of promotions, return reasons and
         * return policy versions that reference this category. Deleting the category is refused
         * with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or
         * `assigned_bundle_count` is above zero. Format: int64. updated_at (Required): string.
         * When this resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Persisted owned-state version.
         * Clock-based availability and expanded resources do not advance this counter. Format:
         * uint64. minimum: 1.
         */
        "object": {
            /** Number of bundles currently assigned to the category. Format: int64. */
            "assigned_bundle_count": number;
            /** Number of products currently assigned to the category. Format: int64. */
            "assigned_product_count": number;
            /** Stable identifier of the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q". */
            "category_id": string;
            /**
             * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** Description of the category. */
            "description"?: string;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /** Immutable handle used to assign this category to products and bundles. */
            "handle": string;
            /**
             * Identifier of the merchant that owns this resource. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Caller-owned metadata stored on this resource. Caller-owned key-value data stored on
             * a resource. Keys starting with flint_ are reserved for Flint and are not returned.
             * Writes follow the limits on MetadataInput and MetadataPatchInput; maps written
             * before those limits may not satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Category name shown to buyers. */
            "name": string;
            /**
             * Category lifecycle status. Active categories can be assigned; deleted is returned
             * only by DELETE. Value enum: "active", "deleted".
             */
            "status": "active" | "deleted" | (string & {});
            /**
             * Number of promotions, return reasons and return policy versions that reference this
             * category. Deleting the category is refused with `409 RESOURCE_IN_USE` while this or
             * `assigned_product_count` or `assigned_bundle_count` is above zero. Format: int64.
             */
            "targeting_reference_count": number;
            /**
             * When this resource last changed, as an RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Persisted owned-state version. Clock-based availability and expanded resources do
             * not advance this counter. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. assigned_bundle_count (Optional): integer or
         * null. Number of bundles currently assigned to the category.
         * assigned_bundle_count.anyOf[1] (Value): integer. Number of bundles currently assigned to
         * the category. Format: int64. assigned_bundle_count.anyOf[2] (Value): null.
         * assigned_product_count (Optional): integer or null. Number of products currently
         * assigned to the category. assigned_product_count.anyOf[1] (Value): integer. Number of
         * products currently assigned to the category. Format: int64.
         * assigned_product_count.anyOf[2] (Value): null. category_id (Optional): string or null.
         * Stable identifier of the category. category_id.anyOf[1] (Value): string. Stable
         * identifier of the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q".
         * category_id.anyOf[2] (Value): null. created_at (Optional): string or null. When this
         * resource was created, as an RFC3339 timestamp. created_at.anyOf[1] (Value): string. When
         * this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. description (Optional):
         * string or null. Description of the category. description.anyOf[1] (Value): string.
         * Description of the category. description.anyOf[2] (Value): null. external_reference_id
         * (Optional): string or null. Caller-owned identifier for this resource in an external
         * system. external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. handle (Optional): string or null.
         * Immutable handle used to assign this category to products and bundles. handle.anyOf[1]
         * (Value): string. Immutable handle used to assign this category to products and bundles.
         * handle.anyOf[2] (Value): null. merchant_id (Optional): string or null. Identifier of the
         * merchant that owns this resource. merchant_id.anyOf[1] (Value): string. Identifier of
         * the merchant that owns this resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
         * merchant_id.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap} or null.
         * Caller-owned metadata stored on this resource. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Category
         * name shown to buyers. name.anyOf[1] (Value): string. Category name shown to buyers.
         * name.anyOf[2] (Value): null. status (Optional): string or null. Category lifecycle
         * status. Active categories can be assigned; deleted is returned only by DELETE. Value
         * enum: "active", "deleted". status.anyOf[1] (Value): string. Category lifecycle status.
         * Active categories can be assigned; deleted is returned only by DELETE. Value enum:
         * "active", "deleted". status.anyOf[2] (Value): null. targeting_reference_count
         * (Optional): integer or null. Number of promotions, return reasons and return policy
         * versions that reference this category. Deleting the category is refused with `409
         * RESOURCE_IN_USE` while this or `assigned_product_count` or `assigned_bundle_count` is
         * above zero. targeting_reference_count.anyOf[1] (Value): integer. Number of promotions,
         * return reasons and return policy versions that reference this category. Deleting the
         * category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or
         * `assigned_bundle_count` is above zero. Format: int64. targeting_reference_count.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. When this resource last changed,
         * as an RFC3339 timestamp. updated_at.anyOf[1] (Value): string. When this resource last
         * changed, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * owned-state version. Clock-based availability and expanded resources do not advance this
         * counter. version.anyOf[1] (Value): integer. Persisted owned-state version. Clock-based
         * availability and expanded resources do not advance this counter. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Number of bundles currently assigned to the category. anyOf[1] (Value): integer.
             * Number of bundles currently assigned to the category. Format: int64. anyOf[2]
             * (Value): null.
             */
            "assigned_bundle_count"?: ((number) | (null));
            /**
             * Number of products currently assigned to the category. anyOf[1] (Value): integer.
             * Number of products currently assigned to the category. Format: int64. anyOf[2]
             * (Value): null.
             */
            "assigned_product_count"?: ((number) | (null));
            /**
             * Stable identifier of the category. anyOf[1] (Value): string. Stable identifier of
             * the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q". anyOf[2] (Value): null.
             */
            "category_id"?: ((string) | (null));
            /**
             * When this resource was created, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Description of the category. anyOf[1] (Value): string. Description of the category.
             * anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Immutable handle used to assign this category to products and bundles. anyOf[1]
             * (Value): string. Immutable handle used to assign this category to products and
             * bundles. anyOf[2] (Value): null.
             */
            "handle"?: ((string) | (null));
            /**
             * Identifier of the merchant that owns this resource. anyOf[1] (Value): string.
             * Identifier of the merchant that owns this resource. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Caller-owned metadata stored on this resource. anyOf[1] (Value): {@link
             * MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Category name shown to buyers. anyOf[1] (Value): string. Category name shown to
             * buyers. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Category lifecycle status. Active categories can be assigned; deleted is returned
             * only by DELETE. Value enum: "active", "deleted". anyOf[1] (Value): string. Category
             * lifecycle status. Active categories can be assigned; deleted is returned only by
             * DELETE. Value enum: "active", "deleted". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "deleted" | (string & {})) | (null));
            /**
             * Number of promotions, return reasons and return policy versions that reference this
             * category. Deleting the category is refused with `409 RESOURCE_IN_USE` while this or
             * `assigned_product_count` or `assigned_bundle_count` is above zero. anyOf[1] (Value):
             * integer. Number of promotions, return reasons and return policy versions that
             * reference this category. Deleting the category is refused with `409 RESOURCE_IN_USE`
             * while this or `assigned_product_count` or `assigned_bundle_count` is above zero.
             * Format: int64. anyOf[2] (Value): null.
             */
            "targeting_reference_count"?: ((number) | (null));
            /**
             * When this resource last changed, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource last changed, as an RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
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
    /** Value enum: "category.updated". */
    "event_type"?: "category.updated";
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
 * The `category.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type CategoryUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.assigned_bundle_count (Required): integer. Number of bundles
     * currently assigned to the category. Format: int64. object.assigned_product_count (Required):
     * integer. Number of products currently assigned to the category. Format: int64.
     * object.category_id (Required): string. Stable identifier of the category. Example:
     * "ctg_01KEZF7C001T4WWBPVGWRZD88Q". object.created_at (Required): string. When this resource
     * was created, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.description (Optional): string. Description of the category.
     * object.external_reference_id (Optional): string. Caller-owned identifier for this resource
     * in an external system. maxLength: 255. Example: "warehouse-1842". object.handle (Required):
     * string. Immutable handle used to assign this category to products and bundles.
     * object.merchant_id (Required): string. Identifier of the merchant that owns this resource.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.metadata (Optional): {@link MetadataMap}.
     * Caller-owned metadata stored on this resource. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Category name shown to buyers.
     * object.status (Required): string. Category lifecycle status. Active categories can be
     * assigned; deleted is returned only by DELETE. Value enum: "active", "deleted".
     * object.targeting_reference_count (Required): integer. Number of promotions, return reasons
     * and return policy versions that reference this category. Deleting the category is refused
     * with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or `assigned_bundle_count`
     * is above zero. Format: int64. object.updated_at (Required): string. When this resource last
     * changed, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Persisted owned-state version. Clock-based availability
     * and expanded resources do not advance this counter. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.assigned_bundle_count (Optional): integer or null. Number of bundles
     * currently assigned to the category. previous_attributes.assigned_bundle_count.anyOf[1]
     * (Value): integer. Number of bundles currently assigned to the category. Format: int64.
     * previous_attributes.assigned_bundle_count.anyOf[2] (Value): null.
     * previous_attributes.assigned_product_count (Optional): integer or null. Number of products
     * currently assigned to the category. previous_attributes.assigned_product_count.anyOf[1]
     * (Value): integer. Number of products currently assigned to the category. Format: int64.
     * previous_attributes.assigned_product_count.anyOf[2] (Value): null.
     * previous_attributes.category_id (Optional): string or null. Stable identifier of the
     * category. previous_attributes.category_id.anyOf[1] (Value): string. Stable identifier of the
     * category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q".
     * previous_attributes.category_id.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. When this resource was created, as an RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. When this resource was created, as
     * an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.description
     * (Optional): string or null. Description of the category.
     * previous_attributes.description.anyOf[1] (Value): string. Description of the category.
     * previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.handle
     * (Optional): string or null. Immutable handle used to assign this category to products and
     * bundles. previous_attributes.handle.anyOf[1] (Value): string. Immutable handle used to
     * assign this category to products and bundles. previous_attributes.handle.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. Identifier of the merchant
     * that owns this resource. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * Identifier of the merchant that owns this resource. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Caller-owned metadata
     * stored on this resource. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. Category name shown to buyers. previous_attributes.name.anyOf[1] (Value):
     * string. Category name shown to buyers. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Category lifecycle status. Active
     * categories can be assigned; deleted is returned only by DELETE. Value enum: "active",
     * "deleted". previous_attributes.status.anyOf[1] (Value): string. Category lifecycle status.
     * Active categories can be assigned; deleted is returned only by DELETE. Value enum: "active",
     * "deleted". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.targeting_reference_count (Optional): integer or null. Number of
     * promotions, return reasons and return policy versions that reference this category. Deleting
     * the category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or
     * `assigned_bundle_count` is above zero.
     * previous_attributes.targeting_reference_count.anyOf[1] (Value): integer. Number of
     * promotions, return reasons and return policy versions that reference this category. Deleting
     * the category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or
     * `assigned_bundle_count` is above zero. Format: int64.
     * previous_attributes.targeting_reference_count.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When this resource last changed,
     * as an RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string. When this
     * resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted owned-state version.
     * Clock-based availability and expanded resources do not advance this counter.
     * previous_attributes.version.anyOf[1] (Value): integer. Persisted owned-state version.
     * Clock-based availability and expanded resources do not advance this counter. Format: uint64.
     * minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * assigned_bundle_count (Required): integer. Number of bundles currently assigned to the
         * category. Format: int64. assigned_product_count (Required): integer. Number of products
         * currently assigned to the category. Format: int64. category_id (Required): string.
         * Stable identifier of the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q". created_at
         * (Required): string. When this resource was created, as an RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". description (Optional): string. Description
         * of the category. external_reference_id (Optional): string. Caller-owned identifier for
         * this resource in an external system. maxLength: 255. Example: "warehouse-1842". handle
         * (Required): string. Immutable handle used to assign this category to products and
         * bundles. merchant_id (Required): string. Identifier of the merchant that owns this
         * resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". metadata (Optional): {@link
         * MetadataMap}. Caller-owned metadata stored on this resource. Caller-owned key-value data
         * stored on a resource. Keys starting with flint_ are reserved for Flint and are not
         * returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written
         * before those limits may not satisfy them. name (Required): string. Category name shown
         * to buyers. status (Required): string. Category lifecycle status. Active categories can
         * be assigned; deleted is returned only by DELETE. Value enum: "active", "deleted".
         * targeting_reference_count (Required): integer. Number of promotions, return reasons and
         * return policy versions that reference this category. Deleting the category is refused
         * with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or
         * `assigned_bundle_count` is above zero. Format: int64. updated_at (Required): string.
         * When this resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Persisted owned-state version.
         * Clock-based availability and expanded resources do not advance this counter. Format:
         * uint64. minimum: 1.
         */
        "object": {
            /** Number of bundles currently assigned to the category. Format: int64. */
            "assigned_bundle_count": number;
            /** Number of products currently assigned to the category. Format: int64. */
            "assigned_product_count": number;
            /** Stable identifier of the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q". */
            "category_id": string;
            /**
             * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** Description of the category. */
            "description"?: string;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /** Immutable handle used to assign this category to products and bundles. */
            "handle": string;
            /**
             * Identifier of the merchant that owns this resource. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Caller-owned metadata stored on this resource. Caller-owned key-value data stored on
             * a resource. Keys starting with flint_ are reserved for Flint and are not returned.
             * Writes follow the limits on MetadataInput and MetadataPatchInput; maps written
             * before those limits may not satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Category name shown to buyers. */
            "name": string;
            /**
             * Category lifecycle status. Active categories can be assigned; deleted is returned
             * only by DELETE. Value enum: "active", "deleted".
             */
            "status": "active" | "deleted" | (string & {});
            /**
             * Number of promotions, return reasons and return policy versions that reference this
             * category. Deleting the category is refused with `409 RESOURCE_IN_USE` while this or
             * `assigned_product_count` or `assigned_bundle_count` is above zero. Format: int64.
             */
            "targeting_reference_count": number;
            /**
             * When this resource last changed, as an RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Persisted owned-state version. Clock-based availability and expanded resources do
             * not advance this counter. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. assigned_bundle_count (Optional): integer or
         * null. Number of bundles currently assigned to the category.
         * assigned_bundle_count.anyOf[1] (Value): integer. Number of bundles currently assigned to
         * the category. Format: int64. assigned_bundle_count.anyOf[2] (Value): null.
         * assigned_product_count (Optional): integer or null. Number of products currently
         * assigned to the category. assigned_product_count.anyOf[1] (Value): integer. Number of
         * products currently assigned to the category. Format: int64.
         * assigned_product_count.anyOf[2] (Value): null. category_id (Optional): string or null.
         * Stable identifier of the category. category_id.anyOf[1] (Value): string. Stable
         * identifier of the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q".
         * category_id.anyOf[2] (Value): null. created_at (Optional): string or null. When this
         * resource was created, as an RFC3339 timestamp. created_at.anyOf[1] (Value): string. When
         * this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. description (Optional):
         * string or null. Description of the category. description.anyOf[1] (Value): string.
         * Description of the category. description.anyOf[2] (Value): null. external_reference_id
         * (Optional): string or null. Caller-owned identifier for this resource in an external
         * system. external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. handle (Optional): string or null.
         * Immutable handle used to assign this category to products and bundles. handle.anyOf[1]
         * (Value): string. Immutable handle used to assign this category to products and bundles.
         * handle.anyOf[2] (Value): null. merchant_id (Optional): string or null. Identifier of the
         * merchant that owns this resource. merchant_id.anyOf[1] (Value): string. Identifier of
         * the merchant that owns this resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
         * merchant_id.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap} or null.
         * Caller-owned metadata stored on this resource. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Category
         * name shown to buyers. name.anyOf[1] (Value): string. Category name shown to buyers.
         * name.anyOf[2] (Value): null. status (Optional): string or null. Category lifecycle
         * status. Active categories can be assigned; deleted is returned only by DELETE. Value
         * enum: "active", "deleted". status.anyOf[1] (Value): string. Category lifecycle status.
         * Active categories can be assigned; deleted is returned only by DELETE. Value enum:
         * "active", "deleted". status.anyOf[2] (Value): null. targeting_reference_count
         * (Optional): integer or null. Number of promotions, return reasons and return policy
         * versions that reference this category. Deleting the category is refused with `409
         * RESOURCE_IN_USE` while this or `assigned_product_count` or `assigned_bundle_count` is
         * above zero. targeting_reference_count.anyOf[1] (Value): integer. Number of promotions,
         * return reasons and return policy versions that reference this category. Deleting the
         * category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or
         * `assigned_bundle_count` is above zero. Format: int64. targeting_reference_count.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. When this resource last changed,
         * as an RFC3339 timestamp. updated_at.anyOf[1] (Value): string. When this resource last
         * changed, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * owned-state version. Clock-based availability and expanded resources do not advance this
         * counter. version.anyOf[1] (Value): integer. Persisted owned-state version. Clock-based
         * availability and expanded resources do not advance this counter. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Number of bundles currently assigned to the category. anyOf[1] (Value): integer.
             * Number of bundles currently assigned to the category. Format: int64. anyOf[2]
             * (Value): null.
             */
            "assigned_bundle_count"?: ((number) | (null));
            /**
             * Number of products currently assigned to the category. anyOf[1] (Value): integer.
             * Number of products currently assigned to the category. Format: int64. anyOf[2]
             * (Value): null.
             */
            "assigned_product_count"?: ((number) | (null));
            /**
             * Stable identifier of the category. anyOf[1] (Value): string. Stable identifier of
             * the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q". anyOf[2] (Value): null.
             */
            "category_id"?: ((string) | (null));
            /**
             * When this resource was created, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Description of the category. anyOf[1] (Value): string. Description of the category.
             * anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Immutable handle used to assign this category to products and bundles. anyOf[1]
             * (Value): string. Immutable handle used to assign this category to products and
             * bundles. anyOf[2] (Value): null.
             */
            "handle"?: ((string) | (null));
            /**
             * Identifier of the merchant that owns this resource. anyOf[1] (Value): string.
             * Identifier of the merchant that owns this resource. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Caller-owned metadata stored on this resource. anyOf[1] (Value): {@link
             * MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Category name shown to buyers. anyOf[1] (Value): string. Category name shown to
             * buyers. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Category lifecycle status. Active categories can be assigned; deleted is returned
             * only by DELETE. Value enum: "active", "deleted". anyOf[1] (Value): string. Category
             * lifecycle status. Active categories can be assigned; deleted is returned only by
             * DELETE. Value enum: "active", "deleted". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "deleted" | (string & {})) | (null));
            /**
             * Number of promotions, return reasons and return policy versions that reference this
             * category. Deleting the category is refused with `409 RESOURCE_IN_USE` while this or
             * `assigned_product_count` or `assigned_bundle_count` is above zero. anyOf[1] (Value):
             * integer. Number of promotions, return reasons and return policy versions that
             * reference this category. Deleting the category is refused with `409 RESOURCE_IN_USE`
             * while this or `assigned_product_count` or `assigned_bundle_count` is above zero.
             * Format: int64. anyOf[2] (Value): null.
             */
            "targeting_reference_count"?: ((number) | (null));
            /**
             * When this resource last changed, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource last changed, as an RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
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
    /** Value enum: "category.updated". */
    "event_type"?: "category.updated";
});
/** The request body for: Change subscription plan. */
export type ChangeMeSubscriptionPlanRequest = ({
    /**
     * Send with billing_interval_count to choose a target plan option. Omit both to keep the
     * current interval if the target offers that pair, otherwise use the target plan's default
     * interval and count. Value enum: "daily", "weekly", "monthly", "yearly".
     */
    "billing_interval"?: "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /**
     * Required when billing_interval is sent; billing_interval is required when this field is
     * sent. minimum: 1. maximum: 365.
     */
    "billing_interval_count"?: number;
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * The target subscription plan. minLength: 1. pattern: ^plan_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id": string;
});
/** The request body for: Change subscription plan. */
export type ChangeMeSubscriptionPlanRequestInput = ({
    /**
     * Send with billing_interval_count to choose a target plan option. Omit both to keep the
     * current interval if the target offers that pair, otherwise use the target plan's default
     * interval and count. Value enum: "daily", "weekly", "monthly", "yearly".
     */
    "billing_interval"?: "daily" | "weekly" | "monthly" | "yearly";
    /**
     * Required when billing_interval is sent; billing_interval is required when this field is
     * sent. minimum: 1. maximum: 365.
     */
    "billing_interval_count"?: number;
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * The target subscription plan. minLength: 1. pattern: ^plan_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id": string;
});
/** The request body for: Change subscription quantity. */
export type ChangeMeSubscriptionQuantityRequest = {
    /**
     * period_end schedules the new quantities for the next billing boundary; prorated_now charges
     * the difference now for an eligible digital line. Value enum: "period_end", "prorated_now".
     */
    "billing_starts": "period_end" | "prorated_now" | (string & {});
    /** Reject the request if the subscription version has changed. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * The frozen adjustable subscription line and its quantity, within min_quantity and
     * max_quantity. Omitted lines keep their quantities. minItems: 1. maxItems: 50. [] (Value):
     * {@link SubscriptionQuantityChangeLineItemRequest}. Quantity for an existing subscription
     * line.
     */
    "line_items": Array<SubscriptionQuantityChangeLineItemRequest>;
};
/** The request body for: Change subscription quantity. */
export type ChangeMeSubscriptionQuantityRequestInput = {
    /**
     * period_end schedules the new quantities for the next billing boundary; prorated_now charges
     * the difference now for an eligible digital line. Value enum: "period_end", "prorated_now".
     */
    "billing_starts": "period_end" | "prorated_now";
    /** Reject the request if the subscription version has changed. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * The frozen adjustable subscription line and its quantity, within min_quantity and
     * max_quantity. Omitted lines keep their quantities. minItems: 1. maxItems: 50. [] (Value):
     * {@link SubscriptionQuantityChangeLineItemRequestInput}. Quantity for an existing
     * subscription line.
     */
    "line_items": Array<SubscriptionQuantityChangeLineItemRequestInput>;
};
/** The request body for: Change subscription plan. */
export type ChangeSubscriptionPlanRequest = ({
    /**
     * Send with billing_interval_count to choose a target plan option. Omit both to keep the
     * current interval if the target offers that pair, otherwise use the target plan's default
     * interval and count. Value enum: "daily", "weekly", "monthly", "yearly".
     */
    "billing_interval"?: "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /**
     * Required when billing_interval is sent; billing_interval is required when this field is
     * sent. minimum: 1. maximum: 365.
     */
    "billing_interval_count"?: number;
    /**
     * now bills a new period with credit for unused paid item time. next_renewal changes the plan
     * immediately and keeps the current paid period and next billing date. period_end keeps the
     * current plan until the next charged renewal, then applies and bills the scheduled terms.
     * prorated_now charges the new terms for the rest of the current period, less unused paid item
     * credit, and keeps the billing period and anchor. Value enum: "now", "next_renewal",
     * "period_end", "prorated_now".
     */
    "billing_starts": "now" | "next_renewal" | "period_end" | "prorated_now" | (string & {});
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Optional quantities for target plan lines, with no duplicate IDs. Omitted lines carry their
     * paired current line's quantity, or use the target line's quantity when unpaired. If an
     * adjusted current quantity cannot be paired, send a quantity for every target line. []
     * (Value): {@link SubscriptionPlanChangeLineItemRequest}. Quantity override for a line in the
     * target subscription plan.
     */
    "line_items"?: Array<SubscriptionPlanChangeLineItemRequest>;
    /**
     * The target subscription plan. minLength: 1. pattern: ^plan_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id": string;
});
/** The request body for: Change subscription plan. */
export type ChangeSubscriptionPlanRequestInput = ({
    /**
     * Send with billing_interval_count to choose a target plan option. Omit both to keep the
     * current interval if the target offers that pair, otherwise use the target plan's default
     * interval and count. Value enum: "daily", "weekly", "monthly", "yearly".
     */
    "billing_interval"?: "daily" | "weekly" | "monthly" | "yearly";
    /**
     * Required when billing_interval is sent; billing_interval is required when this field is
     * sent. minimum: 1. maximum: 365.
     */
    "billing_interval_count"?: number;
    /**
     * now bills a new period with credit for unused paid item time. next_renewal changes the plan
     * immediately and keeps the current paid period and next billing date. period_end keeps the
     * current plan until the next charged renewal, then applies and bills the scheduled terms.
     * prorated_now charges the new terms for the rest of the current period, less unused paid item
     * credit, and keeps the billing period and anchor. Value enum: "now", "next_renewal",
     * "period_end", "prorated_now".
     */
    "billing_starts": "now" | "next_renewal" | "period_end" | "prorated_now";
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Optional quantities for target plan lines, with no duplicate IDs. Omitted lines carry their
     * paired current line's quantity, or use the target line's quantity when unpaired. If an
     * adjusted current quantity cannot be paired, send a quantity for every target line. []
     * (Value): {@link SubscriptionPlanChangeLineItemRequestInput}. Quantity override for a line in
     * the target subscription plan.
     */
    "line_items"?: Array<SubscriptionPlanChangeLineItemRequestInput>;
    /**
     * The target subscription plan. minLength: 1. pattern: ^plan_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id": string;
});
/** The request body for: Change subscription quantity. */
export type ChangeSubscriptionQuantityRequest = {
    /**
     * prorated_now charges the prorated difference now and keeps the current period and anchor;
     * next_renewal changes quantities now without charging; period_end schedules them for the next
     * billing boundary. Value enum: "prorated_now", "next_renewal", "period_end".
     */
    "billing_starts": "prorated_now" | "next_renewal" | "period_end" | (string & {});
    /** Reject the request if the subscription version has changed. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Quantities for existing subscription lines, with distinct IDs. Omitted lines keep their
     * quantities. line_items is required. minItems: 1. maxItems: 50. [] (Value): {@link
     * SubscriptionQuantityChangeLineItemRequest}. Quantity for an existing subscription line.
     */
    "line_items": Array<SubscriptionQuantityChangeLineItemRequest>;
};
/** The request body for: Change subscription quantity. */
export type ChangeSubscriptionQuantityRequestInput = {
    /**
     * prorated_now charges the prorated difference now and keeps the current period and anchor;
     * next_renewal changes quantities now without charging; period_end schedules them for the next
     * billing boundary. Value enum: "prorated_now", "next_renewal", "period_end".
     */
    "billing_starts": "prorated_now" | "next_renewal" | "period_end";
    /** Reject the request if the subscription version has changed. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Quantities for existing subscription lines, with distinct IDs. Omitted lines keep their
     * quantities. line_items is required. minItems: 1. maxItems: 50. [] (Value): {@link
     * SubscriptionQuantityChangeLineItemRequestInput}. Quantity for an existing subscription line.
     */
    "line_items": Array<SubscriptionQuantityChangeLineItemRequestInput>;
};
/** An optional admission code to verify and an optional version fence. */
export type CheckInTicketRequest = {
    /**
     * The 16-character Crockford base32 admission code scanned at the door. Spaces, hyphens and
     * ASCII lowercase are normalized. Omit it to check the ticket in manually. minLength: 16.
     */
    "admission_code"?: string;
    /**
     * The ticket version last read. The change applies only while the ticket is at this version; a
     * stale value returns 409 VERSION_CONFLICT, even when the ticket's status would also refuse
     * the change. Door scanners usually omit it. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
};
/** An optional admission code to verify and an optional version fence. */
export type CheckInTicketRequestInput = CheckInTicketRequest;
/** Billing details collected in Checkout for a successful payment. */
export type CheckoutBillingContact = {
    /**
     * Billing address entered by the buyer. Null when no billing address was collected. anyOf[1]
     * (Value): {@link Address}. A postal address. Every address has country. Addresses Flint
     * checked as complete (customer and saved addresses, merchant, location, invoice, order
     * delivery destination, tax identity, fulfillment recipient and pickup addresses) always have
     * line1 and city, and US ones always have state and postal_code. Delivery quote destinations,
     * buyer locations and postal-code tax locations hold only what was provided, such as
     * postal_code and country. anyOf[2] (Value): null.
     */
    "address": ((Address) | (null));
    /** Billing name entered by the buyer. */
    "name": string;
};
export type CheckoutBillingContactPreviousAttributes = {
    /**
     * Billing address entered by the buyer. Null when no billing address was collected. anyOf[1]
     * (Value): {@link AddressPreviousAttributes}. anyOf[2] (Value): null.
     */
    "address"?: ((AddressPreviousAttributes) | (null));
    /**
     * Billing name entered by the buyer. anyOf[1] (Value): string. Billing name entered by the
     * buyer. anyOf[2] (Value): null.
     */
    "name"?: ((string) | (null));
};
/** Buyer contact supplied with payment or saved during checkout. */
export type CheckoutBuyerContact = {
    /**
     * Whether the buyer opted into marketing during checkout. On an order, this is the choice
     * recorded when payment started. An omitted value in an older response means false.
     */
    "accepts_marketing"?: boolean;
    /**
     * Company name saved in checkout or recorded when payment started. Null when no company name
     * was saved. Older stored responses may omit it. maxLength: 255.
     */
    "company_name"?: string | null;
    /**
     * Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared
     * distinguishes an explicit clear. Format: email. maxLength: 255. Example:
     * "buyer@example.com".
     */
    "email": string | null;
    /**
     * True when the buyer explicitly cleared the email, including before entering one. Saving an
     * email resets it to false. Do not restore a prefilled email while true.
     */
    "is_email_cleared": boolean;
    /**
     * True when the buyer explicitly cleared the phone, including before entering one. Saving a
     * phone resets it to false. Do not restore a prefilled phone while true.
     */
    "is_phone_cleared": boolean;
    /**
     * Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared
     * distinguishes an explicit clear. pattern: ^\+[1-9][0-9]{1,14}$.
     */
    "phone": string | null;
    /**
     * When the buyer last changed the saved checkout contact. Omitted on order buyer contact.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "updated_at"?: string;
};
export type CheckoutBuyerContactPreviousAttributes = {
    /**
     * Whether the buyer opted into marketing during checkout. On an order, this is the choice
     * recorded when payment started. An omitted value in an older response means false. anyOf[1]
     * (Value): boolean. Whether the buyer opted into marketing during checkout. On an order, this
     * is the choice recorded when payment started. An omitted value in an older response means
     * false. anyOf[2] (Value): null.
     */
    "accepts_marketing"?: ((boolean) | (null));
    /**
     * Company name saved in checkout or recorded when payment started. Null when no company name
     * was saved. Older stored responses may omit it. anyOf[1] (Value): string. Company name saved
     * in checkout or recorded when payment started. Null when no company name was saved. Older
     * stored responses may omit it. maxLength: 255. anyOf[2] (Value): null.
     */
    "company_name"?: ((string) | (null));
    /**
     * Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared
     * distinguishes an explicit clear. anyOf[1] (Value): string. Email supplied for the buyer,
     * exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit
     * clear. Format: email. maxLength: 255. Example: "buyer@example.com". anyOf[2] (Value): null.
     */
    "email"?: ((string) | (null));
    /**
     * True when the buyer explicitly cleared the email, including before entering one. Saving an
     * email resets it to false. Do not restore a prefilled email while true. anyOf[1] (Value):
     * boolean. True when the buyer explicitly cleared the email, including before entering one.
     * Saving an email resets it to false. Do not restore a prefilled email while true. anyOf[2]
     * (Value): null.
     */
    "is_email_cleared"?: ((boolean) | (null));
    /**
     * True when the buyer explicitly cleared the phone, including before entering one. Saving a
     * phone resets it to false. Do not restore a prefilled phone while true. anyOf[1] (Value):
     * boolean. True when the buyer explicitly cleared the phone, including before entering one.
     * Saving a phone resets it to false. Do not restore a prefilled phone while true. anyOf[2]
     * (Value): null.
     */
    "is_phone_cleared"?: ((boolean) | (null));
    /**
     * Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared
     * distinguishes an explicit clear. anyOf[1] (Value): string. Phone supplied for the buyer, in
     * E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear.
     * pattern: ^\+[1-9][0-9]{1,14}$. anyOf[2] (Value): null.
     */
    "phone"?: ((string) | (null));
    /**
     * When the buyer last changed the saved checkout contact. Omitted on order buyer contact.
     * anyOf[1] (Value): string. When the buyer last changed the saved checkout contact. Omitted on
     * order buyer contact. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
     * null.
     */
    "updated_at"?: ((string) | (null));
};
/**
 * Buyer contact to supply with payment or save during checkout. Send at least one field. Values
 * are stored exactly as sent, so an email with surrounding spaces is rejected. Checkout session
 * updates keep omitted fields and accept null to clear a field. Payment requests do not accept
 * null. minProperties: 1.
 */
export type CheckoutBuyerContactRequest = {
    /**
     * Email for the buyer, such as buyer@example.com. On checkout session updates, null clears the
     * saved email. The local part before @ must be at most 64 octets (UTF-8 bytes). Format: email.
     * minLength: 1. maxLength: 255. Example: "buyer@example.com".
     */
    "email"?: string | null;
    /**
     * Phone for the buyer, in E.164 format, such as +14155551234. On checkout session updates,
     * null clears the saved phone. minLength: 1. pattern: ^\+[1-9][0-9]{1,14}$.
     */
    "phone"?: string | null;
};
/**
 * Buyer contact to supply with payment or save during checkout. Send at least one field. Values
 * are stored exactly as sent, so an email with surrounding spaces is rejected. Checkout session
 * updates keep omitted fields and accept null to clear a field. Payment requests do not accept
 * null. minProperties: 1.
 */
export type CheckoutBuyerContactRequestInput = CheckoutBuyerContactRequest;
/**
 * What checkout asks the buyer for. Address and contact requirements use your checkout settings
 * when omitted. Company name collection and marketing opt-in are off unless configured here.
 */
export type CheckoutBuyerFields = {
    /** Whether checkout offers address suggestions while the buyer enters an address. */
    "address_autocomplete_enabled"?: boolean;
    /**
     * Whether checkout asks for the buyer’s company name. Default: "off". Value enum: "off",
     * "optional", "required".
     */
    "company_name_collection"?: "off" | "optional" | "required" | (string & {});
    /**
     * Whether checkout shows the buyer an optional marketing opt-in. Optional marketing checkbox
     * shown below the buyer’s email. The buyer chooses whether to check it.
     */
    "marketing_opt_in"?: CheckoutMarketingOptIn;
    /** Whether checkout requires the buyer's billing address. */
    "require_billing_address"?: boolean;
    /**
     * Whether checkout requires the buyer's email address. Subscription plan sessions always
     * require email, so only true is allowed with type: subscription_plan.
     */
    "require_email"?: boolean;
    /** Whether checkout requires the buyer's phone number. */
    "require_phone"?: boolean;
};
/**
 * What checkout asks the buyer for. Address and contact requirements use your checkout settings
 * when omitted. Company name collection and marketing opt-in are off unless configured here.
 */
export type CheckoutBuyerFieldsPatchRequest = {
    /** Whether checkout offers address suggestions while the buyer enters an address. */
    "address_autocomplete_enabled"?: boolean;
    /**
     * Whether checkout asks for the buyer’s company name. Default: "off". Value enum: "off",
     * "optional", "required".
     */
    "company_name_collection"?: "off" | "optional" | "required" | (string & {});
    /**
     * Changes to the checkout marketing opt-in checkbox. Send enabled, consent_text, or both.
     * Patch object: fields you send are applied, fields you omit are unchanged. Send enabled,
     * consent_text, or both. minProperties: 1.
     */
    "marketing_opt_in"?: CheckoutMarketingOptInPatchRequest;
    /** Whether checkout requires the buyer's billing address. */
    "require_billing_address"?: boolean;
    /**
     * Whether checkout requires the buyer's email address. Subscription plan sessions always
     * require email, so only true is allowed with type: subscription_plan.
     */
    "require_email"?: boolean;
    /** Whether checkout requires the buyer's phone number. */
    "require_phone"?: boolean;
};
/**
 * What checkout asks the buyer for. Address and contact requirements use your checkout settings
 * when omitted. Company name collection and marketing opt-in are off unless configured here.
 */
export type CheckoutBuyerFieldsPatchRequestInput = {
    /** Whether checkout offers address suggestions while the buyer enters an address. */
    "address_autocomplete_enabled"?: boolean;
    /**
     * Whether checkout asks for the buyer’s company name. Default: "off". Value enum: "off",
     * "optional", "required".
     */
    "company_name_collection"?: "off" | "optional" | "required";
    /**
     * Changes to the checkout marketing opt-in checkbox. Send enabled, consent_text, or both.
     * Patch object: fields you send are applied, fields you omit are unchanged. Send enabled,
     * consent_text, or both. minProperties: 1.
     */
    "marketing_opt_in"?: CheckoutMarketingOptInPatchRequestInput;
    /** Whether checkout requires the buyer's billing address. */
    "require_billing_address"?: boolean;
    /**
     * Whether checkout requires the buyer's email address. Subscription plan sessions always
     * require email, so only true is allowed with type: subscription_plan.
     */
    "require_email"?: boolean;
    /** Whether checkout requires the buyer's phone number. */
    "require_phone"?: boolean;
};
export type CheckoutBuyerFieldsPreviousAttributes = {
    /**
     * Whether checkout offers address suggestions while the buyer enters an address. anyOf[1]
     * (Value): boolean. Whether checkout offers address suggestions while the buyer enters an
     * address. anyOf[2] (Value): null.
     */
    "address_autocomplete_enabled"?: ((boolean) | (null));
    /**
     * Whether checkout asks for the buyer’s company name. Value enum: "off", "optional",
     * "required". anyOf[1] (Value): string. Whether checkout asks for the buyer’s company name.
     * Default: "off". Value enum: "off", "optional", "required". anyOf[2] (Value): null.
     */
    "company_name_collection"?: (("off" | "optional" | "required" | (string & {})) | (null));
    /**
     * Whether checkout shows the buyer an optional marketing opt-in. anyOf[1] (Value): {@link
     * CheckoutMarketingOptInPreviousAttributes}. anyOf[2] (Value): null.
     */
    "marketing_opt_in"?: ((CheckoutMarketingOptInPreviousAttributes) | (null));
    /**
     * Whether checkout requires the buyer's billing address. anyOf[1] (Value): boolean. Whether
     * checkout requires the buyer's billing address. anyOf[2] (Value): null.
     */
    "require_billing_address"?: ((boolean) | (null));
    /**
     * Whether checkout requires the buyer's email address. Subscription plan sessions always
     * require email, so only true is allowed with type: subscription_plan. anyOf[1] (Value):
     * boolean. Whether checkout requires the buyer's email address. Subscription plan sessions
     * always require email, so only true is allowed with type: subscription_plan. anyOf[2]
     * (Value): null.
     */
    "require_email"?: ((boolean) | (null));
    /**
     * Whether checkout requires the buyer's phone number. anyOf[1] (Value): boolean. Whether
     * checkout requires the buyer's phone number. anyOf[2] (Value): null.
     */
    "require_phone"?: ((boolean) | (null));
};
/**
 * What checkout asks the buyer for. Address and contact requirements use your checkout settings
 * when omitted. Company name collection and marketing opt-in are off unless configured here.
 */
export type CheckoutBuyerFieldsRequestInput = {
    /** Whether checkout offers address suggestions while the buyer enters an address. */
    "address_autocomplete_enabled"?: boolean;
    /**
     * Whether checkout asks for the buyer’s company name. Default: "off". Value enum: "off",
     * "optional", "required".
     */
    "company_name_collection"?: "off" | "optional" | "required";
    /**
     * Whether checkout shows the buyer an optional marketing opt-in. Optional marketing checkbox
     * shown below the buyer’s email. The buyer chooses whether to check it.
     */
    "marketing_opt_in"?: CheckoutMarketingOptInInput;
    /** Whether checkout requires the buyer's billing address. */
    "require_billing_address"?: boolean;
    /**
     * Whether checkout requires the buyer's email address. Subscription plan sessions always
     * require email, so only true is allowed with type: subscription_plan.
     */
    "require_email"?: boolean;
    /** Whether checkout requires the buyer's phone number. */
    "require_phone"?: boolean;
};
/** Custom text shown in checkout: an order summary message and a shipping address label. */
export type CheckoutCustomTextConfig = {
    /** Message shown near the order summary in checkout. */
    "order_summary_message"?: string;
    /** Label shown for the shipping address in checkout. */
    "shipping_address_label"?: string;
};
export type CheckoutCustomTextConfigPreviousAttributes = {
    /**
     * Message shown near the order summary in checkout. anyOf[1] (Value): string. Message shown
     * near the order summary in checkout. anyOf[2] (Value): null.
     */
    "order_summary_message"?: ((string) | (null));
    /**
     * Label shown for the shipping address in checkout. anyOf[1] (Value): string. Label shown for
     * the shipping address in checkout. anyOf[2] (Value): null.
     */
    "shipping_address_label"?: ((string) | (null));
};
/**
 * Custom checkout text you supply when creating a checkout session: an order summary message and a
 * shipping address label.
 */
export type CheckoutCustomTextWriteConfigInput = {
    /** Message shown near the order summary in checkout. minLength: 1. */
    "order_summary_message"?: string;
    /** Label shown for the shipping address in checkout. minLength: 1. */
    "shipping_address_label"?: string;
};
/** Details the buyer's checkout can prefill from the customer it acts for. */
export type CheckoutCustomerPrefill = {
    /**
     * The customer's default billing address. Omitted when the customer has none. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     */
    "billing_address"?: Address;
    /** The customer's email. */
    "email": string;
    /**
     * The customer's default shipping address. Omitted when the customer has none. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     */
    "shipping_address"?: Address;
    /**
     * Recipient name of the customer's default shipping address. Present whenever
     * `shipping_address` is.
     */
    "shipping_recipient_name"?: string;
};
/**
 * The delivery options Flint derived for a checkout as a buyer sees them: choice groups, input
 * requirements, and evaluation status.
 */
export type CheckoutDerivedDeliveryResource = {
    /**
     * Buyer-safe reasons a choice group has no available option. Groups with an available option
     * contribute no reasons. [] (Value): string.
     */
    "buyer_reasons": Array<string>;
    /**
     * Groups of order items that each choose their own delivery option. Empty until the checkout
     * has a delivery quote. [] (Value): {@link DeliveryQuoteChoiceGroupResource}. One group of
     * order items in a delivery quote, with the delivery options the buyer can choose, its
     * availability status, and any input still needed.
     */
    "choice_groups": Array<DeliveryQuoteChoiceGroupResource>;
    /**
     * ID of the checkout's current delivery quote. Omitted until the checkout has one. Example:
     * "dqt_01KEZF7C009EB1AVCDJBN4BBVV".
     */
    "delivery_quote_id"?: string;
    /**
     * Current delivery selection ID after reconciliation. `null` when no selection is current.
     * Assert this value with expected_delivery_selection_id on checkout delivery writes. Example:
     * "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     */
    "delivery_selection_id": string | null;
    /**
     * How completely Flint evaluated the candidate delivery methods. Value enum: "complete",
     * "incomplete", "degraded", "requires_explicit_quote".
     */
    "evaluation_status": "complete" | "incomplete" | "degraded" | "requires_explicit_quote" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "expires_at"?: string;
    /**
     * Inputs the checkout's delivery methods need. Once the checkout has a delivery quote, these
     * are the quote's input_requirements. Before that, they come from the methods alone and name
     * no choice group: the fields in each method's quote_input_fields, and each recipient field a
     * method requires. [] (Value): {@link DeliveryInputRequirement}. An input a delivery method
     * needs, such as an address field or time window, with its `field_path`, purpose, and
     * constraint.
     */
    "input_requirements": Array<DeliveryInputRequirement>;
    /**
     * True when a required delivery group has no option and a candidate lacks the requested stock.
     */
    "inventory_unavailable"?: boolean;
    /**
     * Always present with an API key or dashboard credential. [] (Value): {@link
     * DeliveryMerchantDiagnostic}. A merchant-only diagnostic explaining why a delivery method
     * produced no option, with its outcome, recommended action, and eligibility mismatches.
     */
    "merchant_diagnostics"?: Array<DeliveryMerchantDiagnostic>;
};
export type CheckoutDerivedDeliveryResourcePreviousAttributes = {
    /**
     * Buyer-safe reasons a choice group has no available option. Groups with an available option
     * contribute no reasons. anyOf[1] (Value): Array of string. Buyer-safe reasons a choice group
     * has no available option. Groups with an available option contribute no reasons. anyOf[1][]
     * (Value): string. anyOf[2] (Value): null.
     */
    "buyer_reasons"?: ((Array<string>) | (null));
    /**
     * Groups of order items that each choose their own delivery option. Empty until the checkout
     * has a delivery quote. anyOf[1] (Value): Array of {@link
     * DeliveryQuoteChoiceGroupResourcePreviousAttributes}. Groups of order items that each choose
     * their own delivery option. Empty until the checkout has a delivery quote. anyOf[1][]
     * (Value): {@link DeliveryQuoteChoiceGroupResourcePreviousAttributes}. anyOf[2] (Value): null.
     */
    "choice_groups"?: ((Array<DeliveryQuoteChoiceGroupResourcePreviousAttributes>) | (null));
    /**
     * ID of the checkout's current delivery quote. Omitted until the checkout has one. anyOf[1]
     * (Value): string. ID of the checkout's current delivery quote. Omitted until the checkout has
     * one. Example: "dqt_01KEZF7C009EB1AVCDJBN4BBVV". anyOf[2] (Value): null.
     */
    "delivery_quote_id"?: ((string) | (null));
    /**
     * Current delivery selection ID after reconciliation. `null` when no selection is current.
     * Assert this value with expected_delivery_selection_id on checkout delivery writes. anyOf[1]
     * (Value): string. Current delivery selection ID after reconciliation. `null` when no
     * selection is current. Assert this value with expected_delivery_selection_id on checkout
     * delivery writes. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2] (Value): null.
     */
    "delivery_selection_id"?: ((string) | (null));
    /**
     * How completely Flint evaluated the candidate delivery methods. Value enum: "complete",
     * "incomplete", "degraded", "requires_explicit_quote". anyOf[1] (Value): string. How
     * completely Flint evaluated the candidate delivery methods. Value enum: "complete",
     * "incomplete", "degraded", "requires_explicit_quote". anyOf[2] (Value): null.
     */
    "evaluation_status"?: (("complete" | "incomplete" | "degraded" | "requires_explicit_quote" | (string & {})) | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "expires_at"?: ((string) | (null));
    /**
     * Inputs the checkout's delivery methods need. Once the checkout has a delivery quote, these
     * are the quote's input_requirements. Before that, they come from the methods alone and name
     * no choice group: the fields in each method's quote_input_fields, and each recipient field a
     * method requires. anyOf[1] (Value): Array of {@link
     * DeliveryInputRequirementPreviousAttributes}. Inputs the checkout's delivery methods need.
     * Once the checkout has a delivery quote, these are the quote's input_requirements. Before
     * that, they come from the methods alone and name no choice group: the fields in each method's
     * quote_input_fields, and each recipient field a method requires. anyOf[1][] (Value): {@link
     * DeliveryInputRequirementPreviousAttributes}. anyOf[2] (Value): null.
     */
    "input_requirements"?: ((Array<DeliveryInputRequirementPreviousAttributes>) | (null));
    /**
     * True when a required delivery group has no option and a candidate lacks the requested stock.
     * anyOf[1] (Value): boolean. True when a required delivery group has no option and a candidate
     * lacks the requested stock. anyOf[2] (Value): null.
     */
    "inventory_unavailable"?: ((boolean) | (null));
    /**
     * Always present with an API key or dashboard credential. anyOf[1] (Value): Array of {@link
     * DeliveryMerchantDiagnosticPreviousAttributes}. Always present with an API key or dashboard
     * credential. anyOf[1][] (Value): {@link DeliveryMerchantDiagnosticPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "merchant_diagnostics"?: ((Array<DeliveryMerchantDiagnosticPreviousAttributes>) | (null));
};
/** A URL to load in an iframe when applying a gift card returns `GIFT_CARD_CHALLENGE_REQUIRED`. */
export type CheckoutGiftCardChallenge = {
    /**
     * Load this URL in an iframe on page_origin when applying a gift card returns
     * GIFT_CARD_CHALLENGE_REQUIRED. On a hosted session, Flint's checkout loads it for you, so you
     * don't need to do anything. The page posts a single-use proof to your page; send it in
     * Flint-Gift-Card-Challenge. Treat the URL as opaque. It stays the same for the session and
     * stops working when the session ends. Format: uri. Example: "https://example.com/receipt".
     */
    "url": string;
};
export type CheckoutGiftCardChallengePreviousAttributes = {
    /**
     * Load this URL in an iframe on page_origin when applying a gift card returns
     * GIFT_CARD_CHALLENGE_REQUIRED. On a hosted session, Flint's checkout loads it for you, so you
     * don't need to do anything. The page posts a single-use proof to your page; send it in
     * Flint-Gift-Card-Challenge. Treat the URL as opaque. It stays the same for the session and
     * stops working when the session ends. anyOf[1] (Value): string. Load this URL in an iframe on
     * page_origin when applying a gift card returns GIFT_CARD_CHALLENGE_REQUIRED. On a hosted
     * session, Flint's checkout loads it for you, so you don't need to do anything. The page posts
     * a single-use proof to your page; send it in Flint-Gift-Card-Challenge. Treat the URL as
     * opaque. It stays the same for the session and stops working when the session ends. Format:
     * uri. Example: "https://example.com/receipt". anyOf[2] (Value): null.
     */
    "url"?: ((string) | (null));
};
export type CheckoutLegalConfigPreviousAttributes = {
    /**
     * An `https://` URL of the contract the buyer agrees to, linked in checkout. anyOf[1] (Value):
     * string. An `https://` URL of the contract the buyer agrees to, linked in checkout. anyOf[2]
     * (Value): null.
     */
    "contract_url"?: ((string) | (null));
    /**
     * An `https://` URL of your refund policy, linked in checkout. anyOf[1] (Value): string. An
     * `https://` URL of your refund policy, linked in checkout. anyOf[2] (Value): null.
     */
    "refund_policy_url"?: ((string) | (null));
    /**
     * Whether the buyer must accept the terms of service before paying. anyOf[1] (Value): boolean.
     * Whether the buyer must accept the terms of service before paying. anyOf[2] (Value): null.
     */
    "require_terms_of_service"?: ((boolean) | (null));
    /**
     * An `https://` URL of your shipping policy, linked in checkout. anyOf[1] (Value): string. An
     * `https://` URL of your shipping policy, linked in checkout. anyOf[2] (Value): null.
     */
    "shipping_policy_url"?: ((string) | (null));
    /**
     * An `https://` URL of your terms of service, linked in checkout. anyOf[1] (Value): string. An
     * `https://` URL of your terms of service, linked in checkout. anyOf[2] (Value): null.
     */
    "terms_of_service_url"?: ((string) | (null));
};
/**
 * Legal settings you supply when creating a checkout session: whether buyers must accept terms,
 * and links to the terms, refund policy, shipping policy, and contract.
 */
export type CheckoutLegalConfigRequestInput = {
    /** An `https://` URL of the contract the buyer agrees to, linked in checkout. minLength: 1. */
    "contract_url"?: string;
    /** An `https://` URL of your refund policy, linked in checkout. minLength: 1. */
    "refund_policy_url"?: string;
    /** Whether the buyer must accept the terms of service before paying. */
    "require_terms_of_service"?: boolean;
    /** An `https://` URL of your shipping policy, linked in checkout. minLength: 1. */
    "shipping_policy_url"?: string;
    /** An `https://` URL of your terms of service, linked in checkout. minLength: 1. */
    "terms_of_service_url"?: string;
};
/** A listed license key with an optional holder-only key. */
export type CheckoutLicenseKey = {
    /** Maximum active installations. Null when activations are unlimited. Format: int32. */
    "activation_limit": number | null;
    /** Number of currently active installations. Format: int32. */
    "active_activation_count": number;
    /**
     * ID of the component in the order line's bundle_components that this key was issued for. Null
     * when the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id": string | null;
    /** When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The linked customer. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A
     * customer's summary fields, returned in place of a customer ID when the customer is expanded.
     * anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /**
     * The current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string | null;
    /**
     * When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string | null;
    /**
     * The full key, when assigned and requested with the paying checkout credential. Returned only
     * to the checkout credential; never in webhook payloads.
     */
    "key"?: string;
    /** Last four characters of the assigned key. Null when the key is awaiting assignment. */
    "key_last4": string | null;
    /** Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
    "license_key_id": string;
    /**
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     */
    "license_key_pool_id": string | null;
    /**
     * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
     * starting with flint_ are reserved for Flint and are not returned. Writes follow the limits
     * on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
     * them.
     */
    "metadata": MetadataMap;
    /**
     * The linked order. Present only when `expand` includes `order`; `null` when expanded and
     * there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's
     * summary fields, including status, payment and refund status, and pricing and settlement
     * amounts, returned when the order is expanded. anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /**
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string | null;
    /**
     * The owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id": string | null;
    /**
     * The product ID. For a bundle key, this identifies the component's product. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id": string;
    /**
     * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One occurrence
     * of a cause keeping the key disabled.
     */
    "restrictions": Array<LicenseKeyRestriction>;
    /** How the key was supplied. Value enum: "generated", "pool". */
    "source": "generated" | "pool" | (string & {});
    /**
     * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
     * "active", "disabled", "expired".
     */
    "status": "pending" | "active" | "disabled" | "expired" | (string & {});
    /**
     * The owning subscription. Null when the key belongs to an order line. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id": string | null;
    /**
     * The owning subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA".
     */
    "subscription_line_item_id": string | null;
    /**
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate". []
     * (Value): string. Value enum: "disable", "reinstate".
     */
    "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
    /**
     * The key's position on the owning line, starting at 1. For a bundle line, keys are numbered
     * in bundle_components order. Use bundle_component_id to identify the component. Format:
     * int32.
     */
    "unit_ordinal": number;
    /**
     * When the license key version last changed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
    /**
     * The product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/**
 * Optional marketing checkbox shown below the buyer’s email. The buyer chooses whether to check
 * it.
 */
export type CheckoutMarketingOptIn = {
    /**
     * The exact text shown beside the checkbox and recorded with the consent. When omitted for an
     * enabled checkbox, Flint resolves default text using the merchant’s public name when the
     * session starts. minLength: 1. maxLength: 500.
     */
    "consent_text"?: string;
    /** Show the checkbox, initially unchecked. Default: false. */
    "enabled"?: boolean;
};
/**
 * Optional marketing checkbox shown below the buyer’s email. The buyer chooses whether to check
 * it.
 */
export type CheckoutMarketingOptInInput = CheckoutMarketingOptIn;
/**
 * Patch object: fields you send are applied, fields you omit are unchanged. Send enabled,
 * consent_text, or both. minProperties: 1.
 */
export type CheckoutMarketingOptInPatchRequest = {
    /**
     * The exact wording shown beside the checkbox and recorded with the consent. Send null to use
     * Flint’s default wording with your business name in new sessions. minLength: 1. maxLength:
     * 500.
     */
    "consent_text"?: string | null;
    /** Show the checkbox, initially unchecked. Default: false. */
    "enabled"?: boolean;
};
/**
 * Patch object: fields you send are applied, fields you omit are unchanged. Send enabled,
 * consent_text, or both. minProperties: 1.
 */
export type CheckoutMarketingOptInPatchRequestInput = CheckoutMarketingOptInPatchRequest;
export type CheckoutMarketingOptInPreviousAttributes = {
    /**
     * The exact text shown beside the checkbox and recorded with the consent. When omitted for an
     * enabled checkbox, Flint resolves default text using the merchant’s public name when the
     * session starts. anyOf[1] (Value): string. The exact text shown beside the checkbox and
     * recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text
     * using the merchant’s public name when the session starts. minLength: 1. maxLength: 500.
     * anyOf[2] (Value): null.
     */
    "consent_text"?: ((string) | (null));
    /**
     * Show the checkbox, initially unchecked. anyOf[1] (Value): boolean. Show the checkbox,
     * initially unchecked. Default: false. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
};
/** The merchant's support contact. Each field is omitted when the merchant has not set it. */
export type CheckoutMerchantSupport = {
    /** Support email address. Format: email. Example: "buyer@example.com". */
    "email"?: string;
    /** Support phone number. */
    "phone"?: string;
    /**
     * Support page, as an absolute http or https URL. Format: uri. Example:
     * "https://example.com/receipt".
     */
    "url"?: string;
};
/** Invoice terms for an eligible on-account order. */
export type CheckoutOnAccountTerms = {
    /**
     * The date an invoice issued now would be due, in the merchant's invoice timezone. Format:
     * date. Example: "2026-08-02".
     */
    "due_date": string;
    /** The invoice number. Null when the order has yet to be placed. */
    "invoice_number": string | null;
    /**
     * The URL where the buyer can view the invoice. Null when the order has yet to be placed.
     * Format: uri. Example: "https://example.com/receipt".
     */
    "invoice_public_url": string | null;
    /** Name of the invoice payment term that applies to this order. */
    "payment_term_name": string;
    /** Email address where the invoice will go. */
    "recipient_email": string;
};
/** Payment settings for a checkout: the enabled payment options and a note shown with payment. */
export type CheckoutPaymentConfig = {
    /**
     * Payment options to show at checkout. For direct checkout session creation, every option must
     * be enabled in effective checkout settings. Omit this field to use the settings list. []
     * enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string. Value
     * enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     */
    "enabled_payment_options"?: Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | (string & {})>;
    /**
     * Whether checkout offers approved customers the option to place an order on account without
     * paying. Omit to leave the option off.
     */
    "on_account_enabled"?: boolean;
    /**
     * Whether a buyer who places the order on account must give a PO number. Applies when
     * on_account_enabled is true. Omit to make the PO number optional. Value enum: "optional",
     * "required".
     */
    "on_account_po_number_collection"?: "optional" | "required" | (string & {});
    /** A note shown to the buyer with the payment options. */
    "payment_note"?: string;
};
export type CheckoutPaymentConfigPreviousAttributes = {
    /**
     * Payment options to show at checkout. For direct checkout session creation, every option must
     * be enabled in effective checkout settings. Omit this field to use the settings list. []
     * enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". anyOf[1] (Value): Array of
     * string. Payment options to show at checkout. For direct checkout session creation, every
     * option must be enabled in effective checkout settings. Omit this field to use the settings
     * list. [] enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". anyOf[1][] (Value):
     * string. Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". anyOf[2]
     * (Value): null.
     */
    "enabled_payment_options"?: ((Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | (string & {})>) | (null));
    /**
     * Whether checkout offers approved customers the option to place an order on account without
     * paying. Omit to leave the option off. anyOf[1] (Value): boolean. Whether checkout offers
     * approved customers the option to place an order on account without paying. Omit to leave the
     * option off. anyOf[2] (Value): null.
     */
    "on_account_enabled"?: ((boolean) | (null));
    /**
     * Whether a buyer who places the order on account must give a PO number. Applies when
     * on_account_enabled is true. Omit to make the PO number optional. Value enum: "optional",
     * "required". anyOf[1] (Value): string. Whether a buyer who places the order on account must
     * give a PO number. Applies when on_account_enabled is true. Omit to make the PO number
     * optional. Value enum: "optional", "required". anyOf[2] (Value): null.
     */
    "on_account_po_number_collection"?: (("optional" | "required" | (string & {})) | (null));
    /**
     * A note shown to the buyer with the payment options. anyOf[1] (Value): string. A note shown
     * to the buyer with the payment options. anyOf[2] (Value): null.
     */
    "payment_note"?: ((string) | (null));
};
/**
 * Payment settings you supply when creating a checkout session: the enabled payment options and a
 * note shown with payment.
 */
export type CheckoutPaymentConfigRequestInput = {
    /**
     * Payment options to show at checkout. For direct checkout session creation, every option must
     * be enabled in effective checkout settings. Omit this field to use the settings list. []
     * enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string. Value
     * enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     */
    "enabled_payment_options"?: Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit">;
    /**
     * Whether checkout offers approved customers the option to place an order on account without
     * paying. Omit to leave the option off.
     */
    "on_account_enabled"?: boolean;
    /**
     * Whether a buyer who places the order on account must give a PO number. Applies when
     * on_account_enabled is true. Omit to make the PO number optional. Value enum: "optional",
     * "required".
     */
    "on_account_po_number_collection"?: "optional" | "required";
    /** A note shown to the buyer with the payment options. minLength: 1. */
    "payment_note"?: string;
};
/**
 * A card the buyer saved with this checkout's payment that waits for a code. It works for nothing
 * until the buyer confirms it with a code: request one with POST
 * /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose
 * confirm_saved_payment_method.
 */
export type CheckoutPaymentMethodSave = {
    /**
     * True from the moment status is pending when an emailed code is what finishes the save: the
     * buyer gave no number, or the number alone can't save the card. An emailed code alone saves
     * the card by email. If the buyer already confirmed the number by text, the emailed code saves
     * the card with that number.
     */
    "email_confirmation_required": boolean;
    /**
     * When a pending save stops waiting: 24 hours after the payment succeeded or was approved.
     * `null` when the save is no longer pending. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at"?: string | null;
    /**
     * Last two digits of the number the buyer gave, which a code is texted to. Set while status is
     * pending and the buyer gave a number.
     */
    "phone_last_digits"?: string;
    /**
     * How the buyer confirmed the card: with a code texted to their phone or emailed to them.
     * Value enum: "sms", "email".
     */
    "saved_with"?: "sms" | "email" | (string & {});
    /**
     * Whether the card is saved. Until `saved`, the card can't be used. Value enum: "pending",
     * "saved", "expired".
     */
    "status": "pending" | "saved" | "expired" | (string & {});
};
/**
 * Contact details and addresses to fill in for the buyer, who can change them. For a customer with
 * saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay
 * or subscription_plan and automatic tax on, a prefilled address sets the order's tax location.
 * Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the
 * checkout credential reads from the customer record.
 */
export type CheckoutPrefill = {
    /**
     * The billing address to fill in. A postal address. Every address has country. Addresses Flint
     * checked as complete (customer and saved addresses, merchant, location, invoice, order
     * delivery destination, tax identity, fulfillment recipient and pickup addresses) always have
     * line1 and city, and US ones always have state and postal_code. Delivery quote destinations,
     * buyer locations and postal-code tax locations hold only what was provided, such as
     * postal_code and country.
     */
    "billing_address"?: Address;
    /** The buyer's email address to fill in. */
    "email"?: string;
    /** The buyer's phone number to fill in. */
    "phone"?: string;
    /**
     * The shipping address to fill in. A postal address. Every address has country. Addresses
     * Flint checked as complete (customer and saved addresses, merchant, location, invoice, order
     * delivery destination, tax identity, fulfillment recipient and pickup addresses) always have
     * line1 and city, and US ones always have state and postal_code. Delivery quote destinations,
     * buyer locations and postal-code tax locations hold only what was provided, such as
     * postal_code and country.
     */
    "shipping_address"?: Address;
    /**
     * The name of the person receiving the delivery, to fill in with the shipping address.
     * minLength: 1. maxLength: 200.
     */
    "shipping_recipient_name"?: string;
};
export type CheckoutPrefillPreviousAttributes = {
    /**
     * The billing address to fill in. anyOf[1] (Value): {@link AddressPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "billing_address"?: ((AddressPreviousAttributes) | (null));
    /**
     * The buyer's email address to fill in. anyOf[1] (Value): string. The buyer's email address to
     * fill in. anyOf[2] (Value): null.
     */
    "email"?: ((string) | (null));
    /**
     * The buyer's phone number to fill in. anyOf[1] (Value): string. The buyer's phone number to
     * fill in. anyOf[2] (Value): null.
     */
    "phone"?: ((string) | (null));
    /**
     * The shipping address to fill in. anyOf[1] (Value): {@link AddressPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "shipping_address"?: ((AddressPreviousAttributes) | (null));
    /**
     * The name of the person receiving the delivery, to fill in with the shipping address.
     * anyOf[1] (Value): string. The name of the person receiving the delivery, to fill in with the
     * shipping address. minLength: 1. maxLength: 200. anyOf[2] (Value): null.
     */
    "shipping_recipient_name"?: ((string) | (null));
};
/**
 * Contact details and addresses to fill in for the buyer, who can change them. For a customer with
 * saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay
 * or subscription_plan and automatic tax on, a prefilled address sets the order's tax location.
 * Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the
 * checkout credential reads from the customer record.
 */
export type CheckoutPrefillRequest = {
    /**
     * The billing address to fill in. A complete postal address. State and postal_code are
     * required for US addresses and optional for other countries. Send null or omit line2, state,
     * and postal_code when the address has none.
     */
    "billing_address"?: AddressRequest;
    /** The buyer's email address to fill in. minLength: 1. */
    "email"?: string;
    /** The buyer's phone number to fill in. minLength: 1. */
    "phone"?: string;
    /**
     * The shipping address to fill in. A complete postal address. State and postal_code are
     * required for US addresses and optional for other countries. Send null or omit line2, state,
     * and postal_code when the address has none.
     */
    "shipping_address"?: AddressRequest;
    /**
     * The name of the person receiving the delivery, to fill in with the shipping address.
     * minLength: 1. maxLength: 200.
     */
    "shipping_recipient_name"?: string;
};
/**
 * Contact details and addresses to fill in for the buyer, who can change them. For a customer with
 * saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay
 * or subscription_plan and automatic tax on, a prefilled address sets the order's tax location.
 * Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the
 * checkout credential reads from the customer record.
 */
export type CheckoutPrefillRequestInput = {
    /**
     * The billing address to fill in. A complete postal address. State and postal_code are
     * required for US addresses and optional for other countries. Send null or omit line2, state,
     * and postal_code when the address has none.
     */
    "billing_address"?: AddressRequestInput;
    /** The buyer's email address to fill in. minLength: 1. */
    "email"?: string;
    /** The buyer's phone number to fill in. minLength: 1. */
    "phone"?: string;
    /**
     * The shipping address to fill in. A complete postal address. State and postal_code are
     * required for US addresses and optional for other countries. Send null or omit line2, state,
     * and postal_code when the address has none.
     */
    "shipping_address"?: AddressRequestInput;
    /**
     * The name of the person receiving the delivery, to fill in with the shipping address.
     * minLength: 1. maxLength: 200.
     */
    "shipping_recipient_name"?: string;
};
/**
 * A problem with a checkout session, such as a stale delivery selection, with its `code`, whether
 * it blocks completion, and remediation.
 */
export type CheckoutProblemResource = {
    /** Whether the checkout cannot complete until the problem is resolved. */
    "blocks_completion": boolean;
    /**
     * Which condition affects the checkout. Value enum: "delivery_selection_stale",
     * "delivery_selection_invalid", "delivery_unreadable", "payment_in_progress",
     * "processor_payments_paused", "payment_account_disconnected".
     */
    "code": "delivery_selection_stale"
        | "delivery_selection_invalid"
        | "delivery_unreadable"
        | "payment_in_progress"
        | "processor_payments_paused"
        | "payment_account_disconnected"
        | (string & {});
    /**
     * What the caller can do about the problem, and whether retrying the same request can help.
     * Recovery guidance for an error: whether and how to `retry`, plus next steps and suggested
     * actions.
     */
    "remediation"?: ErrorRemediation;
    /** How serious the problem is. Value enum: "error". */
    "severity": "error" | (string & {});
};
export type CheckoutProblemResourcePreviousAttributes = {
    /**
     * Whether the checkout cannot complete until the problem is resolved. anyOf[1] (Value):
     * boolean. Whether the checkout cannot complete until the problem is resolved. anyOf[2]
     * (Value): null.
     */
    "blocks_completion"?: ((boolean) | (null));
    /**
     * Which condition affects the checkout. Value enum: "delivery_selection_stale",
     * "delivery_selection_invalid", "delivery_unreadable", "payment_in_progress",
     * "processor_payments_paused", "payment_account_disconnected". anyOf[1] (Value): string. Which
     * condition affects the checkout. Value enum: "delivery_selection_stale",
     * "delivery_selection_invalid", "delivery_unreadable", "payment_in_progress",
     * "processor_payments_paused", "payment_account_disconnected". anyOf[2] (Value): null.
     */
    "code"?: (("delivery_selection_stale"
        | "delivery_selection_invalid"
        | "delivery_unreadable"
        | "payment_in_progress"
        | "processor_payments_paused"
        | "payment_account_disconnected"
        | (string & {}))
        | (null));
    /**
     * What the caller can do about the problem, and whether retrying the same request can help.
     * anyOf[1] (Value): {@link ErrorRemediationPreviousAttributes}. anyOf[2] (Value): null.
     */
    "remediation"?: ((ErrorRemediationPreviousAttributes) | (null));
    /**
     * How serious the problem is. Value enum: "error". anyOf[1] (Value): string. How serious the
     * problem is. Value enum: "error". anyOf[2] (Value): null.
     */
    "severity"?: (("error" | (string & {})) | (null));
};
/**
 * Promotion settings for a checkout: whether automatic promotions apply and whether the buyer can
 * apply promotion codes.
 */
export type CheckoutPromotionConfig = {
    /**
     * Whether automatic promotions apply to this checkout. Send false to stop them here. True
     * can't turn them back on when your promotion settings have them off.
     */
    "automatic_enabled"?: boolean;
    /**
     * Object-level override for whether this checkout's buyer can apply promotion codes, hosted or
     * headless. Omit to inherit the payment link and checkout.promotion_codes_enabled. When all
     * are unset, hosted checkout offers code entry only while an active code promotion exists in
     * this environment; read can_apply_promotion_code on the session. True allows codes when the
     * merchant's promotion settings allow them; false blocks them for this checkout. `null` when
     * this checkout inherits checkout.promotion_codes_enabled.
     */
    "codes_enabled"?: boolean | null;
};
export type CheckoutPromotionConfigPreviousAttributes = {
    /**
     * Whether automatic promotions apply to this checkout. Send false to stop them here. True
     * can't turn them back on when your promotion settings have them off. anyOf[1] (Value):
     * boolean. Whether automatic promotions apply to this checkout. Send false to stop them here.
     * True can't turn them back on when your promotion settings have them off. anyOf[2] (Value):
     * null.
     */
    "automatic_enabled"?: ((boolean) | (null));
    /**
     * Object-level override for whether this checkout's buyer can apply promotion codes, hosted or
     * headless. Omit to inherit the payment link and checkout.promotion_codes_enabled. When all
     * are unset, hosted checkout offers code entry only while an active code promotion exists in
     * this environment; read can_apply_promotion_code on the session. True allows codes when the
     * merchant's promotion settings allow them; false blocks them for this checkout. `null` when
     * this checkout inherits checkout.promotion_codes_enabled. anyOf[1] (Value): boolean.
     * Object-level override for whether this checkout's buyer can apply promotion codes, hosted or
     * headless. Omit to inherit the payment link and checkout.promotion_codes_enabled. When all
     * are unset, hosted checkout offers code entry only while an active code promotion exists in
     * this environment; read can_apply_promotion_code on the session. True allows codes when the
     * merchant's promotion settings allow them; false blocks them for this checkout. `null` when
     * this checkout inherits checkout.promotion_codes_enabled. anyOf[2] (Value): null.
     */
    "codes_enabled"?: ((boolean) | (null));
};
/**
 * Promotion settings for a checkout: whether automatic promotions apply and whether the buyer can
 * apply promotion codes.
 */
export type CheckoutPromotionConfigRequestInput = CheckoutPromotionConfig;
/**
 * A single custom item to charge on a checkout session, supplied as `quick_pay_item`: a name, an
 * amount, and optional tax settings.
 */
export type CheckoutQuickPayItemRequest = {
    /**
     * Positive price for the quick-pay item. amount (Required): integer string. Positive amount in
     * the currency's minor unit, such as cents for USD. Use an integer string (decimal digits),
     * not a floating-point number. Format: int64. minimum: 1. currency (Required): string.
     * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3.
     * maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "amount_money": {
        /**
         * Positive amount in the currency's minor unit, such as cents for USD. Use an integer
         * string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}`;
        /**
         * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength:
         * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
         */
        "currency": string;
    };
    /**
     * Name shown for the item. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     */
    "name": string;
    /**
     * Classification of the item for ACH debit. Physical and digital items are goods. A service
     * classifies the payment as services. A fee alone cannot use ACH. Omit to leave the item
     * unclassified. Value enum: "physical", "service", "fee", "digital".
     */
    "product_type"?: "physical" | "service" | "fee" | "digital" | (string & {});
    /** Tax settings for the item. A line item's tax category and whether it is taxable. */
    "tax"?: OrderLineItemTax;
};
/**
 * A single custom item to charge on a checkout session, supplied as `quick_pay_item`: a name, an
 * amount, and optional tax settings.
 */
export type CheckoutQuickPayItemRequestInput = {
    /**
     * Positive price for the quick-pay item. amount (Required): integer string. Positive amount in
     * the currency's minor unit, such as cents for USD. Use an integer string (decimal digits),
     * not a floating-point number. Format: int64. minimum: 1. currency (Required): string.
     * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3.
     * maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "amount_money": {
        /**
         * Positive amount in the currency's minor unit, such as cents for USD. Use an integer
         * string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}` | bigint;
        /**
         * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength:
         * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
         */
        "currency": string;
    };
    /**
     * Name shown for the item. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     */
    "name": string;
    /**
     * Classification of the item for ACH debit. Physical and digital items are goods. A service
     * classifies the payment as services. A fee alone cannot use ACH. Omit to leave the item
     * unclassified. Value enum: "physical", "service", "fee", "digital".
     */
    "product_type"?: "physical" | "service" | "fee" | "digital";
    /** Tax settings for the item. A line item's tax category and whether it is taxable. */
    "tax"?: OrderLineItemTaxRequestInput;
};
/** Checkout reminder email settings. On update, an omitted field keeps its value. */
export type CheckoutRecoveryEmailSettings = {
    /**
     * Seconds to wait after the buyer last changed their email or phone before sending the
     * reminder. Must be a multiple of 60. Defaults to 3600. Format: int32. minimum: 900. maximum:
     * 86400. multipleOf: 60. Default: 3600.
     */
    "delay_seconds"?: number;
    /**
     * Whether Flint sends checkout reminders. Turning them on requires a business address on the
     * merchant, which the reminder prints; without one the update returns ACTION_NOT_ALLOWED with
     * reason configuration_required and the merchant reference.
     */
    "enabled"?: boolean;
};
/** Checkout reminder email settings. On update, an omitted field keeps its value. */
export type CheckoutRecoveryEmailSettingsRequestInput = CheckoutRecoveryEmailSettings;
/**
 * Where hosted checkout sends the buyer. Not allowed when surface is headless; use
 * payment_return_url.
 */
export type CheckoutRedirects = {
    /**
     * Where the buyer goes when they leave checkout without paying. The session stays open until
     * it expires. Absolute HTTPS URL; test mode also accepts HTTP loopback URLs. Up to 2,048
     * characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt".
     */
    "cancel_url"?: string;
    /**
     * Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees
     * Flint's expired-checkout page. Absolute HTTPS URL; test mode also accepts HTTP loopback
     * URLs. Up to 2,048 characters. Format: uri. maxLength: 2048. Example:
     * "https://example.com/receipt".
     */
    "expired_url"?: string;
    /**
     * Where the buyer goes after paying. Flint adds checkout_session_id and order_id query
     * parameters, replacing any with those names. The redirect doesn't prove payment: confirm with
     * the order.paid webhook or by reading the session. Absolute HTTPS URL; test mode also accepts
     * HTTP loopback URLs. Up to 2,048 characters. Format: uri. maxLength: 2048. Example:
     * "https://example.com/receipt".
     */
    "success_url"?: string;
};
export type CheckoutRedirectsPreviousAttributes = {
    /**
     * Where the buyer goes when they leave checkout without paying. The session stays open until
     * it expires. Absolute HTTPS URL; test mode also accepts HTTP loopback URLs. Up to 2,048
     * characters. anyOf[1] (Value): string. Where the buyer goes when they leave checkout without
     * paying. The session stays open until it expires. Absolute HTTPS URL; test mode also accepts
     * HTTP loopback URLs. Up to 2,048 characters. Format: uri. maxLength: 2048. Example:
     * "https://example.com/receipt". anyOf[2] (Value): null.
     */
    "cancel_url"?: ((string) | (null));
    /**
     * Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees
     * Flint's expired-checkout page. Absolute HTTPS URL; test mode also accepts HTTP loopback
     * URLs. Up to 2,048 characters. anyOf[1] (Value): string. Where Flint sends a buyer who opens
     * the session after it expires. Without it, the buyer sees Flint's expired-checkout page.
     * Absolute HTTPS URL; test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
     * Format: uri. maxLength: 2048. Example: "https://example.com/receipt". anyOf[2] (Value):
     * null.
     */
    "expired_url"?: ((string) | (null));
    /**
     * Where the buyer goes after paying. Flint adds checkout_session_id and order_id query
     * parameters, replacing any with those names. The redirect doesn't prove payment: confirm with
     * the order.paid webhook or by reading the session. Absolute HTTPS URL; test mode also accepts
     * HTTP loopback URLs. Up to 2,048 characters. anyOf[1] (Value): string. Where the buyer goes
     * after paying. Flint adds checkout_session_id and order_id query parameters, replacing any
     * with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or
     * by reading the session. Absolute HTTPS URL; test mode also accepts HTTP loopback URLs. Up to
     * 2,048 characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt".
     * anyOf[2] (Value): null.
     */
    "success_url"?: ((string) | (null));
};
/**
 * Where hosted checkout sends the buyer. Not allowed when surface is headless; use
 * payment_return_url.
 */
export type CheckoutRedirectsRequestInput = {
    /**
     * Where the buyer goes when they leave checkout without paying. The session stays open until
     * it expires. Absolute HTTPS URL; test mode also accepts HTTP loopback URLs. Up to 2,048
     * characters. Format: uri. minLength: 1. maxLength: 2048. Example:
     * "https://example.com/receipt".
     */
    "cancel_url"?: string;
    /**
     * Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees
     * Flint's expired-checkout page. Absolute HTTPS URL; test mode also accepts HTTP loopback
     * URLs. Up to 2,048 characters. Format: uri. minLength: 1. maxLength: 2048. Example:
     * "https://example.com/receipt".
     */
    "expired_url"?: string;
    /**
     * Where the buyer goes after paying. Flint adds checkout_session_id and order_id query
     * parameters, replacing any with those names. The redirect doesn't prove payment: confirm with
     * the order.paid webhook or by reading the session. Absolute HTTPS URL; test mode also accepts
     * HTTP loopback URLs. Up to 2,048 characters. Format: uri. minLength: 1. maxLength: 2048.
     * Example: "https://example.com/receipt".
     */
    "success_url"?: string;
};
/**
 * Saved payment details settings for hosted checkout. On update, an omitted field keeps its value.
 */
export type CheckoutSavedPaymentDetailsSettings = {
    /**
     * Whether hosted checkout shows buyers an unchecked option to save the card they type. A card
     * is saved only when the buyer checks it and the payment succeeds, with usage on_session:
     * Flint charges it only in checkouts the buyer completes, never for subscriptions, automatic
     * invoices, or other charges without the buyer. Checkout never shows the option when customer
     * accounts are merchant hosted, or for invoice, subscription, and return checkouts.
     */
    "enabled"?: boolean;
};
/**
 * Saved payment details settings for hosted checkout. On update, an omitted field keeps its value.
 */
export type CheckoutSavedPaymentDetailsSettingsRequestInput = CheckoutSavedPaymentDetailsSettings;
