import type {
    ExpandedCustomerSummary,
    ExpandedCustomerSummaryPreviousAttributes,
    ExpandedOrderSummary,
    ExpandedOrderSummaryPreviousAttributes,
    DisputesAcceptParams
} from './types-27.js';
import type { MetadataMap, MerchantWebhookEnvelope } from './types-45.js';
import type { PartnerWebhookEnvelope } from './types-52.js';
import type { InventoryRoutingSource, InventoryRoutingSourcePreviousAttributes } from './types-35.js';
import type { CheckoutLicenseKey } from './types-6.js';
import type { ResponseMeta, ReturnActor } from './types-65.js';
import type { InputValue } from '../runtime.js';
import type { CreateLicenseKeyPoolKeysRequestInput, CreateLicenseKeyPoolRequestInput } from './types-11.js';
import type { RemoveLicenseKeyPoolKeysRequestInput, ResendLicenseKeyRequestInput } from './types-64.js';
import type { UpdateLicenseKeyPoolRequestInput, UpdateLicenseKeyRequestInput } from './types-79.js';
import type { LicenseKey, LicenseKeyActivation } from './types-40.js';
import type { DisableLicenseKeyRequestInput } from './types-26.js';
import type { LookupLicenseKeyRequestInput } from './types-42.js';
import type { RevealLicenseKeyRequestInput } from './types-69.js';
import type { ValidateLicenseKeyRequestInput } from './types-81.js';
/**
 * The `license_key.disabled` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LicenseKeyDisabledInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.activation_limit (Optional): integer or null.
     * Maximum active installations. Null when activations are unlimited.
     * previous_attributes.activation_limit.anyOf[1] (Value): integer. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * previous_attributes.activation_limit.anyOf[2] (Value): null.
     * previous_attributes.active_activation_count (Optional): integer or null. Number of currently
     * active installations. previous_attributes.active_activation_count.anyOf[1] (Value): integer.
     * Number of currently active installations. Format: int32.
     * previous_attributes.active_activation_count.anyOf[2] (Value): null.
     * previous_attributes.bundle_component_id (Optional): string or null. ID of the component in
     * the order line's bundle_components that this key was issued for. Null when the key belongs
     * to a non-bundle order line or a subscription line.
     * previous_attributes.bundle_component_id.anyOf[1] (Value): string. ID of the component in the
     * order line's bundle_components that this key was issued for. Null when the key belongs to a
     * non-bundle order line or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * previous_attributes.bundle_component_id.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the license key was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the license key was issued.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The current customer of
     * the owning order or subscription. Null when the order has no linked customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The current customer of the owning
     * order or subscription. Null when the order has no linked customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.expires_at (Optional): string or null. When the key expires. Null when
     * no expiry is set. previous_attributes.expires_at.anyOf[1] (Value): string. When the key
     * expires. Null when no expiry is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.key_last4
     * (Optional): string or null. Last four characters of the assigned key. Null when the key is
     * awaiting assignment. previous_attributes.key_last4.anyOf[1] (Value): string. Last four
     * characters of the assigned key. Null when the key is awaiting assignment.
     * previous_attributes.key_last4.anyOf[2] (Value): null. previous_attributes.license_key_id
     * (Optional): string or null. Unique license key ID with the lk_ prefix.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. Unique license key ID with the
     * lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * previous_attributes.license_key_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The source pool ID. Null
     * when the key is generated. previous_attributes.license_key_pool_id.anyOf[1] (Value): string.
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". previous_attributes.license_key_pool_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. previous_attributes.order_id.anyOf[1] (Value): string.
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_line_item_id
     * (Optional): string or null. The owning order line. Null when the key belongs to a
     * subscription line. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The
     * owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". previous_attributes.order_line_item_id.anyOf[2] (Value):
     * null. previous_attributes.product_id (Optional): string or null. The product ID. For a
     * bundle key, this identifies the component's product. previous_attributes.product_id.anyOf[1]
     * (Value): string. The product ID. For a bundle key, this identifies the component's product.
     * Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2] (Value):
     * null. previous_attributes.restrictions (Optional): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes} or null. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1] (Value): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1][] (Value): {@link
     * LicenseKeyRestrictionPreviousAttributes}. previous_attributes.restrictions.anyOf[2] (Value):
     * null. previous_attributes.source (Optional): string or null. How the key was supplied. Value
     * enum: "generated", "pool". previous_attributes.source.anyOf[1] (Value): string. How the key
     * was supplied. Value enum: "generated", "pool". previous_attributes.source.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the key is usable. Expiry takes
     * effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The owning subscription. Null when the key belongs to an order
     * line. previous_attributes.subscription_id.anyOf[1] (Value): string. The owning subscription.
     * Null when the key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_line_item_id (Optional): string or null. The owning
     * subscription line. Null when the key belongs to an order line.
     * previous_attributes.subscription_line_item_id.anyOf[1] (Value): string. The owning
     * subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA". previous_attributes.subscription_line_item_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "disable",
     * "reinstate". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.unit_ordinal (Optional): integer or null. The key's position on the
     * owning line, starting at 1. For a bundle line, keys are numbered in bundle_components order.
     * Use bundle_component_id to identify the component. previous_attributes.unit_ordinal.anyOf[1]
     * (Value): integer. The key's position on the owning line, starting at 1. For a bundle line,
     * keys are numbered in bundle_components order. Use bundle_component_id to identify the
     * component. Format: int32. previous_attributes.unit_ordinal.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the license key version last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the license key
     * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.variant_id
     * (Optional): string or null. The product variant ID. For a bundle key, this identifies the
     * component's variant. previous_attributes.variant_id.anyOf[1] (Value): string. The product
     * variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes.variant_id.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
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
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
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
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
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
         * state, including synthetic test events. activation_limit (Optional): integer or null.
         * Maximum active installations. Null when activations are unlimited.
         * activation_limit.anyOf[1] (Value): integer. Maximum active installations. Null when
         * activations are unlimited. Format: int32. activation_limit.anyOf[2] (Value): null.
         * active_activation_count (Optional): integer or null. Number of currently active
         * installations. active_activation_count.anyOf[1] (Value): integer. Number of currently
         * active installations. Format: int32. active_activation_count.anyOf[2] (Value): null.
         * bundle_component_id (Optional): string or null. ID of the component in the order line's
         * bundle_components that this key was issued for. Null when the key belongs to a
         * non-bundle order line or a subscription line. bundle_component_id.anyOf[1] (Value):
         * string. ID of the component in the order line's bundle_components that this key was
         * issued for. Null when the key belongs to a non-bundle order line or a subscription line.
         * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". bundle_component_id.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the license key was issued.
         * created_at.anyOf[1] (Value): string. When the license key was issued. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer (Optional):
         * {@link ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. customer_id.anyOf[1] (Value): string. The current customer of the owning order
         * or subscription. Null when the order has no linked customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. When the key expires. Null when no expiry is set.
         * expires_at.anyOf[1] (Value): string. When the key expires. Null when no expiry is set.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * key_last4 (Optional): string or null. Last four characters of the assigned key. Null
         * when the key is awaiting assignment. key_last4.anyOf[1] (Value): string. Last four
         * characters of the assigned key. Null when the key is awaiting assignment.
         * key_last4.anyOf[2] (Value): null. license_key_id (Optional): string or null. Unique
         * license key ID with the lk_ prefix. license_key_id.anyOf[1] (Value): string. Unique
         * license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
         * license_key_id.anyOf[2] (Value): null. license_key_pool_id (Optional): string or null.
         * The source pool ID. Null when the key is generated. license_key_pool_id.anyOf[1]
         * (Value): string. The source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". license_key_pool_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
         * order.anyOf[2] (Value): null. order_id (Optional): string or null. The owning order or
         * the order that started the subscription. Null when a subscription has no starting order.
         * order_id.anyOf[1] (Value): string. The owning order or the order that started the
         * subscription. Null when a subscription has no starting order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The owning order line. Null when the key belongs to a
         * subscription line. order_line_item_id.anyOf[1] (Value): string. The owning order line.
         * Null when the key belongs to a subscription line. Example:
         * "li_01KEZF7C008YPRCK7VDKTGWR31". order_line_item_id.anyOf[2] (Value): null. product_id
         * (Optional): string or null. The product ID. For a bundle key, this identifies the
         * component's product. product_id.anyOf[1] (Value): string. The product ID. For a bundle
         * key, this identifies the component's product. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. restrictions
         * (Optional): Array of {@link LicenseKeyRestrictionPreviousAttributes} or null.
         * Restrictions currently in force. restrictions.anyOf[1] (Value): Array of {@link
         * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
         * restrictions.anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}.
         * restrictions.anyOf[2] (Value): null. source (Optional): string or null. How the key was
         * supplied. Value enum: "generated", "pool". source.anyOf[1] (Value): string. How the key
         * was supplied. Value enum: "generated", "pool". source.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the key is usable. Expiry takes effect at
         * expires_at. Value enum: "pending", "active", "disabled", "expired". status.anyOf[1]
         * (Value): string. Whether the key is usable. Expiry takes effect at expires_at. Value
         * enum: "pending", "active", "disabled", "expired". status.anyOf[2] (Value): null.
         * subscription_id (Optional): string or null. The owning subscription. Null when the key
         * belongs to an order line. subscription_id.anyOf[1] (Value): string. The owning
         * subscription. Null when the key belongs to an order line. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_line_item_id (Optional): string or null. The owning subscription line. Null
         * when the key belongs to an order line. subscription_line_item_id.anyOf[1] (Value):
         * string. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". subscription_line_item_id.anyOf[2] (Value):
         * null. supported_actions (Optional): Array of string or null. Lifecycle actions currently
         * available for this key. [] enum: "disable", "reinstate". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions currently available for this key. [] enum:
         * "disable", "reinstate". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "disable", "reinstate". supported_actions.anyOf[2] (Value): null. unit_ordinal
         * (Optional): integer or null. The key's position on the owning line, starting at 1. For a
         * bundle line, keys are numbered in bundle_components order. Use bundle_component_id to
         * identify the component. unit_ordinal.anyOf[1] (Value): integer. The key's position on
         * the owning line, starting at 1. For a bundle line, keys are numbered in
         * bundle_components order. Use bundle_component_id to identify the component. Format:
         * int32. unit_ordinal.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the license key version last changed. updated_at.anyOf[1] (Value): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. variant_id (Optional): string or null. The product
         * variant ID. For a bundle key, this identifies the component's variant.
         * variant_id.anyOf[1] (Value): string. The product variant ID. For a bundle key, this
         * identifies the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * version of this resource's owned state. Expanded resources and external observations can
         * change independently. version.anyOf[1] (Value): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Maximum active installations. Null when activations are unlimited. anyOf[1] (Value):
             * integer. Maximum active installations. Null when activations are unlimited. Format:
             * int32. anyOf[2] (Value): null.
             */
            "activation_limit"?: ((number) | (null));
            /**
             * Number of currently active installations. anyOf[1] (Value): integer. Number of
             * currently active installations. Format: int32. anyOf[2] (Value): null.
             */
            "active_activation_count"?: ((number) | (null));
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * anyOf[1] (Value): string. ID of the component in the order line's bundle_components
             * that this key was issued for. Null when the key belongs to a non-bundle order line
             * or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". anyOf[2]
             * (Value): null.
             */
            "bundle_component_id"?: ((string) | (null));
            /**
             * When the license key was issued. anyOf[1] (Value): string. When the license key was
             * issued. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. anyOf[1] (Value): string. The current customer of the owning order
             * or subscription. Null when the order has no linked customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When the key expires. Null when no expiry is set. anyOf[1] (Value): string. When the
             * key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             * anyOf[1] (Value): string. Last four characters of the assigned key. Null when the
             * key is awaiting assignment. anyOf[2] (Value): null.
             */
            "key_last4"?: ((string) | (null));
            /**
             * Unique license key ID with the lk_ prefix. anyOf[1] (Value): string. Unique license
             * key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2]
             * (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The source pool ID. Null when the key is generated. anyOf[1] (Value): string. The
             * source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. anyOf[1] (Value): string. The owning order or
             * the order that started the subscription. Null when a subscription has no starting
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The owning order line. Null when the key belongs to a subscription line. anyOf[1]
             * (Value): string. The owning order line. Null when the key belongs to a subscription
             * line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The product ID. For a bundle key, this identifies the component's product. anyOf[1]
             * (Value): string. The product ID. For a bundle key, this identifies the component's
             * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
             */
            "product_id"?: ((string) | (null));
            /**
             * Restrictions currently in force. anyOf[1] (Value): Array of {@link
             * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
             * anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            /**
             * How the key was supplied. Value enum: "generated", "pool". anyOf[1] (Value): string.
             * How the key was supplied. Value enum: "generated", "pool". anyOf[2] (Value): null.
             */
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired". anyOf[1] (Value): string. Whether the key is
             * usable. Expiry takes effect at expires_at. Value enum: "pending", "active",
             * "disabled", "expired". anyOf[2] (Value): null.
             */
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            /**
             * The owning subscription. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription. Null when the key belongs to an order
             * line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * The owning subscription line. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription line. Null when the key belongs to an order
             * line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". anyOf[2] (Value): null.
             */
            "subscription_line_item_id"?: ((string) | (null));
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * anyOf[1] (Value): Array of string. Lifecycle actions currently available for this
             * key. [] enum: "disable", "reinstate". anyOf[1][] (Value): string. Value enum:
             * "disable", "reinstate". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. anyOf[1] (Value): integer. The key's position on the owning line,
             * starting at 1. For a bundle line, keys are numbered in bundle_components order. Use
             * bundle_component_id to identify the component. Format: int32. anyOf[2] (Value):
             * null.
             */
            "unit_ordinal"?: ((number) | (null));
            /**
             * When the license key version last changed. anyOf[1] (Value): string. When the
             * license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * anyOf[1] (Value): string. The product variant ID. For a bundle key, this identifies
             * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2]
             * (Value): null.
             */
            "variant_id"?: ((string) | (null));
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
    /** Value enum: "license_key.disabled". */
    "event_type"?: "license_key.disabled";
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
 * The `license_key.disabled` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LicenseKeyDisabledMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.activation_limit (Optional): integer or null.
     * Maximum active installations. Null when activations are unlimited.
     * previous_attributes.activation_limit.anyOf[1] (Value): integer. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * previous_attributes.activation_limit.anyOf[2] (Value): null.
     * previous_attributes.active_activation_count (Optional): integer or null. Number of currently
     * active installations. previous_attributes.active_activation_count.anyOf[1] (Value): integer.
     * Number of currently active installations. Format: int32.
     * previous_attributes.active_activation_count.anyOf[2] (Value): null.
     * previous_attributes.bundle_component_id (Optional): string or null. ID of the component in
     * the order line's bundle_components that this key was issued for. Null when the key belongs
     * to a non-bundle order line or a subscription line.
     * previous_attributes.bundle_component_id.anyOf[1] (Value): string. ID of the component in the
     * order line's bundle_components that this key was issued for. Null when the key belongs to a
     * non-bundle order line or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * previous_attributes.bundle_component_id.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the license key was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the license key was issued.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The current customer of
     * the owning order or subscription. Null when the order has no linked customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The current customer of the owning
     * order or subscription. Null when the order has no linked customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.expires_at (Optional): string or null. When the key expires. Null when
     * no expiry is set. previous_attributes.expires_at.anyOf[1] (Value): string. When the key
     * expires. Null when no expiry is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.key_last4
     * (Optional): string or null. Last four characters of the assigned key. Null when the key is
     * awaiting assignment. previous_attributes.key_last4.anyOf[1] (Value): string. Last four
     * characters of the assigned key. Null when the key is awaiting assignment.
     * previous_attributes.key_last4.anyOf[2] (Value): null. previous_attributes.license_key_id
     * (Optional): string or null. Unique license key ID with the lk_ prefix.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. Unique license key ID with the
     * lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * previous_attributes.license_key_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The source pool ID. Null
     * when the key is generated. previous_attributes.license_key_pool_id.anyOf[1] (Value): string.
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". previous_attributes.license_key_pool_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. previous_attributes.order_id.anyOf[1] (Value): string.
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_line_item_id
     * (Optional): string or null. The owning order line. Null when the key belongs to a
     * subscription line. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The
     * owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". previous_attributes.order_line_item_id.anyOf[2] (Value):
     * null. previous_attributes.product_id (Optional): string or null. The product ID. For a
     * bundle key, this identifies the component's product. previous_attributes.product_id.anyOf[1]
     * (Value): string. The product ID. For a bundle key, this identifies the component's product.
     * Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2] (Value):
     * null. previous_attributes.restrictions (Optional): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes} or null. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1] (Value): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1][] (Value): {@link
     * LicenseKeyRestrictionPreviousAttributes}. previous_attributes.restrictions.anyOf[2] (Value):
     * null. previous_attributes.source (Optional): string or null. How the key was supplied. Value
     * enum: "generated", "pool". previous_attributes.source.anyOf[1] (Value): string. How the key
     * was supplied. Value enum: "generated", "pool". previous_attributes.source.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the key is usable. Expiry takes
     * effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The owning subscription. Null when the key belongs to an order
     * line. previous_attributes.subscription_id.anyOf[1] (Value): string. The owning subscription.
     * Null when the key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_line_item_id (Optional): string or null. The owning
     * subscription line. Null when the key belongs to an order line.
     * previous_attributes.subscription_line_item_id.anyOf[1] (Value): string. The owning
     * subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA". previous_attributes.subscription_line_item_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "disable",
     * "reinstate". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.unit_ordinal (Optional): integer or null. The key's position on the
     * owning line, starting at 1. For a bundle line, keys are numbered in bundle_components order.
     * Use bundle_component_id to identify the component. previous_attributes.unit_ordinal.anyOf[1]
     * (Value): integer. The key's position on the owning line, starting at 1. For a bundle line,
     * keys are numbered in bundle_components order. Use bundle_component_id to identify the
     * component. Format: int32. previous_attributes.unit_ordinal.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the license key version last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the license key
     * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.variant_id
     * (Optional): string or null. The product variant ID. For a bundle key, this identifies the
     * component's variant. previous_attributes.variant_id.anyOf[1] (Value): string. The product
     * variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes.variant_id.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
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
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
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
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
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
         * state, including synthetic test events. activation_limit (Optional): integer or null.
         * Maximum active installations. Null when activations are unlimited.
         * activation_limit.anyOf[1] (Value): integer. Maximum active installations. Null when
         * activations are unlimited. Format: int32. activation_limit.anyOf[2] (Value): null.
         * active_activation_count (Optional): integer or null. Number of currently active
         * installations. active_activation_count.anyOf[1] (Value): integer. Number of currently
         * active installations. Format: int32. active_activation_count.anyOf[2] (Value): null.
         * bundle_component_id (Optional): string or null. ID of the component in the order line's
         * bundle_components that this key was issued for. Null when the key belongs to a
         * non-bundle order line or a subscription line. bundle_component_id.anyOf[1] (Value):
         * string. ID of the component in the order line's bundle_components that this key was
         * issued for. Null when the key belongs to a non-bundle order line or a subscription line.
         * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". bundle_component_id.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the license key was issued.
         * created_at.anyOf[1] (Value): string. When the license key was issued. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer (Optional):
         * {@link ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. customer_id.anyOf[1] (Value): string. The current customer of the owning order
         * or subscription. Null when the order has no linked customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. When the key expires. Null when no expiry is set.
         * expires_at.anyOf[1] (Value): string. When the key expires. Null when no expiry is set.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * key_last4 (Optional): string or null. Last four characters of the assigned key. Null
         * when the key is awaiting assignment. key_last4.anyOf[1] (Value): string. Last four
         * characters of the assigned key. Null when the key is awaiting assignment.
         * key_last4.anyOf[2] (Value): null. license_key_id (Optional): string or null. Unique
         * license key ID with the lk_ prefix. license_key_id.anyOf[1] (Value): string. Unique
         * license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
         * license_key_id.anyOf[2] (Value): null. license_key_pool_id (Optional): string or null.
         * The source pool ID. Null when the key is generated. license_key_pool_id.anyOf[1]
         * (Value): string. The source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". license_key_pool_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
         * order.anyOf[2] (Value): null. order_id (Optional): string or null. The owning order or
         * the order that started the subscription. Null when a subscription has no starting order.
         * order_id.anyOf[1] (Value): string. The owning order or the order that started the
         * subscription. Null when a subscription has no starting order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The owning order line. Null when the key belongs to a
         * subscription line. order_line_item_id.anyOf[1] (Value): string. The owning order line.
         * Null when the key belongs to a subscription line. Example:
         * "li_01KEZF7C008YPRCK7VDKTGWR31". order_line_item_id.anyOf[2] (Value): null. product_id
         * (Optional): string or null. The product ID. For a bundle key, this identifies the
         * component's product. product_id.anyOf[1] (Value): string. The product ID. For a bundle
         * key, this identifies the component's product. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. restrictions
         * (Optional): Array of {@link LicenseKeyRestrictionPreviousAttributes} or null.
         * Restrictions currently in force. restrictions.anyOf[1] (Value): Array of {@link
         * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
         * restrictions.anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}.
         * restrictions.anyOf[2] (Value): null. source (Optional): string or null. How the key was
         * supplied. Value enum: "generated", "pool". source.anyOf[1] (Value): string. How the key
         * was supplied. Value enum: "generated", "pool". source.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the key is usable. Expiry takes effect at
         * expires_at. Value enum: "pending", "active", "disabled", "expired". status.anyOf[1]
         * (Value): string. Whether the key is usable. Expiry takes effect at expires_at. Value
         * enum: "pending", "active", "disabled", "expired". status.anyOf[2] (Value): null.
         * subscription_id (Optional): string or null. The owning subscription. Null when the key
         * belongs to an order line. subscription_id.anyOf[1] (Value): string. The owning
         * subscription. Null when the key belongs to an order line. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_line_item_id (Optional): string or null. The owning subscription line. Null
         * when the key belongs to an order line. subscription_line_item_id.anyOf[1] (Value):
         * string. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". subscription_line_item_id.anyOf[2] (Value):
         * null. supported_actions (Optional): Array of string or null. Lifecycle actions currently
         * available for this key. [] enum: "disable", "reinstate". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions currently available for this key. [] enum:
         * "disable", "reinstate". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "disable", "reinstate". supported_actions.anyOf[2] (Value): null. unit_ordinal
         * (Optional): integer or null. The key's position on the owning line, starting at 1. For a
         * bundle line, keys are numbered in bundle_components order. Use bundle_component_id to
         * identify the component. unit_ordinal.anyOf[1] (Value): integer. The key's position on
         * the owning line, starting at 1. For a bundle line, keys are numbered in
         * bundle_components order. Use bundle_component_id to identify the component. Format:
         * int32. unit_ordinal.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the license key version last changed. updated_at.anyOf[1] (Value): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. variant_id (Optional): string or null. The product
         * variant ID. For a bundle key, this identifies the component's variant.
         * variant_id.anyOf[1] (Value): string. The product variant ID. For a bundle key, this
         * identifies the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * version of this resource's owned state. Expanded resources and external observations can
         * change independently. version.anyOf[1] (Value): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Maximum active installations. Null when activations are unlimited. anyOf[1] (Value):
             * integer. Maximum active installations. Null when activations are unlimited. Format:
             * int32. anyOf[2] (Value): null.
             */
            "activation_limit"?: ((number) | (null));
            /**
             * Number of currently active installations. anyOf[1] (Value): integer. Number of
             * currently active installations. Format: int32. anyOf[2] (Value): null.
             */
            "active_activation_count"?: ((number) | (null));
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * anyOf[1] (Value): string. ID of the component in the order line's bundle_components
             * that this key was issued for. Null when the key belongs to a non-bundle order line
             * or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". anyOf[2]
             * (Value): null.
             */
            "bundle_component_id"?: ((string) | (null));
            /**
             * When the license key was issued. anyOf[1] (Value): string. When the license key was
             * issued. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. anyOf[1] (Value): string. The current customer of the owning order
             * or subscription. Null when the order has no linked customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When the key expires. Null when no expiry is set. anyOf[1] (Value): string. When the
             * key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             * anyOf[1] (Value): string. Last four characters of the assigned key. Null when the
             * key is awaiting assignment. anyOf[2] (Value): null.
             */
            "key_last4"?: ((string) | (null));
            /**
             * Unique license key ID with the lk_ prefix. anyOf[1] (Value): string. Unique license
             * key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2]
             * (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The source pool ID. Null when the key is generated. anyOf[1] (Value): string. The
             * source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. anyOf[1] (Value): string. The owning order or
             * the order that started the subscription. Null when a subscription has no starting
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The owning order line. Null when the key belongs to a subscription line. anyOf[1]
             * (Value): string. The owning order line. Null when the key belongs to a subscription
             * line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The product ID. For a bundle key, this identifies the component's product. anyOf[1]
             * (Value): string. The product ID. For a bundle key, this identifies the component's
             * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
             */
            "product_id"?: ((string) | (null));
            /**
             * Restrictions currently in force. anyOf[1] (Value): Array of {@link
             * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
             * anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            /**
             * How the key was supplied. Value enum: "generated", "pool". anyOf[1] (Value): string.
             * How the key was supplied. Value enum: "generated", "pool". anyOf[2] (Value): null.
             */
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired". anyOf[1] (Value): string. Whether the key is
             * usable. Expiry takes effect at expires_at. Value enum: "pending", "active",
             * "disabled", "expired". anyOf[2] (Value): null.
             */
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            /**
             * The owning subscription. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription. Null when the key belongs to an order
             * line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * The owning subscription line. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription line. Null when the key belongs to an order
             * line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". anyOf[2] (Value): null.
             */
            "subscription_line_item_id"?: ((string) | (null));
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * anyOf[1] (Value): Array of string. Lifecycle actions currently available for this
             * key. [] enum: "disable", "reinstate". anyOf[1][] (Value): string. Value enum:
             * "disable", "reinstate". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. anyOf[1] (Value): integer. The key's position on the owning line,
             * starting at 1. For a bundle line, keys are numbered in bundle_components order. Use
             * bundle_component_id to identify the component. Format: int32. anyOf[2] (Value):
             * null.
             */
            "unit_ordinal"?: ((number) | (null));
            /**
             * When the license key version last changed. anyOf[1] (Value): string. When the
             * license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * anyOf[1] (Value): string. The product variant ID. For a bundle key, this identifies
             * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2]
             * (Value): null.
             */
            "variant_id"?: ((string) | (null));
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
    /** Value enum: "license_key.disabled". */
    "event_type"?: "license_key.disabled";
});
export type LicenseKeyExpiredEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "activation_limit"?: ((number) | (null));
            "active_activation_count"?: ((number) | (null));
            "bundle_component_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "key_last4"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_line_item_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            "unit_ordinal"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "variant_id"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key.expired";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "activation_limit"?: ((number) | (null));
            "active_activation_count"?: ((number) | (null));
            "bundle_component_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "key_last4"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_line_item_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            "unit_ordinal"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "variant_id"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key.expired";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key.expired";
});
/**
 * The `license_key.expired` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LicenseKeyExpiredInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.activation_limit (Optional): integer or null.
     * Maximum active installations. Null when activations are unlimited.
     * previous_attributes.activation_limit.anyOf[1] (Value): integer. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * previous_attributes.activation_limit.anyOf[2] (Value): null.
     * previous_attributes.active_activation_count (Optional): integer or null. Number of currently
     * active installations. previous_attributes.active_activation_count.anyOf[1] (Value): integer.
     * Number of currently active installations. Format: int32.
     * previous_attributes.active_activation_count.anyOf[2] (Value): null.
     * previous_attributes.bundle_component_id (Optional): string or null. ID of the component in
     * the order line's bundle_components that this key was issued for. Null when the key belongs
     * to a non-bundle order line or a subscription line.
     * previous_attributes.bundle_component_id.anyOf[1] (Value): string. ID of the component in the
     * order line's bundle_components that this key was issued for. Null when the key belongs to a
     * non-bundle order line or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * previous_attributes.bundle_component_id.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the license key was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the license key was issued.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The current customer of
     * the owning order or subscription. Null when the order has no linked customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The current customer of the owning
     * order or subscription. Null when the order has no linked customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.expires_at (Optional): string or null. When the key expires. Null when
     * no expiry is set. previous_attributes.expires_at.anyOf[1] (Value): string. When the key
     * expires. Null when no expiry is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.key_last4
     * (Optional): string or null. Last four characters of the assigned key. Null when the key is
     * awaiting assignment. previous_attributes.key_last4.anyOf[1] (Value): string. Last four
     * characters of the assigned key. Null when the key is awaiting assignment.
     * previous_attributes.key_last4.anyOf[2] (Value): null. previous_attributes.license_key_id
     * (Optional): string or null. Unique license key ID with the lk_ prefix.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. Unique license key ID with the
     * lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * previous_attributes.license_key_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The source pool ID. Null
     * when the key is generated. previous_attributes.license_key_pool_id.anyOf[1] (Value): string.
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". previous_attributes.license_key_pool_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. previous_attributes.order_id.anyOf[1] (Value): string.
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_line_item_id
     * (Optional): string or null. The owning order line. Null when the key belongs to a
     * subscription line. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The
     * owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". previous_attributes.order_line_item_id.anyOf[2] (Value):
     * null. previous_attributes.product_id (Optional): string or null. The product ID. For a
     * bundle key, this identifies the component's product. previous_attributes.product_id.anyOf[1]
     * (Value): string. The product ID. For a bundle key, this identifies the component's product.
     * Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2] (Value):
     * null. previous_attributes.restrictions (Optional): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes} or null. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1] (Value): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1][] (Value): {@link
     * LicenseKeyRestrictionPreviousAttributes}. previous_attributes.restrictions.anyOf[2] (Value):
     * null. previous_attributes.source (Optional): string or null. How the key was supplied. Value
     * enum: "generated", "pool". previous_attributes.source.anyOf[1] (Value): string. How the key
     * was supplied. Value enum: "generated", "pool". previous_attributes.source.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the key is usable. Expiry takes
     * effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The owning subscription. Null when the key belongs to an order
     * line. previous_attributes.subscription_id.anyOf[1] (Value): string. The owning subscription.
     * Null when the key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_line_item_id (Optional): string or null. The owning
     * subscription line. Null when the key belongs to an order line.
     * previous_attributes.subscription_line_item_id.anyOf[1] (Value): string. The owning
     * subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA". previous_attributes.subscription_line_item_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "disable",
     * "reinstate". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.unit_ordinal (Optional): integer or null. The key's position on the
     * owning line, starting at 1. For a bundle line, keys are numbered in bundle_components order.
     * Use bundle_component_id to identify the component. previous_attributes.unit_ordinal.anyOf[1]
     * (Value): integer. The key's position on the owning line, starting at 1. For a bundle line,
     * keys are numbered in bundle_components order. Use bundle_component_id to identify the
     * component. Format: int32. previous_attributes.unit_ordinal.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the license key version last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the license key
     * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.variant_id
     * (Optional): string or null. The product variant ID. For a bundle key, this identifies the
     * component's variant. previous_attributes.variant_id.anyOf[1] (Value): string. The product
     * variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes.variant_id.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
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
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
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
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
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
         * state, including synthetic test events. activation_limit (Optional): integer or null.
         * Maximum active installations. Null when activations are unlimited.
         * activation_limit.anyOf[1] (Value): integer. Maximum active installations. Null when
         * activations are unlimited. Format: int32. activation_limit.anyOf[2] (Value): null.
         * active_activation_count (Optional): integer or null. Number of currently active
         * installations. active_activation_count.anyOf[1] (Value): integer. Number of currently
         * active installations. Format: int32. active_activation_count.anyOf[2] (Value): null.
         * bundle_component_id (Optional): string or null. ID of the component in the order line's
         * bundle_components that this key was issued for. Null when the key belongs to a
         * non-bundle order line or a subscription line. bundle_component_id.anyOf[1] (Value):
         * string. ID of the component in the order line's bundle_components that this key was
         * issued for. Null when the key belongs to a non-bundle order line or a subscription line.
         * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". bundle_component_id.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the license key was issued.
         * created_at.anyOf[1] (Value): string. When the license key was issued. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer (Optional):
         * {@link ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. customer_id.anyOf[1] (Value): string. The current customer of the owning order
         * or subscription. Null when the order has no linked customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. When the key expires. Null when no expiry is set.
         * expires_at.anyOf[1] (Value): string. When the key expires. Null when no expiry is set.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * key_last4 (Optional): string or null. Last four characters of the assigned key. Null
         * when the key is awaiting assignment. key_last4.anyOf[1] (Value): string. Last four
         * characters of the assigned key. Null when the key is awaiting assignment.
         * key_last4.anyOf[2] (Value): null. license_key_id (Optional): string or null. Unique
         * license key ID with the lk_ prefix. license_key_id.anyOf[1] (Value): string. Unique
         * license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
         * license_key_id.anyOf[2] (Value): null. license_key_pool_id (Optional): string or null.
         * The source pool ID. Null when the key is generated. license_key_pool_id.anyOf[1]
         * (Value): string. The source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". license_key_pool_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
         * order.anyOf[2] (Value): null. order_id (Optional): string or null. The owning order or
         * the order that started the subscription. Null when a subscription has no starting order.
         * order_id.anyOf[1] (Value): string. The owning order or the order that started the
         * subscription. Null when a subscription has no starting order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The owning order line. Null when the key belongs to a
         * subscription line. order_line_item_id.anyOf[1] (Value): string. The owning order line.
         * Null when the key belongs to a subscription line. Example:
         * "li_01KEZF7C008YPRCK7VDKTGWR31". order_line_item_id.anyOf[2] (Value): null. product_id
         * (Optional): string or null. The product ID. For a bundle key, this identifies the
         * component's product. product_id.anyOf[1] (Value): string. The product ID. For a bundle
         * key, this identifies the component's product. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. restrictions
         * (Optional): Array of {@link LicenseKeyRestrictionPreviousAttributes} or null.
         * Restrictions currently in force. restrictions.anyOf[1] (Value): Array of {@link
         * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
         * restrictions.anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}.
         * restrictions.anyOf[2] (Value): null. source (Optional): string or null. How the key was
         * supplied. Value enum: "generated", "pool". source.anyOf[1] (Value): string. How the key
         * was supplied. Value enum: "generated", "pool". source.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the key is usable. Expiry takes effect at
         * expires_at. Value enum: "pending", "active", "disabled", "expired". status.anyOf[1]
         * (Value): string. Whether the key is usable. Expiry takes effect at expires_at. Value
         * enum: "pending", "active", "disabled", "expired". status.anyOf[2] (Value): null.
         * subscription_id (Optional): string or null. The owning subscription. Null when the key
         * belongs to an order line. subscription_id.anyOf[1] (Value): string. The owning
         * subscription. Null when the key belongs to an order line. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_line_item_id (Optional): string or null. The owning subscription line. Null
         * when the key belongs to an order line. subscription_line_item_id.anyOf[1] (Value):
         * string. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". subscription_line_item_id.anyOf[2] (Value):
         * null. supported_actions (Optional): Array of string or null. Lifecycle actions currently
         * available for this key. [] enum: "disable", "reinstate". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions currently available for this key. [] enum:
         * "disable", "reinstate". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "disable", "reinstate". supported_actions.anyOf[2] (Value): null. unit_ordinal
         * (Optional): integer or null. The key's position on the owning line, starting at 1. For a
         * bundle line, keys are numbered in bundle_components order. Use bundle_component_id to
         * identify the component. unit_ordinal.anyOf[1] (Value): integer. The key's position on
         * the owning line, starting at 1. For a bundle line, keys are numbered in
         * bundle_components order. Use bundle_component_id to identify the component. Format:
         * int32. unit_ordinal.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the license key version last changed. updated_at.anyOf[1] (Value): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. variant_id (Optional): string or null. The product
         * variant ID. For a bundle key, this identifies the component's variant.
         * variant_id.anyOf[1] (Value): string. The product variant ID. For a bundle key, this
         * identifies the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * version of this resource's owned state. Expanded resources and external observations can
         * change independently. version.anyOf[1] (Value): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Maximum active installations. Null when activations are unlimited. anyOf[1] (Value):
             * integer. Maximum active installations. Null when activations are unlimited. Format:
             * int32. anyOf[2] (Value): null.
             */
            "activation_limit"?: ((number) | (null));
            /**
             * Number of currently active installations. anyOf[1] (Value): integer. Number of
             * currently active installations. Format: int32. anyOf[2] (Value): null.
             */
            "active_activation_count"?: ((number) | (null));
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * anyOf[1] (Value): string. ID of the component in the order line's bundle_components
             * that this key was issued for. Null when the key belongs to a non-bundle order line
             * or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". anyOf[2]
             * (Value): null.
             */
            "bundle_component_id"?: ((string) | (null));
            /**
             * When the license key was issued. anyOf[1] (Value): string. When the license key was
             * issued. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. anyOf[1] (Value): string. The current customer of the owning order
             * or subscription. Null when the order has no linked customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When the key expires. Null when no expiry is set. anyOf[1] (Value): string. When the
             * key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             * anyOf[1] (Value): string. Last four characters of the assigned key. Null when the
             * key is awaiting assignment. anyOf[2] (Value): null.
             */
            "key_last4"?: ((string) | (null));
            /**
             * Unique license key ID with the lk_ prefix. anyOf[1] (Value): string. Unique license
             * key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2]
             * (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The source pool ID. Null when the key is generated. anyOf[1] (Value): string. The
             * source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. anyOf[1] (Value): string. The owning order or
             * the order that started the subscription. Null when a subscription has no starting
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The owning order line. Null when the key belongs to a subscription line. anyOf[1]
             * (Value): string. The owning order line. Null when the key belongs to a subscription
             * line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The product ID. For a bundle key, this identifies the component's product. anyOf[1]
             * (Value): string. The product ID. For a bundle key, this identifies the component's
             * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
             */
            "product_id"?: ((string) | (null));
            /**
             * Restrictions currently in force. anyOf[1] (Value): Array of {@link
             * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
             * anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            /**
             * How the key was supplied. Value enum: "generated", "pool". anyOf[1] (Value): string.
             * How the key was supplied. Value enum: "generated", "pool". anyOf[2] (Value): null.
             */
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired". anyOf[1] (Value): string. Whether the key is
             * usable. Expiry takes effect at expires_at. Value enum: "pending", "active",
             * "disabled", "expired". anyOf[2] (Value): null.
             */
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            /**
             * The owning subscription. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription. Null when the key belongs to an order
             * line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * The owning subscription line. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription line. Null when the key belongs to an order
             * line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". anyOf[2] (Value): null.
             */
            "subscription_line_item_id"?: ((string) | (null));
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * anyOf[1] (Value): Array of string. Lifecycle actions currently available for this
             * key. [] enum: "disable", "reinstate". anyOf[1][] (Value): string. Value enum:
             * "disable", "reinstate". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. anyOf[1] (Value): integer. The key's position on the owning line,
             * starting at 1. For a bundle line, keys are numbered in bundle_components order. Use
             * bundle_component_id to identify the component. Format: int32. anyOf[2] (Value):
             * null.
             */
            "unit_ordinal"?: ((number) | (null));
            /**
             * When the license key version last changed. anyOf[1] (Value): string. When the
             * license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * anyOf[1] (Value): string. The product variant ID. For a bundle key, this identifies
             * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2]
             * (Value): null.
             */
            "variant_id"?: ((string) | (null));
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
    /** Value enum: "license_key.expired". */
    "event_type"?: "license_key.expired";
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
 * The `license_key.expired` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LicenseKeyExpiredMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.activation_limit (Optional): integer or null.
     * Maximum active installations. Null when activations are unlimited.
     * previous_attributes.activation_limit.anyOf[1] (Value): integer. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * previous_attributes.activation_limit.anyOf[2] (Value): null.
     * previous_attributes.active_activation_count (Optional): integer or null. Number of currently
     * active installations. previous_attributes.active_activation_count.anyOf[1] (Value): integer.
     * Number of currently active installations. Format: int32.
     * previous_attributes.active_activation_count.anyOf[2] (Value): null.
     * previous_attributes.bundle_component_id (Optional): string or null. ID of the component in
     * the order line's bundle_components that this key was issued for. Null when the key belongs
     * to a non-bundle order line or a subscription line.
     * previous_attributes.bundle_component_id.anyOf[1] (Value): string. ID of the component in the
     * order line's bundle_components that this key was issued for. Null when the key belongs to a
     * non-bundle order line or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * previous_attributes.bundle_component_id.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the license key was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the license key was issued.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The current customer of
     * the owning order or subscription. Null when the order has no linked customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The current customer of the owning
     * order or subscription. Null when the order has no linked customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.expires_at (Optional): string or null. When the key expires. Null when
     * no expiry is set. previous_attributes.expires_at.anyOf[1] (Value): string. When the key
     * expires. Null when no expiry is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.key_last4
     * (Optional): string or null. Last four characters of the assigned key. Null when the key is
     * awaiting assignment. previous_attributes.key_last4.anyOf[1] (Value): string. Last four
     * characters of the assigned key. Null when the key is awaiting assignment.
     * previous_attributes.key_last4.anyOf[2] (Value): null. previous_attributes.license_key_id
     * (Optional): string or null. Unique license key ID with the lk_ prefix.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. Unique license key ID with the
     * lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * previous_attributes.license_key_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The source pool ID. Null
     * when the key is generated. previous_attributes.license_key_pool_id.anyOf[1] (Value): string.
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". previous_attributes.license_key_pool_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. previous_attributes.order_id.anyOf[1] (Value): string.
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_line_item_id
     * (Optional): string or null. The owning order line. Null when the key belongs to a
     * subscription line. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The
     * owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". previous_attributes.order_line_item_id.anyOf[2] (Value):
     * null. previous_attributes.product_id (Optional): string or null. The product ID. For a
     * bundle key, this identifies the component's product. previous_attributes.product_id.anyOf[1]
     * (Value): string. The product ID. For a bundle key, this identifies the component's product.
     * Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2] (Value):
     * null. previous_attributes.restrictions (Optional): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes} or null. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1] (Value): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1][] (Value): {@link
     * LicenseKeyRestrictionPreviousAttributes}. previous_attributes.restrictions.anyOf[2] (Value):
     * null. previous_attributes.source (Optional): string or null. How the key was supplied. Value
     * enum: "generated", "pool". previous_attributes.source.anyOf[1] (Value): string. How the key
     * was supplied. Value enum: "generated", "pool". previous_attributes.source.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the key is usable. Expiry takes
     * effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The owning subscription. Null when the key belongs to an order
     * line. previous_attributes.subscription_id.anyOf[1] (Value): string. The owning subscription.
     * Null when the key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_line_item_id (Optional): string or null. The owning
     * subscription line. Null when the key belongs to an order line.
     * previous_attributes.subscription_line_item_id.anyOf[1] (Value): string. The owning
     * subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA". previous_attributes.subscription_line_item_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "disable",
     * "reinstate". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.unit_ordinal (Optional): integer or null. The key's position on the
     * owning line, starting at 1. For a bundle line, keys are numbered in bundle_components order.
     * Use bundle_component_id to identify the component. previous_attributes.unit_ordinal.anyOf[1]
     * (Value): integer. The key's position on the owning line, starting at 1. For a bundle line,
     * keys are numbered in bundle_components order. Use bundle_component_id to identify the
     * component. Format: int32. previous_attributes.unit_ordinal.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the license key version last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the license key
     * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.variant_id
     * (Optional): string or null. The product variant ID. For a bundle key, this identifies the
     * component's variant. previous_attributes.variant_id.anyOf[1] (Value): string. The product
     * variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes.variant_id.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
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
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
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
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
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
         * state, including synthetic test events. activation_limit (Optional): integer or null.
         * Maximum active installations. Null when activations are unlimited.
         * activation_limit.anyOf[1] (Value): integer. Maximum active installations. Null when
         * activations are unlimited. Format: int32. activation_limit.anyOf[2] (Value): null.
         * active_activation_count (Optional): integer or null. Number of currently active
         * installations. active_activation_count.anyOf[1] (Value): integer. Number of currently
         * active installations. Format: int32. active_activation_count.anyOf[2] (Value): null.
         * bundle_component_id (Optional): string or null. ID of the component in the order line's
         * bundle_components that this key was issued for. Null when the key belongs to a
         * non-bundle order line or a subscription line. bundle_component_id.anyOf[1] (Value):
         * string. ID of the component in the order line's bundle_components that this key was
         * issued for. Null when the key belongs to a non-bundle order line or a subscription line.
         * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". bundle_component_id.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the license key was issued.
         * created_at.anyOf[1] (Value): string. When the license key was issued. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer (Optional):
         * {@link ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. customer_id.anyOf[1] (Value): string. The current customer of the owning order
         * or subscription. Null when the order has no linked customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. When the key expires. Null when no expiry is set.
         * expires_at.anyOf[1] (Value): string. When the key expires. Null when no expiry is set.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * key_last4 (Optional): string or null. Last four characters of the assigned key. Null
         * when the key is awaiting assignment. key_last4.anyOf[1] (Value): string. Last four
         * characters of the assigned key. Null when the key is awaiting assignment.
         * key_last4.anyOf[2] (Value): null. license_key_id (Optional): string or null. Unique
         * license key ID with the lk_ prefix. license_key_id.anyOf[1] (Value): string. Unique
         * license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
         * license_key_id.anyOf[2] (Value): null. license_key_pool_id (Optional): string or null.
         * The source pool ID. Null when the key is generated. license_key_pool_id.anyOf[1]
         * (Value): string. The source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". license_key_pool_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
         * order.anyOf[2] (Value): null. order_id (Optional): string or null. The owning order or
         * the order that started the subscription. Null when a subscription has no starting order.
         * order_id.anyOf[1] (Value): string. The owning order or the order that started the
         * subscription. Null when a subscription has no starting order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The owning order line. Null when the key belongs to a
         * subscription line. order_line_item_id.anyOf[1] (Value): string. The owning order line.
         * Null when the key belongs to a subscription line. Example:
         * "li_01KEZF7C008YPRCK7VDKTGWR31". order_line_item_id.anyOf[2] (Value): null. product_id
         * (Optional): string or null. The product ID. For a bundle key, this identifies the
         * component's product. product_id.anyOf[1] (Value): string. The product ID. For a bundle
         * key, this identifies the component's product. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. restrictions
         * (Optional): Array of {@link LicenseKeyRestrictionPreviousAttributes} or null.
         * Restrictions currently in force. restrictions.anyOf[1] (Value): Array of {@link
         * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
         * restrictions.anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}.
         * restrictions.anyOf[2] (Value): null. source (Optional): string or null. How the key was
         * supplied. Value enum: "generated", "pool". source.anyOf[1] (Value): string. How the key
         * was supplied. Value enum: "generated", "pool". source.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the key is usable. Expiry takes effect at
         * expires_at. Value enum: "pending", "active", "disabled", "expired". status.anyOf[1]
         * (Value): string. Whether the key is usable. Expiry takes effect at expires_at. Value
         * enum: "pending", "active", "disabled", "expired". status.anyOf[2] (Value): null.
         * subscription_id (Optional): string or null. The owning subscription. Null when the key
         * belongs to an order line. subscription_id.anyOf[1] (Value): string. The owning
         * subscription. Null when the key belongs to an order line. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_line_item_id (Optional): string or null. The owning subscription line. Null
         * when the key belongs to an order line. subscription_line_item_id.anyOf[1] (Value):
         * string. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". subscription_line_item_id.anyOf[2] (Value):
         * null. supported_actions (Optional): Array of string or null. Lifecycle actions currently
         * available for this key. [] enum: "disable", "reinstate". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions currently available for this key. [] enum:
         * "disable", "reinstate". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "disable", "reinstate". supported_actions.anyOf[2] (Value): null. unit_ordinal
         * (Optional): integer or null. The key's position on the owning line, starting at 1. For a
         * bundle line, keys are numbered in bundle_components order. Use bundle_component_id to
         * identify the component. unit_ordinal.anyOf[1] (Value): integer. The key's position on
         * the owning line, starting at 1. For a bundle line, keys are numbered in
         * bundle_components order. Use bundle_component_id to identify the component. Format:
         * int32. unit_ordinal.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the license key version last changed. updated_at.anyOf[1] (Value): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. variant_id (Optional): string or null. The product
         * variant ID. For a bundle key, this identifies the component's variant.
         * variant_id.anyOf[1] (Value): string. The product variant ID. For a bundle key, this
         * identifies the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * version of this resource's owned state. Expanded resources and external observations can
         * change independently. version.anyOf[1] (Value): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Maximum active installations. Null when activations are unlimited. anyOf[1] (Value):
             * integer. Maximum active installations. Null when activations are unlimited. Format:
             * int32. anyOf[2] (Value): null.
             */
            "activation_limit"?: ((number) | (null));
            /**
             * Number of currently active installations. anyOf[1] (Value): integer. Number of
             * currently active installations. Format: int32. anyOf[2] (Value): null.
             */
            "active_activation_count"?: ((number) | (null));
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * anyOf[1] (Value): string. ID of the component in the order line's bundle_components
             * that this key was issued for. Null when the key belongs to a non-bundle order line
             * or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". anyOf[2]
             * (Value): null.
             */
            "bundle_component_id"?: ((string) | (null));
            /**
             * When the license key was issued. anyOf[1] (Value): string. When the license key was
             * issued. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. anyOf[1] (Value): string. The current customer of the owning order
             * or subscription. Null when the order has no linked customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When the key expires. Null when no expiry is set. anyOf[1] (Value): string. When the
             * key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             * anyOf[1] (Value): string. Last four characters of the assigned key. Null when the
             * key is awaiting assignment. anyOf[2] (Value): null.
             */
            "key_last4"?: ((string) | (null));
            /**
             * Unique license key ID with the lk_ prefix. anyOf[1] (Value): string. Unique license
             * key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2]
             * (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The source pool ID. Null when the key is generated. anyOf[1] (Value): string. The
             * source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. anyOf[1] (Value): string. The owning order or
             * the order that started the subscription. Null when a subscription has no starting
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The owning order line. Null when the key belongs to a subscription line. anyOf[1]
             * (Value): string. The owning order line. Null when the key belongs to a subscription
             * line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The product ID. For a bundle key, this identifies the component's product. anyOf[1]
             * (Value): string. The product ID. For a bundle key, this identifies the component's
             * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
             */
            "product_id"?: ((string) | (null));
            /**
             * Restrictions currently in force. anyOf[1] (Value): Array of {@link
             * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
             * anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            /**
             * How the key was supplied. Value enum: "generated", "pool". anyOf[1] (Value): string.
             * How the key was supplied. Value enum: "generated", "pool". anyOf[2] (Value): null.
             */
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired". anyOf[1] (Value): string. Whether the key is
             * usable. Expiry takes effect at expires_at. Value enum: "pending", "active",
             * "disabled", "expired". anyOf[2] (Value): null.
             */
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            /**
             * The owning subscription. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription. Null when the key belongs to an order
             * line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * The owning subscription line. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription line. Null when the key belongs to an order
             * line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". anyOf[2] (Value): null.
             */
            "subscription_line_item_id"?: ((string) | (null));
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * anyOf[1] (Value): Array of string. Lifecycle actions currently available for this
             * key. [] enum: "disable", "reinstate". anyOf[1][] (Value): string. Value enum:
             * "disable", "reinstate". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. anyOf[1] (Value): integer. The key's position on the owning line,
             * starting at 1. For a bundle line, keys are numbered in bundle_components order. Use
             * bundle_component_id to identify the component. Format: int32. anyOf[2] (Value):
             * null.
             */
            "unit_ordinal"?: ((number) | (null));
            /**
             * When the license key version last changed. anyOf[1] (Value): string. When the
             * license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * anyOf[1] (Value): string. The product variant ID. For a bundle key, this identifies
             * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2]
             * (Value): null.
             */
            "variant_id"?: ((string) | (null));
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
    /** Value enum: "license_key.expired". */
    "event_type"?: "license_key.expired";
});
/**
 * Current stock of imported license keys for a purchase. Generated keys have no pool stock limit.
 */
export type LicenseKeyInventoryAvailability = {
    /**
     * The number of purchase units available, including keys held for the order, capped at 9,999.
     * The count uses whole units because fractional quantities are not supported. Format: int64.
     * minimum: 0. maximum: 9999.
     */
    "available_quantity": number;
    /**
     * Null when stock comes from a license key pool, the only stock source this object describes.
     * anyOf[1] (Value): {@link InventoryRoutingSource}. Where an order, payment link, or
     * reservation routes inventory from: a fixed Location, an inventory allocation policy, or one
     * policy revision. anyOf[2] (Value): null.
     */
    "inventory_routing_source": ((InventoryRoutingSource) | (null));
    /**
     * Whether the pool can supply the quantity being checked. Value enum: "in_stock", "low_stock",
     * "out_of_stock".
     */
    "status": "in_stock" | "low_stock" | "out_of_stock" | (string & {});
};
export type LicenseKeyInventoryAvailabilityPreviousAttributes = {
    /**
     * The number of purchase units available, including keys held for the order, capped at 9,999.
     * The count uses whole units because fractional quantities are not supported. anyOf[1]
     * (Value): integer. The number of purchase units available, including keys held for the order,
     * capped at 9,999. The count uses whole units because fractional quantities are not supported.
     * Format: int64. minimum: 0. maximum: 9999. anyOf[2] (Value): null.
     */
    "available_quantity"?: ((number) | (null));
    /**
     * Null when stock comes from a license key pool, the only stock source this object describes.
     * anyOf[1] (Value): {@link InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
     */
    "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
    /**
     * Whether the pool can supply the quantity being checked. Value enum: "in_stock", "low_stock",
     * "out_of_stock". anyOf[1] (Value): string. Whether the pool can supply the quantity being
     * checked. Value enum: "in_stock", "low_stock", "out_of_stock". anyOf[2] (Value): null.
     */
    "status"?: (("in_stock" | "low_stock" | "out_of_stock" | (string & {})) | (null));
};
/** A page of `CheckoutLicenseKey` objects. */
export type LicenseKeyListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * CheckoutLicenseKey}. A listed license key with an optional holder-only key.
     */
    "data": Array<CheckoutLicenseKey>;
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
/** A merchant's pool of uploaded license keys. */
export type LicenseKeyPool = {
    /**
     * Count of keys still for sale, expressed as a whole number because fractional quantities are
     * not supported. Format: int64.
     */
    "available_quantity": number;
    /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Count of keys reserved for payments in progress, expressed as a whole number because
     * fractional quantities are not supported. Format: int64.
     */
    "held_quantity": number;
    /**
     * Count of keys assigned to licenses, expressed as a whole number because fractional
     * quantities are not supported. Format: int64.
     */
    "issued_quantity": number;
    /**
     * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     */
    "license_key_pool_id": string;
    /**
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991.
     */
    "low_stock_threshold": number | null;
    /**
     * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
     * starting with flint_ are reserved for Flint and are not returned. Writes follow the limits
     * on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
     * them.
     */
    "metadata": MetadataMap;
    /** The name of the pool. minLength: 1. maxLength: 255. */
    "name": string;
    /**
     * Count of paid units waiting for a key, expressed as a whole number because fractional
     * quantities are not supported. Format: int64.
     */
    "pending_quantity": number;
    /**
     * Whether the pool permits validation without a credential. All keys that have not been
     * removed must have at least 16 characters.
     */
    "public_validation_enabled": boolean;
    /**
     * Count of keys withdrawn from stock, expressed as a whole number because fractional
     * quantities are not supported. Format: int64.
     */
    "removed_quantity": number;
    /** Whether the pool is active or archived. Value enum: "active", "archived". */
    "status": "active" | "archived" | (string & {});
    /** When the pool's version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** The results of a batch upload to the pool. */
export type LicenseKeyPoolAdditions = {
    /**
     * One outcome per submitted key, in request order. [] (Value): {@link
     * LicenseKeyPoolKeyAddition}. The result of submitting one key for upload.
     */
    "additions": Array<LicenseKeyPoolKeyAddition>;
};
/** A response containing `LicenseKeyPoolAdditions` data. */
export type LicenseKeyPoolAdditionsResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The results of a batch
     * upload to the pool.
     */
    "data": LicenseKeyPoolAdditions;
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
export type LicenseKeyPoolArchivedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_quantity"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "held_quantity"?: ((number) | (null));
            "issued_quantity"?: ((number) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "low_stock_threshold"?: ((number) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "pending_quantity"?: ((number) | (null));
            "public_validation_enabled"?: ((boolean) | (null));
            "removed_quantity"?: ((number) | (null));
            "status"?: (("active" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key_pool.archived";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_quantity"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "held_quantity"?: ((number) | (null));
            "issued_quantity"?: ((number) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "low_stock_threshold"?: ((number) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "pending_quantity"?: ((number) | (null));
            "public_validation_enabled"?: ((boolean) | (null));
            "removed_quantity"?: ((number) | (null));
            "status"?: (("active" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key_pool.archived";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key_pool.archived";
});
/**
 * The `license_key_pool.archived` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type LicenseKeyPoolArchivedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.available_quantity (Required): integer. Count of keys
     * still for sale, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. object.created_at (Required): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count
     * of keys reserved for payments in progress, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.issued_quantity (Required): integer.
     * Count of keys assigned to licenses, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.license_key_pool_id (Required): string.
     * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1. previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.available_quantity
     * (Optional): integer or null. Count of keys still for sale, expressed as a whole number
     * because fractional quantities are not supported.
     * previous_attributes.available_quantity.anyOf[1] (Value): integer. Count of keys still for
     * sale, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. previous_attributes.available_quantity.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the pool was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.held_quantity (Optional): integer or null. Count of keys reserved
     * for payments in progress, expressed as a whole number because fractional quantities are not
     * supported. previous_attributes.held_quantity.anyOf[1] (Value): integer. Count of keys
     * reserved for payments in progress, expressed as a whole number because fractional quantities
     * are not supported. Format: int64. previous_attributes.held_quantity.anyOf[2] (Value): null.
     * previous_attributes.issued_quantity (Optional): integer or null. Count of keys assigned to
     * licenses, expressed as a whole number because fractional quantities are not supported.
     * previous_attributes.issued_quantity.anyOf[1] (Value): integer. Count of keys assigned to
     * licenses, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. previous_attributes.issued_quantity.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The license key pool ID.
     * previous_attributes.license_key_pool_id.anyOf[1] (Value): string. The license key pool ID.
     * pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * previous_attributes.license_key_pool_id.anyOf[2] (Value): null.
     * previous_attributes.low_stock_threshold (Optional): integer or null. Available quantity at
     * or below which the pool is low on stock. Null when no threshold is set.
     * previous_attributes.low_stock_threshold.anyOf[1] (Value): integer. Available quantity at or
     * below which the pool is low on stock. Null when no threshold is set. Format: int64. minimum:
     * 1. maximum: 9007199254740991. previous_attributes.low_stock_threshold.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. The name of the pool. previous_attributes.name.anyOf[1] (Value): string. The
     * name of the pool. minLength: 1. maxLength: 255. previous_attributes.name.anyOf[2] (Value):
     * null. previous_attributes.pending_quantity (Optional): integer or null. Count of paid units
     * waiting for a key, expressed as a whole number because fractional quantities are not
     * supported. previous_attributes.pending_quantity.anyOf[1] (Value): integer. Count of paid
     * units waiting for a key, expressed as a whole number because fractional quantities are not
     * supported. Format: int64. previous_attributes.pending_quantity.anyOf[2] (Value): null.
     * previous_attributes.public_validation_enabled (Optional): boolean or null. Whether the pool
     * permits validation without a credential. All keys that have not been removed must have at
     * least 16 characters. previous_attributes.public_validation_enabled.anyOf[1] (Value):
     * boolean. Whether the pool permits validation without a credential. All keys that have not
     * been removed must have at least 16 characters.
     * previous_attributes.public_validation_enabled.anyOf[2] (Value): null.
     * previous_attributes.removed_quantity (Optional): integer or null. Count of keys withdrawn
     * from stock, expressed as a whole number because fractional quantities are not supported.
     * previous_attributes.removed_quantity.anyOf[1] (Value): integer. Count of keys withdrawn from
     * stock, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. previous_attributes.removed_quantity.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Whether the pool is active or
     * archived. Value enum: "active", "archived". previous_attributes.status.anyOf[1] (Value):
     * string. Whether the pool is active or archived. Value enum: "active", "archived".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the pool's version last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Persisted version of this resource's owned state. Expanded
     * resources and external observations can change independently.
     * previous_attributes.version.anyOf[1] (Value): integer. Persisted version of this resource's
     * owned state. Expanded resources and external observations can change independently. Format:
     * uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
         * state, including synthetic test events. available_quantity (Optional): integer or null.
         * Count of keys still for sale, expressed as a whole number because fractional quantities
         * are not supported. available_quantity.anyOf[1] (Value): integer. Count of keys still for
         * sale, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. available_quantity.anyOf[2] (Value): null. created_at (Optional): string
         * or null. When the pool was created. created_at.anyOf[1] (Value): string. When the pool
         * was created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. held_quantity (Optional): integer or null. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. held_quantity.anyOf[1] (Value): integer. Count of keys reserved for payments
         * in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. held_quantity.anyOf[2] (Value): null. issued_quantity
         * (Optional): integer or null. Count of keys assigned to licenses, expressed as a whole
         * number because fractional quantities are not supported. issued_quantity.anyOf[1]
         * (Value): integer. Count of keys assigned to licenses, expressed as a whole number
         * because fractional quantities are not supported. Format: int64. issued_quantity.anyOf[2]
         * (Value): null. license_key_pool_id (Optional): string or null. The license key pool ID.
         * license_key_pool_id.anyOf[1] (Value): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * license_key_pool_id.anyOf[2] (Value): null. low_stock_threshold (Optional): integer or
         * null. Available quantity at or below which the pool is low on stock. Null when no
         * threshold is set. low_stock_threshold.anyOf[1] (Value): integer. Available quantity at
         * or below which the pool is low on stock. Null when no threshold is set. Format: int64.
         * minimum: 1. maximum: 9007199254740991. low_stock_threshold.anyOf[2] (Value): null.
         * metadata (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. name
         * (Optional): string or null. The name of the pool. name.anyOf[1] (Value): string. The
         * name of the pool. minLength: 1. maxLength: 255. name.anyOf[2] (Value): null.
         * pending_quantity (Optional): integer or null. Count of paid units waiting for a key,
         * expressed as a whole number because fractional quantities are not supported.
         * pending_quantity.anyOf[1] (Value): integer. Count of paid units waiting for a key,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. pending_quantity.anyOf[2] (Value): null. public_validation_enabled (Optional):
         * boolean or null. Whether the pool permits validation without a credential. All keys that
         * have not been removed must have at least 16 characters.
         * public_validation_enabled.anyOf[1] (Value): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. public_validation_enabled.anyOf[2] (Value): null. removed_quantity
         * (Optional): integer or null. Count of keys withdrawn from stock, expressed as a whole
         * number because fractional quantities are not supported. removed_quantity.anyOf[1]
         * (Value): integer. Count of keys withdrawn from stock, expressed as a whole number
         * because fractional quantities are not supported. Format: int64.
         * removed_quantity.anyOf[2] (Value): null. status (Optional): string or null. Whether the
         * pool is active or archived. Value enum: "active", "archived". status.anyOf[1] (Value):
         * string. Whether the pool is active or archived. Value enum: "active", "archived".
         * status.anyOf[2] (Value): null. updated_at (Optional): string or null. When the pool's
         * version last changed. updated_at.anyOf[1] (Value): string. When the pool's version last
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
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys still for
             * sale, expressed as a whole number because fractional quantities are not supported.
             * Format: int64. anyOf[2] (Value): null.
             */
            "available_quantity"?: ((number) | (null));
            /**
             * When the pool was created. anyOf[1] (Value): string. When the pool was created.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. anyOf[1] (Value): integer. Count of keys
             * reserved for payments in progress, expressed as a whole number because fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "held_quantity"?: ((number) | (null));
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys assigned to
             * licenses, expressed as a whole number because fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "issued_quantity"?: ((number) | (null));
            /**
             * The license key pool ID. anyOf[1] (Value): string. The license key pool ID. pattern:
             * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             * anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. anyOf[1] (Value): integer. Available quantity at or below which
             * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
             * maximum: 9007199254740991. anyOf[2] (Value): null.
             */
            "low_stock_threshold"?: ((number) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The name of the pool. anyOf[1] (Value): string. The name of the pool. minLength: 1.
             * maxLength: 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. anyOf[1] (Value): integer. Count of paid
             * units waiting for a key, expressed as a whole number because fractional quantities
             * are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "pending_quantity"?: ((number) | (null));
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters. anyOf[1] (Value): boolean. Whether
             * the pool permits validation without a credential. All keys that have not been
             * removed must have at least 16 characters. anyOf[2] (Value): null.
             */
            "public_validation_enabled"?: ((boolean) | (null));
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys withdrawn
             * from stock, expressed as a whole number because fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "removed_quantity"?: ((number) | (null));
            /**
             * Whether the pool is active or archived. Value enum: "active", "archived". anyOf[1]
             * (Value): string. Whether the pool is active or archived. Value enum: "active",
             * "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "archived" | (string & {})) | (null));
            /**
             * When the pool's version last changed. anyOf[1] (Value): string. When the pool's
             * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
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
    /** Value enum: "license_key_pool.archived". */
    "event_type"?: "license_key_pool.archived";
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
 * The `license_key_pool.archived` webhook payload for the `merchant` event source. Fields shared
 * by merchant webhook payloads.
 */
export type LicenseKeyPoolArchivedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.available_quantity (Required): integer. Count of keys
     * still for sale, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. object.created_at (Required): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count
     * of keys reserved for payments in progress, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.issued_quantity (Required): integer.
     * Count of keys assigned to licenses, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.license_key_pool_id (Required): string.
     * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1. previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.available_quantity
     * (Optional): integer or null. Count of keys still for sale, expressed as a whole number
     * because fractional quantities are not supported.
     * previous_attributes.available_quantity.anyOf[1] (Value): integer. Count of keys still for
     * sale, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. previous_attributes.available_quantity.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the pool was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.held_quantity (Optional): integer or null. Count of keys reserved
     * for payments in progress, expressed as a whole number because fractional quantities are not
     * supported. previous_attributes.held_quantity.anyOf[1] (Value): integer. Count of keys
     * reserved for payments in progress, expressed as a whole number because fractional quantities
     * are not supported. Format: int64. previous_attributes.held_quantity.anyOf[2] (Value): null.
     * previous_attributes.issued_quantity (Optional): integer or null. Count of keys assigned to
     * licenses, expressed as a whole number because fractional quantities are not supported.
     * previous_attributes.issued_quantity.anyOf[1] (Value): integer. Count of keys assigned to
     * licenses, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. previous_attributes.issued_quantity.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The license key pool ID.
     * previous_attributes.license_key_pool_id.anyOf[1] (Value): string. The license key pool ID.
     * pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * previous_attributes.license_key_pool_id.anyOf[2] (Value): null.
     * previous_attributes.low_stock_threshold (Optional): integer or null. Available quantity at
     * or below which the pool is low on stock. Null when no threshold is set.
     * previous_attributes.low_stock_threshold.anyOf[1] (Value): integer. Available quantity at or
     * below which the pool is low on stock. Null when no threshold is set. Format: int64. minimum:
     * 1. maximum: 9007199254740991. previous_attributes.low_stock_threshold.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. The name of the pool. previous_attributes.name.anyOf[1] (Value): string. The
     * name of the pool. minLength: 1. maxLength: 255. previous_attributes.name.anyOf[2] (Value):
     * null. previous_attributes.pending_quantity (Optional): integer or null. Count of paid units
     * waiting for a key, expressed as a whole number because fractional quantities are not
     * supported. previous_attributes.pending_quantity.anyOf[1] (Value): integer. Count of paid
     * units waiting for a key, expressed as a whole number because fractional quantities are not
     * supported. Format: int64. previous_attributes.pending_quantity.anyOf[2] (Value): null.
     * previous_attributes.public_validation_enabled (Optional): boolean or null. Whether the pool
     * permits validation without a credential. All keys that have not been removed must have at
     * least 16 characters. previous_attributes.public_validation_enabled.anyOf[1] (Value):
     * boolean. Whether the pool permits validation without a credential. All keys that have not
     * been removed must have at least 16 characters.
     * previous_attributes.public_validation_enabled.anyOf[2] (Value): null.
     * previous_attributes.removed_quantity (Optional): integer or null. Count of keys withdrawn
     * from stock, expressed as a whole number because fractional quantities are not supported.
     * previous_attributes.removed_quantity.anyOf[1] (Value): integer. Count of keys withdrawn from
     * stock, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. previous_attributes.removed_quantity.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Whether the pool is active or
     * archived. Value enum: "active", "archived". previous_attributes.status.anyOf[1] (Value):
     * string. Whether the pool is active or archived. Value enum: "active", "archived".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the pool's version last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Persisted version of this resource's owned state. Expanded
     * resources and external observations can change independently.
     * previous_attributes.version.anyOf[1] (Value): integer. Persisted version of this resource's
     * owned state. Expanded resources and external observations can change independently. Format:
     * uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
         * state, including synthetic test events. available_quantity (Optional): integer or null.
         * Count of keys still for sale, expressed as a whole number because fractional quantities
         * are not supported. available_quantity.anyOf[1] (Value): integer. Count of keys still for
         * sale, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. available_quantity.anyOf[2] (Value): null. created_at (Optional): string
         * or null. When the pool was created. created_at.anyOf[1] (Value): string. When the pool
         * was created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. held_quantity (Optional): integer or null. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. held_quantity.anyOf[1] (Value): integer. Count of keys reserved for payments
         * in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. held_quantity.anyOf[2] (Value): null. issued_quantity
         * (Optional): integer or null. Count of keys assigned to licenses, expressed as a whole
         * number because fractional quantities are not supported. issued_quantity.anyOf[1]
         * (Value): integer. Count of keys assigned to licenses, expressed as a whole number
         * because fractional quantities are not supported. Format: int64. issued_quantity.anyOf[2]
         * (Value): null. license_key_pool_id (Optional): string or null. The license key pool ID.
         * license_key_pool_id.anyOf[1] (Value): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * license_key_pool_id.anyOf[2] (Value): null. low_stock_threshold (Optional): integer or
         * null. Available quantity at or below which the pool is low on stock. Null when no
         * threshold is set. low_stock_threshold.anyOf[1] (Value): integer. Available quantity at
         * or below which the pool is low on stock. Null when no threshold is set. Format: int64.
         * minimum: 1. maximum: 9007199254740991. low_stock_threshold.anyOf[2] (Value): null.
         * metadata (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. name
         * (Optional): string or null. The name of the pool. name.anyOf[1] (Value): string. The
         * name of the pool. minLength: 1. maxLength: 255. name.anyOf[2] (Value): null.
         * pending_quantity (Optional): integer or null. Count of paid units waiting for a key,
         * expressed as a whole number because fractional quantities are not supported.
         * pending_quantity.anyOf[1] (Value): integer. Count of paid units waiting for a key,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. pending_quantity.anyOf[2] (Value): null. public_validation_enabled (Optional):
         * boolean or null. Whether the pool permits validation without a credential. All keys that
         * have not been removed must have at least 16 characters.
         * public_validation_enabled.anyOf[1] (Value): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. public_validation_enabled.anyOf[2] (Value): null. removed_quantity
         * (Optional): integer or null. Count of keys withdrawn from stock, expressed as a whole
         * number because fractional quantities are not supported. removed_quantity.anyOf[1]
         * (Value): integer. Count of keys withdrawn from stock, expressed as a whole number
         * because fractional quantities are not supported. Format: int64.
         * removed_quantity.anyOf[2] (Value): null. status (Optional): string or null. Whether the
         * pool is active or archived. Value enum: "active", "archived". status.anyOf[1] (Value):
         * string. Whether the pool is active or archived. Value enum: "active", "archived".
         * status.anyOf[2] (Value): null. updated_at (Optional): string or null. When the pool's
         * version last changed. updated_at.anyOf[1] (Value): string. When the pool's version last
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
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys still for
             * sale, expressed as a whole number because fractional quantities are not supported.
             * Format: int64. anyOf[2] (Value): null.
             */
            "available_quantity"?: ((number) | (null));
            /**
             * When the pool was created. anyOf[1] (Value): string. When the pool was created.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. anyOf[1] (Value): integer. Count of keys
             * reserved for payments in progress, expressed as a whole number because fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "held_quantity"?: ((number) | (null));
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys assigned to
             * licenses, expressed as a whole number because fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "issued_quantity"?: ((number) | (null));
            /**
             * The license key pool ID. anyOf[1] (Value): string. The license key pool ID. pattern:
             * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             * anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. anyOf[1] (Value): integer. Available quantity at or below which
             * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
             * maximum: 9007199254740991. anyOf[2] (Value): null.
             */
            "low_stock_threshold"?: ((number) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The name of the pool. anyOf[1] (Value): string. The name of the pool. minLength: 1.
             * maxLength: 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. anyOf[1] (Value): integer. Count of paid
             * units waiting for a key, expressed as a whole number because fractional quantities
             * are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "pending_quantity"?: ((number) | (null));
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters. anyOf[1] (Value): boolean. Whether
             * the pool permits validation without a credential. All keys that have not been
             * removed must have at least 16 characters. anyOf[2] (Value): null.
             */
            "public_validation_enabled"?: ((boolean) | (null));
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys withdrawn
             * from stock, expressed as a whole number because fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "removed_quantity"?: ((number) | (null));
            /**
             * Whether the pool is active or archived. Value enum: "active", "archived". anyOf[1]
             * (Value): string. Whether the pool is active or archived. Value enum: "active",
             * "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "archived" | (string & {})) | (null));
            /**
             * When the pool's version last changed. anyOf[1] (Value): string. When the pool's
             * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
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
    /** Value enum: "license_key_pool.archived". */
    "event_type"?: "license_key_pool.archived";
});
export type LicenseKeyPoolCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key_pool.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key_pool.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key_pool.created";
});
/**
 * The `license_key_pool.created` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type LicenseKeyPoolCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.available_quantity (Required): integer. Count of keys
     * still for sale, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. object.created_at (Required): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count
     * of keys reserved for payments in progress, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.issued_quantity (Required): integer.
     * Count of keys assigned to licenses, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.license_key_pool_id (Required): string.
     * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
    /** Value enum: "license_key_pool.created". */
    "event_type"?: "license_key_pool.created";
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
 * The `license_key_pool.created` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LicenseKeyPoolCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.available_quantity (Required): integer. Count of keys
     * still for sale, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. object.created_at (Required): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count
     * of keys reserved for payments in progress, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.issued_quantity (Required): integer.
     * Count of keys assigned to licenses, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.license_key_pool_id (Required): string.
     * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
    /** Value enum: "license_key_pool.created". */
    "event_type"?: "license_key_pool.created";
});
/** An uploaded key represented by its display suffix. */
export type LicenseKeyPoolKey = {
    /** When the key was uploaded. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Last four characters of the uploaded key. */
    "key_last4": string;
    /**
     * The assigned license ID. Null when the key has not been issued. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN".
     */
    "license_key_id": string | null;
    /**
     * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     */
    "license_key_pool_id": string;
    /**
     * The pool key ID. pattern: ^lkpk_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkpk_01KEZF7C004XWT0EAW2ZQGG93S".
     */
    "license_key_pool_key_id": string;
    /** The disposition of the key. Value enum: "available", "held", "issued", "removed". */
    "status": "available" | "held" | "issued" | "removed" | (string & {});
};
/** The result of submitting one key for upload. */
export type LicenseKeyPoolKeyAddition = {
    /**
     * The key that was created or matched. Its pool may differ from the requested pool. An
     * uploaded key represented by its display suffix.
     */
    "license_key_pool_key": LicenseKeyPoolKey;
    /** Whether the key was added or already existed. Value enum: "created", "existing". */
    "outcome": "created" | "existing" | (string & {});
};
/** A page of `LicenseKeyPoolKey` objects. */
export type LicenseKeyPoolKeyListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * LicenseKeyPoolKey}. An uploaded key represented by its display suffix.
     */
    "data": Array<LicenseKeyPoolKey>;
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
/** The result of recalling one key. */
export type LicenseKeyPoolKeyRemoval = {
    /**
     * The matched pool key. Omitted when the selector did not match a key. An uploaded key
     * represented by its display suffix.
     */
    "license_key_pool_key"?: LicenseKeyPoolKey;
    /** The outcome for this selector. Value enum: "removed", "issued", "held", "not_found". */
    "outcome": "removed" | "issued" | "held" | "not_found" | (string & {});
};
/** A page of `LicenseKeyPool` objects. */
export type LicenseKeyPoolListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * LicenseKeyPool}. A merchant's pool of uploaded license keys.
     */
    "data": Array<LicenseKeyPool>;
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
export type LicenseKeyPoolLowStockEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key_pool.low_stock";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key_pool.low_stock";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key_pool.low_stock";
});
/**
 * The `license_key_pool.low_stock` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type LicenseKeyPoolLowStockInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_quantity (Required): integer. Count of keys still for
     * sale, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.created_at (Required): string. When the pool was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count of keys
     * reserved for payments in progress, expressed as a whole number because fractional quantities
     * are not supported. Format: int64. object.issued_quantity (Required): integer. Count of keys
     * assigned to licenses, expressed as a whole number because fractional quantities are not
     * supported. Format: int64. object.license_key_pool_id (Required): string. The license key
     * pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
    /** Value enum: "license_key_pool.low_stock". */
    "event_type"?: "license_key_pool.low_stock";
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
 * The `license_key_pool.low_stock` webhook payload for the `merchant` event source. Fields shared
 * by merchant webhook payloads.
 */
export type LicenseKeyPoolLowStockMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_quantity (Required): integer. Count of keys still for
     * sale, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.created_at (Required): string. When the pool was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count of keys
     * reserved for payments in progress, expressed as a whole number because fractional quantities
     * are not supported. Format: int64. object.issued_quantity (Required): integer. Count of keys
     * assigned to licenses, expressed as a whole number because fractional quantities are not
     * supported. Format: int64. object.license_key_pool_id (Required): string. The license key
     * pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
    /** Value enum: "license_key_pool.low_stock". */
    "event_type"?: "license_key_pool.low_stock";
});
export type LicenseKeyPoolOutOfStockEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key_pool.out_of_stock";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key_pool.out_of_stock";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key_pool.out_of_stock";
});
/**
 * The `license_key_pool.out_of_stock` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type LicenseKeyPoolOutOfStockInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_quantity (Required): integer. Count of keys still for
     * sale, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.created_at (Required): string. When the pool was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count of keys
     * reserved for payments in progress, expressed as a whole number because fractional quantities
     * are not supported. Format: int64. object.issued_quantity (Required): integer. Count of keys
     * assigned to licenses, expressed as a whole number because fractional quantities are not
     * supported. Format: int64. object.license_key_pool_id (Required): string. The license key
     * pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
    /** Value enum: "license_key_pool.out_of_stock". */
    "event_type"?: "license_key_pool.out_of_stock";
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
 * The `license_key_pool.out_of_stock` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type LicenseKeyPoolOutOfStockMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_quantity (Required): integer. Count of keys still for
     * sale, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.created_at (Required): string. When the pool was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count of keys
     * reserved for payments in progress, expressed as a whole number because fractional quantities
     * are not supported. Format: int64. object.issued_quantity (Required): integer. Count of keys
     * assigned to licenses, expressed as a whole number because fractional quantities are not
     * supported. Format: int64. object.license_key_pool_id (Required): string. The license key
     * pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
    /** Value enum: "license_key_pool.out_of_stock". */
    "event_type"?: "license_key_pool.out_of_stock";
});
/** The results of a batch recall from the pool. */
export type LicenseKeyPoolRemovals = {
    /**
     * One outcome per selector, in request order. [] (Value): {@link LicenseKeyPoolKeyRemoval}.
     * The result of recalling one key.
     */
    "removals": Array<LicenseKeyPoolKeyRemoval>;
};
/** A response containing `LicenseKeyPoolRemovals` data. */
export type LicenseKeyPoolRemovalsResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The results of a batch
     * recall from the pool.
     */
    "data": LicenseKeyPoolRemovals;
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
/** A response containing `LicenseKeyPool` data. */
export type LicenseKeyPoolResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A merchant's pool of
     * uploaded license keys.
     */
    "data": LicenseKeyPool;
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
export type LicenseKeyPoolUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_quantity"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "held_quantity"?: ((number) | (null));
            "issued_quantity"?: ((number) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "low_stock_threshold"?: ((number) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "pending_quantity"?: ((number) | (null));
            "public_validation_enabled"?: ((boolean) | (null));
            "removed_quantity"?: ((number) | (null));
            "status"?: (("active" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key_pool.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "available_quantity": number;
            "created_at": string;
            "held_quantity": number;
            "issued_quantity": number;
            "license_key_pool_id": string;
            "low_stock_threshold": number | null;
            "metadata": MetadataMap;
            "name": string;
            "pending_quantity": number;
            "public_validation_enabled": boolean;
            "removed_quantity": number;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_quantity"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "held_quantity"?: ((number) | (null));
            "issued_quantity"?: ((number) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "low_stock_threshold"?: ((number) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "pending_quantity"?: ((number) | (null));
            "public_validation_enabled"?: ((boolean) | (null));
            "removed_quantity"?: ((number) | (null));
            "status"?: (("active" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key_pool.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key_pool.updated";
});
/**
 * The `license_key_pool.updated` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type LicenseKeyPoolUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.available_quantity (Required): integer. Count of keys
     * still for sale, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. object.created_at (Required): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count
     * of keys reserved for payments in progress, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.issued_quantity (Required): integer.
     * Count of keys assigned to licenses, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.license_key_pool_id (Required): string.
     * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1. previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.available_quantity
     * (Optional): integer or null. Count of keys still for sale, expressed as a whole number
     * because fractional quantities are not supported.
     * previous_attributes.available_quantity.anyOf[1] (Value): integer. Count of keys still for
     * sale, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. previous_attributes.available_quantity.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the pool was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.held_quantity (Optional): integer or null. Count of keys reserved
     * for payments in progress, expressed as a whole number because fractional quantities are not
     * supported. previous_attributes.held_quantity.anyOf[1] (Value): integer. Count of keys
     * reserved for payments in progress, expressed as a whole number because fractional quantities
     * are not supported. Format: int64. previous_attributes.held_quantity.anyOf[2] (Value): null.
     * previous_attributes.issued_quantity (Optional): integer or null. Count of keys assigned to
     * licenses, expressed as a whole number because fractional quantities are not supported.
     * previous_attributes.issued_quantity.anyOf[1] (Value): integer. Count of keys assigned to
     * licenses, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. previous_attributes.issued_quantity.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The license key pool ID.
     * previous_attributes.license_key_pool_id.anyOf[1] (Value): string. The license key pool ID.
     * pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * previous_attributes.license_key_pool_id.anyOf[2] (Value): null.
     * previous_attributes.low_stock_threshold (Optional): integer or null. Available quantity at
     * or below which the pool is low on stock. Null when no threshold is set.
     * previous_attributes.low_stock_threshold.anyOf[1] (Value): integer. Available quantity at or
     * below which the pool is low on stock. Null when no threshold is set. Format: int64. minimum:
     * 1. maximum: 9007199254740991. previous_attributes.low_stock_threshold.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. The name of the pool. previous_attributes.name.anyOf[1] (Value): string. The
     * name of the pool. minLength: 1. maxLength: 255. previous_attributes.name.anyOf[2] (Value):
     * null. previous_attributes.pending_quantity (Optional): integer or null. Count of paid units
     * waiting for a key, expressed as a whole number because fractional quantities are not
     * supported. previous_attributes.pending_quantity.anyOf[1] (Value): integer. Count of paid
     * units waiting for a key, expressed as a whole number because fractional quantities are not
     * supported. Format: int64. previous_attributes.pending_quantity.anyOf[2] (Value): null.
     * previous_attributes.public_validation_enabled (Optional): boolean or null. Whether the pool
     * permits validation without a credential. All keys that have not been removed must have at
     * least 16 characters. previous_attributes.public_validation_enabled.anyOf[1] (Value):
     * boolean. Whether the pool permits validation without a credential. All keys that have not
     * been removed must have at least 16 characters.
     * previous_attributes.public_validation_enabled.anyOf[2] (Value): null.
     * previous_attributes.removed_quantity (Optional): integer or null. Count of keys withdrawn
     * from stock, expressed as a whole number because fractional quantities are not supported.
     * previous_attributes.removed_quantity.anyOf[1] (Value): integer. Count of keys withdrawn from
     * stock, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. previous_attributes.removed_quantity.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Whether the pool is active or
     * archived. Value enum: "active", "archived". previous_attributes.status.anyOf[1] (Value):
     * string. Whether the pool is active or archived. Value enum: "active", "archived".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the pool's version last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Persisted version of this resource's owned state. Expanded
     * resources and external observations can change independently.
     * previous_attributes.version.anyOf[1] (Value): integer. Persisted version of this resource's
     * owned state. Expanded resources and external observations can change independently. Format:
     * uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
         * state, including synthetic test events. available_quantity (Optional): integer or null.
         * Count of keys still for sale, expressed as a whole number because fractional quantities
         * are not supported. available_quantity.anyOf[1] (Value): integer. Count of keys still for
         * sale, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. available_quantity.anyOf[2] (Value): null. created_at (Optional): string
         * or null. When the pool was created. created_at.anyOf[1] (Value): string. When the pool
         * was created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. held_quantity (Optional): integer or null. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. held_quantity.anyOf[1] (Value): integer. Count of keys reserved for payments
         * in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. held_quantity.anyOf[2] (Value): null. issued_quantity
         * (Optional): integer or null. Count of keys assigned to licenses, expressed as a whole
         * number because fractional quantities are not supported. issued_quantity.anyOf[1]
         * (Value): integer. Count of keys assigned to licenses, expressed as a whole number
         * because fractional quantities are not supported. Format: int64. issued_quantity.anyOf[2]
         * (Value): null. license_key_pool_id (Optional): string or null. The license key pool ID.
         * license_key_pool_id.anyOf[1] (Value): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * license_key_pool_id.anyOf[2] (Value): null. low_stock_threshold (Optional): integer or
         * null. Available quantity at or below which the pool is low on stock. Null when no
         * threshold is set. low_stock_threshold.anyOf[1] (Value): integer. Available quantity at
         * or below which the pool is low on stock. Null when no threshold is set. Format: int64.
         * minimum: 1. maximum: 9007199254740991. low_stock_threshold.anyOf[2] (Value): null.
         * metadata (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. name
         * (Optional): string or null. The name of the pool. name.anyOf[1] (Value): string. The
         * name of the pool. minLength: 1. maxLength: 255. name.anyOf[2] (Value): null.
         * pending_quantity (Optional): integer or null. Count of paid units waiting for a key,
         * expressed as a whole number because fractional quantities are not supported.
         * pending_quantity.anyOf[1] (Value): integer. Count of paid units waiting for a key,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. pending_quantity.anyOf[2] (Value): null. public_validation_enabled (Optional):
         * boolean or null. Whether the pool permits validation without a credential. All keys that
         * have not been removed must have at least 16 characters.
         * public_validation_enabled.anyOf[1] (Value): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. public_validation_enabled.anyOf[2] (Value): null. removed_quantity
         * (Optional): integer or null. Count of keys withdrawn from stock, expressed as a whole
         * number because fractional quantities are not supported. removed_quantity.anyOf[1]
         * (Value): integer. Count of keys withdrawn from stock, expressed as a whole number
         * because fractional quantities are not supported. Format: int64.
         * removed_quantity.anyOf[2] (Value): null. status (Optional): string or null. Whether the
         * pool is active or archived. Value enum: "active", "archived". status.anyOf[1] (Value):
         * string. Whether the pool is active or archived. Value enum: "active", "archived".
         * status.anyOf[2] (Value): null. updated_at (Optional): string or null. When the pool's
         * version last changed. updated_at.anyOf[1] (Value): string. When the pool's version last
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
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys still for
             * sale, expressed as a whole number because fractional quantities are not supported.
             * Format: int64. anyOf[2] (Value): null.
             */
            "available_quantity"?: ((number) | (null));
            /**
             * When the pool was created. anyOf[1] (Value): string. When the pool was created.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. anyOf[1] (Value): integer. Count of keys
             * reserved for payments in progress, expressed as a whole number because fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "held_quantity"?: ((number) | (null));
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys assigned to
             * licenses, expressed as a whole number because fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "issued_quantity"?: ((number) | (null));
            /**
             * The license key pool ID. anyOf[1] (Value): string. The license key pool ID. pattern:
             * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             * anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. anyOf[1] (Value): integer. Available quantity at or below which
             * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
             * maximum: 9007199254740991. anyOf[2] (Value): null.
             */
            "low_stock_threshold"?: ((number) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The name of the pool. anyOf[1] (Value): string. The name of the pool. minLength: 1.
             * maxLength: 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. anyOf[1] (Value): integer. Count of paid
             * units waiting for a key, expressed as a whole number because fractional quantities
             * are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "pending_quantity"?: ((number) | (null));
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters. anyOf[1] (Value): boolean. Whether
             * the pool permits validation without a credential. All keys that have not been
             * removed must have at least 16 characters. anyOf[2] (Value): null.
             */
            "public_validation_enabled"?: ((boolean) | (null));
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys withdrawn
             * from stock, expressed as a whole number because fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "removed_quantity"?: ((number) | (null));
            /**
             * Whether the pool is active or archived. Value enum: "active", "archived". anyOf[1]
             * (Value): string. Whether the pool is active or archived. Value enum: "active",
             * "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "archived" | (string & {})) | (null));
            /**
             * When the pool's version last changed. anyOf[1] (Value): string. When the pool's
             * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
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
    /** Value enum: "license_key_pool.updated". */
    "event_type"?: "license_key_pool.updated";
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
 * The `license_key_pool.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LicenseKeyPoolUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.available_quantity (Required): integer. Count of keys
     * still for sale, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. object.created_at (Required): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count
     * of keys reserved for payments in progress, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.issued_quantity (Required): integer.
     * Count of keys assigned to licenses, expressed as a whole number because fractional
     * quantities are not supported. Format: int64. object.license_key_pool_id (Required): string.
     * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null.
     * Available quantity at or below which the pool is low on stock. Null when no threshold is
     * set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required):
     * {@link MetadataMap}. Merchant-defined key-value pairs. Caller-owned key-value data stored on
     * a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1.
     * maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for
     * a key, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. object.public_validation_enabled (Required): boolean. Whether the pool permits
     * validation without a credential. All keys that have not been removed must have at least 16
     * characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock,
     * expressed as a whole number because fractional quantities are not supported. Format: int64.
     * object.status (Required): string. Whether the pool is active or archived. Value enum:
     * "active", "archived". object.updated_at (Required): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1. previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.available_quantity
     * (Optional): integer or null. Count of keys still for sale, expressed as a whole number
     * because fractional quantities are not supported.
     * previous_attributes.available_quantity.anyOf[1] (Value): integer. Count of keys still for
     * sale, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. previous_attributes.available_quantity.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the pool was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the pool was created. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.held_quantity (Optional): integer or null. Count of keys reserved
     * for payments in progress, expressed as a whole number because fractional quantities are not
     * supported. previous_attributes.held_quantity.anyOf[1] (Value): integer. Count of keys
     * reserved for payments in progress, expressed as a whole number because fractional quantities
     * are not supported. Format: int64. previous_attributes.held_quantity.anyOf[2] (Value): null.
     * previous_attributes.issued_quantity (Optional): integer or null. Count of keys assigned to
     * licenses, expressed as a whole number because fractional quantities are not supported.
     * previous_attributes.issued_quantity.anyOf[1] (Value): integer. Count of keys assigned to
     * licenses, expressed as a whole number because fractional quantities are not supported.
     * Format: int64. previous_attributes.issued_quantity.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The license key pool ID.
     * previous_attributes.license_key_pool_id.anyOf[1] (Value): string. The license key pool ID.
     * pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * previous_attributes.license_key_pool_id.anyOf[2] (Value): null.
     * previous_attributes.low_stock_threshold (Optional): integer or null. Available quantity at
     * or below which the pool is low on stock. Null when no threshold is set.
     * previous_attributes.low_stock_threshold.anyOf[1] (Value): integer. Available quantity at or
     * below which the pool is low on stock. Null when no threshold is set. Format: int64. minimum:
     * 1. maximum: 9007199254740991. previous_attributes.low_stock_threshold.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. The name of the pool. previous_attributes.name.anyOf[1] (Value): string. The
     * name of the pool. minLength: 1. maxLength: 255. previous_attributes.name.anyOf[2] (Value):
     * null. previous_attributes.pending_quantity (Optional): integer or null. Count of paid units
     * waiting for a key, expressed as a whole number because fractional quantities are not
     * supported. previous_attributes.pending_quantity.anyOf[1] (Value): integer. Count of paid
     * units waiting for a key, expressed as a whole number because fractional quantities are not
     * supported. Format: int64. previous_attributes.pending_quantity.anyOf[2] (Value): null.
     * previous_attributes.public_validation_enabled (Optional): boolean or null. Whether the pool
     * permits validation without a credential. All keys that have not been removed must have at
     * least 16 characters. previous_attributes.public_validation_enabled.anyOf[1] (Value):
     * boolean. Whether the pool permits validation without a credential. All keys that have not
     * been removed must have at least 16 characters.
     * previous_attributes.public_validation_enabled.anyOf[2] (Value): null.
     * previous_attributes.removed_quantity (Optional): integer or null. Count of keys withdrawn
     * from stock, expressed as a whole number because fractional quantities are not supported.
     * previous_attributes.removed_quantity.anyOf[1] (Value): integer. Count of keys withdrawn from
     * stock, expressed as a whole number because fractional quantities are not supported. Format:
     * int64. previous_attributes.removed_quantity.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Whether the pool is active or
     * archived. Value enum: "active", "archived". previous_attributes.status.anyOf[1] (Value):
     * string. Whether the pool is active or archived. Value enum: "active", "archived".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the pool's version last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the pool's version last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Persisted version of this resource's owned state. Expanded
     * resources and external observations can change independently.
     * previous_attributes.version.anyOf[1] (Value): integer. Persisted version of this resource's
     * owned state. Expanded resources and external observations can change independently. Format:
     * uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Count of keys still for sale, expressed as a
         * whole number because fractional quantities are not supported. Format: int64. created_at
         * (Required): string. When the pool was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". held_quantity (Required): integer. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. issued_quantity (Required): integer. Count of keys assigned to
         * licenses, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. license_key_pool_id (Required): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * low_stock_threshold (Required): integer or null. Available quantity at or below which
         * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
         * maximum: 9007199254740991. metadata (Required): {@link MetadataMap}. Merchant-defined
         * key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string. The name of the pool. minLength: 1. maxLength: 255.
         * pending_quantity (Required): integer. Count of paid units waiting for a key, expressed
         * as a whole number because fractional quantities are not supported. Format: int64.
         * public_validation_enabled (Required): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. removed_quantity (Required): integer. Count of keys withdrawn from stock,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. status (Required): string. Whether the pool is active or archived. Value enum:
         * "active", "archived". updated_at (Required): string. When the pool's version last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /** When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "issued_quantity": number;
            /**
             * The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string;
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991.
             */
            "low_stock_threshold": number | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /** The name of the pool. minLength: 1. maxLength: 255. */
            "name": string;
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. Format: int64.
             */
            "pending_quantity": number;
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters.
             */
            "public_validation_enabled": boolean;
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. Format: int64.
             */
            "removed_quantity": number;
            /** Whether the pool is active or archived. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /**
             * When the pool's version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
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
         * state, including synthetic test events. available_quantity (Optional): integer or null.
         * Count of keys still for sale, expressed as a whole number because fractional quantities
         * are not supported. available_quantity.anyOf[1] (Value): integer. Count of keys still for
         * sale, expressed as a whole number because fractional quantities are not supported.
         * Format: int64. available_quantity.anyOf[2] (Value): null. created_at (Optional): string
         * or null. When the pool was created. created_at.anyOf[1] (Value): string. When the pool
         * was created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. held_quantity (Optional): integer or null. Count of keys reserved for
         * payments in progress, expressed as a whole number because fractional quantities are not
         * supported. held_quantity.anyOf[1] (Value): integer. Count of keys reserved for payments
         * in progress, expressed as a whole number because fractional quantities are not
         * supported. Format: int64. held_quantity.anyOf[2] (Value): null. issued_quantity
         * (Optional): integer or null. Count of keys assigned to licenses, expressed as a whole
         * number because fractional quantities are not supported. issued_quantity.anyOf[1]
         * (Value): integer. Count of keys assigned to licenses, expressed as a whole number
         * because fractional quantities are not supported. Format: int64. issued_quantity.anyOf[2]
         * (Value): null. license_key_pool_id (Optional): string or null. The license key pool ID.
         * license_key_pool_id.anyOf[1] (Value): string. The license key pool ID. pattern:
         * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
         * license_key_pool_id.anyOf[2] (Value): null. low_stock_threshold (Optional): integer or
         * null. Available quantity at or below which the pool is low on stock. Null when no
         * threshold is set. low_stock_threshold.anyOf[1] (Value): integer. Available quantity at
         * or below which the pool is low on stock. Null when no threshold is set. Format: int64.
         * minimum: 1. maximum: 9007199254740991. low_stock_threshold.anyOf[2] (Value): null.
         * metadata (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. name
         * (Optional): string or null. The name of the pool. name.anyOf[1] (Value): string. The
         * name of the pool. minLength: 1. maxLength: 255. name.anyOf[2] (Value): null.
         * pending_quantity (Optional): integer or null. Count of paid units waiting for a key,
         * expressed as a whole number because fractional quantities are not supported.
         * pending_quantity.anyOf[1] (Value): integer. Count of paid units waiting for a key,
         * expressed as a whole number because fractional quantities are not supported. Format:
         * int64. pending_quantity.anyOf[2] (Value): null. public_validation_enabled (Optional):
         * boolean or null. Whether the pool permits validation without a credential. All keys that
         * have not been removed must have at least 16 characters.
         * public_validation_enabled.anyOf[1] (Value): boolean. Whether the pool permits validation
         * without a credential. All keys that have not been removed must have at least 16
         * characters. public_validation_enabled.anyOf[2] (Value): null. removed_quantity
         * (Optional): integer or null. Count of keys withdrawn from stock, expressed as a whole
         * number because fractional quantities are not supported. removed_quantity.anyOf[1]
         * (Value): integer. Count of keys withdrawn from stock, expressed as a whole number
         * because fractional quantities are not supported. Format: int64.
         * removed_quantity.anyOf[2] (Value): null. status (Optional): string or null. Whether the
         * pool is active or archived. Value enum: "active", "archived". status.anyOf[1] (Value):
         * string. Whether the pool is active or archived. Value enum: "active", "archived".
         * status.anyOf[2] (Value): null. updated_at (Optional): string or null. When the pool's
         * version last changed. updated_at.anyOf[1] (Value): string. When the pool's version last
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
             * Count of keys still for sale, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys still for
             * sale, expressed as a whole number because fractional quantities are not supported.
             * Format: int64. anyOf[2] (Value): null.
             */
            "available_quantity"?: ((number) | (null));
            /**
             * When the pool was created. anyOf[1] (Value): string. When the pool was created.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Count of keys reserved for payments in progress, expressed as a whole number because
             * fractional quantities are not supported. anyOf[1] (Value): integer. Count of keys
             * reserved for payments in progress, expressed as a whole number because fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "held_quantity"?: ((number) | (null));
            /**
             * Count of keys assigned to licenses, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys assigned to
             * licenses, expressed as a whole number because fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "issued_quantity"?: ((number) | (null));
            /**
             * The license key pool ID. anyOf[1] (Value): string. The license key pool ID. pattern:
             * ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             * anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Available quantity at or below which the pool is low on stock. Null when no
             * threshold is set. anyOf[1] (Value): integer. Available quantity at or below which
             * the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1.
             * maximum: 9007199254740991. anyOf[2] (Value): null.
             */
            "low_stock_threshold"?: ((number) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The name of the pool. anyOf[1] (Value): string. The name of the pool. minLength: 1.
             * maxLength: 255. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Count of paid units waiting for a key, expressed as a whole number because
             * fractional quantities are not supported. anyOf[1] (Value): integer. Count of paid
             * units waiting for a key, expressed as a whole number because fractional quantities
             * are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "pending_quantity"?: ((number) | (null));
            /**
             * Whether the pool permits validation without a credential. All keys that have not
             * been removed must have at least 16 characters. anyOf[1] (Value): boolean. Whether
             * the pool permits validation without a credential. All keys that have not been
             * removed must have at least 16 characters. anyOf[2] (Value): null.
             */
            "public_validation_enabled"?: ((boolean) | (null));
            /**
             * Count of keys withdrawn from stock, expressed as a whole number because fractional
             * quantities are not supported. anyOf[1] (Value): integer. Count of keys withdrawn
             * from stock, expressed as a whole number because fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "removed_quantity"?: ((number) | (null));
            /**
             * Whether the pool is active or archived. Value enum: "active", "archived". anyOf[1]
             * (Value): string. Whether the pool is active or archived. Value enum: "active",
             * "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "archived" | (string & {})) | (null));
            /**
             * When the pool's version last changed. anyOf[1] (Value): string. When the pool's
             * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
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
    /** Value enum: "license_key_pool.updated". */
    "event_type"?: "license_key_pool.updated";
});
export type LicenseKeyPoolsCreateKeysParams = (InputValue<CreateLicenseKeyPoolKeysRequestInput>)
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
export type LicenseKeyPoolsCreateParams = (InputValue<CreateLicenseKeyPoolRequestInput>)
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
export type LicenseKeyPoolsDeleteParams = {
    /**
     * Refuse the archive if the pool version has changed. Format: uint64. minimum: 1. maximum:
     * 9007199254740991.
     */
    "expected_version"?: InputValue<number>;
    /** Set to true to remove every available key before archiving. Default: false. */
    "remove_available_keys"?: InputValue<boolean>;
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
export type LicenseKeyPoolsGetParams = DisputesAcceptParams;
export type LicenseKeyPoolsListKeysParams = {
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
     * Filter by one or more pool key statuses. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "available", "held", "issued", "removed". Value enum:
     * "available", "held", "issued", "removed". anyOf[1] (Value): Array of string. minItems: 1. []
     * enum: "available", "held", "issued", "removed". anyOf[1][] (Value): string. Value enum:
     * "available", "held", "issued", "removed". anyOf[2] (Value): string. Value enum: "available",
     * "held", "issued", "removed".
     */
    "status"?: InputValue<("available" | "held" | "issued" | "removed")
        | readonly ("available" | "held" | "issued" | "removed")[]>;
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
export type LicenseKeyPoolsListParams = {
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
     * "archived". Value enum: "active", "archived". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "active", "archived". anyOf[1][] (Value): string. Value enum: "active",
     * "archived". anyOf[2] (Value): string. Value enum: "active", "archived".
     */
    "status"?: InputValue<("active" | "archived") | readonly ("active" | "archived")[]>;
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
export type LicenseKeyPoolsRemoveKeysParams = (RemoveLicenseKeyPoolKeysRequestInput)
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
export type LicenseKeyPoolsUpdateParams = (InputValue<UpdateLicenseKeyPoolRequestInput>)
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
/** A response containing `LicenseKey` data. */
export type LicenseKeyResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A license key issued to
     * a buyer, with its display suffix.
     */
    "data": LicenseKey;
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
/** One occurrence of a cause keeping the key disabled. */
export type LicenseKeyRestriction = {
    /** When the restriction took effect. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** The dispute that restricted the key. Example: "du_01KEZF7C00DEJSF1KTXRT4BBQD". */
    "dispute_id"?: string;
    /** Whether the dispute is open or lost. Value enum: "open", "lost". */
    "dispute_status"?: "open" | "lost" | (string & {});
    /** Reason for a merchant or subscription restriction. */
    "reason"?: string;
    /** The refund that restricted the key. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". */
    "refund_id"?: string;
    /**
     * The exchange or replacement resolution that restricted the key. Example:
     * "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_id"?: string;
    /** The subscription that restricted the key. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". */
    "subscription_id"?: string;
    /**
     * What caused the restriction. Value enum: "merchant", "refund", "dispute", "subscription",
     * "payment_reversal", "return".
     */
    "type": "merchant" | "refund" | "dispute" | "subscription" | "payment_reversal" | "return" | (string & {});
};
export type LicenseKeyRestrictionPreviousAttributes = {
    /**
     * When the restriction took effect. anyOf[1] (Value): string. When the restriction took
     * effect. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "created_at"?: ((string) | (null));
    /**
     * The dispute that restricted the key. anyOf[1] (Value): string. The dispute that restricted
     * the key. Example: "du_01KEZF7C00DEJSF1KTXRT4BBQD". anyOf[2] (Value): null.
     */
    "dispute_id"?: ((string) | (null));
    /**
     * Whether the dispute is open or lost. Value enum: "open", "lost". anyOf[1] (Value): string.
     * Whether the dispute is open or lost. Value enum: "open", "lost". anyOf[2] (Value): null.
     */
    "dispute_status"?: (("open" | "lost" | (string & {})) | (null));
    /**
     * Reason for a merchant or subscription restriction. anyOf[1] (Value): string. Reason for a
     * merchant or subscription restriction. anyOf[2] (Value): null.
     */
    "reason"?: ((string) | (null));
    /**
     * The refund that restricted the key. anyOf[1] (Value): string. The refund that restricted the
     * key. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
     */
    "refund_id"?: ((string) | (null));
    /**
     * The exchange or replacement resolution that restricted the key. anyOf[1] (Value): string.
     * The exchange or replacement resolution that restricted the key. Example:
     * "retres_01KEZF7C00C7RZJN31W9SGMEQ3". anyOf[2] (Value): null.
     */
    "return_resolution_id"?: ((string) | (null));
    /**
     * The subscription that restricted the key. anyOf[1] (Value): string. The subscription that
     * restricted the key. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
     */
    "subscription_id"?: ((string) | (null));
    /**
     * What caused the restriction. Value enum: "merchant", "refund", "dispute", "subscription",
     * "payment_reversal", "return". anyOf[1] (Value): string. What caused the restriction. Value
     * enum: "merchant", "refund", "dispute", "subscription", "payment_reversal", "return".
     * anyOf[2] (Value): null.
     */
    "type"?: (("merchant" | "refund" | "dispute" | "subscription" | "payment_reversal" | "return" | (string & {}))
        | (null));
};
export type LicenseKeyUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "activation_limit"?: ((number) | (null));
            "active_activation_count"?: ((number) | (null));
            "bundle_component_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "key_last4"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_line_item_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            "unit_ordinal"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "variant_id"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "activation_limit"?: ((number) | (null));
            "active_activation_count"?: ((number) | (null));
            "bundle_component_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "key_last4"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_line_item_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            "unit_ordinal"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "variant_id"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key.updated";
});
/**
 * The `license_key.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LicenseKeyUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.activation_limit (Optional): integer or null.
     * Maximum active installations. Null when activations are unlimited.
     * previous_attributes.activation_limit.anyOf[1] (Value): integer. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * previous_attributes.activation_limit.anyOf[2] (Value): null.
     * previous_attributes.active_activation_count (Optional): integer or null. Number of currently
     * active installations. previous_attributes.active_activation_count.anyOf[1] (Value): integer.
     * Number of currently active installations. Format: int32.
     * previous_attributes.active_activation_count.anyOf[2] (Value): null.
     * previous_attributes.bundle_component_id (Optional): string or null. ID of the component in
     * the order line's bundle_components that this key was issued for. Null when the key belongs
     * to a non-bundle order line or a subscription line.
     * previous_attributes.bundle_component_id.anyOf[1] (Value): string. ID of the component in the
     * order line's bundle_components that this key was issued for. Null when the key belongs to a
     * non-bundle order line or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * previous_attributes.bundle_component_id.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the license key was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the license key was issued.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The current customer of
     * the owning order or subscription. Null when the order has no linked customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The current customer of the owning
     * order or subscription. Null when the order has no linked customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.expires_at (Optional): string or null. When the key expires. Null when
     * no expiry is set. previous_attributes.expires_at.anyOf[1] (Value): string. When the key
     * expires. Null when no expiry is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.key_last4
     * (Optional): string or null. Last four characters of the assigned key. Null when the key is
     * awaiting assignment. previous_attributes.key_last4.anyOf[1] (Value): string. Last four
     * characters of the assigned key. Null when the key is awaiting assignment.
     * previous_attributes.key_last4.anyOf[2] (Value): null. previous_attributes.license_key_id
     * (Optional): string or null. Unique license key ID with the lk_ prefix.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. Unique license key ID with the
     * lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * previous_attributes.license_key_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The source pool ID. Null
     * when the key is generated. previous_attributes.license_key_pool_id.anyOf[1] (Value): string.
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". previous_attributes.license_key_pool_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. previous_attributes.order_id.anyOf[1] (Value): string.
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_line_item_id
     * (Optional): string or null. The owning order line. Null when the key belongs to a
     * subscription line. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The
     * owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". previous_attributes.order_line_item_id.anyOf[2] (Value):
     * null. previous_attributes.product_id (Optional): string or null. The product ID. For a
     * bundle key, this identifies the component's product. previous_attributes.product_id.anyOf[1]
     * (Value): string. The product ID. For a bundle key, this identifies the component's product.
     * Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2] (Value):
     * null. previous_attributes.restrictions (Optional): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes} or null. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1] (Value): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1][] (Value): {@link
     * LicenseKeyRestrictionPreviousAttributes}. previous_attributes.restrictions.anyOf[2] (Value):
     * null. previous_attributes.source (Optional): string or null. How the key was supplied. Value
     * enum: "generated", "pool". previous_attributes.source.anyOf[1] (Value): string. How the key
     * was supplied. Value enum: "generated", "pool". previous_attributes.source.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the key is usable. Expiry takes
     * effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The owning subscription. Null when the key belongs to an order
     * line. previous_attributes.subscription_id.anyOf[1] (Value): string. The owning subscription.
     * Null when the key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_line_item_id (Optional): string or null. The owning
     * subscription line. Null when the key belongs to an order line.
     * previous_attributes.subscription_line_item_id.anyOf[1] (Value): string. The owning
     * subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA". previous_attributes.subscription_line_item_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "disable",
     * "reinstate". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.unit_ordinal (Optional): integer or null. The key's position on the
     * owning line, starting at 1. For a bundle line, keys are numbered in bundle_components order.
     * Use bundle_component_id to identify the component. previous_attributes.unit_ordinal.anyOf[1]
     * (Value): integer. The key's position on the owning line, starting at 1. For a bundle line,
     * keys are numbered in bundle_components order. Use bundle_component_id to identify the
     * component. Format: int32. previous_attributes.unit_ordinal.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the license key version last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the license key
     * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.variant_id
     * (Optional): string or null. The product variant ID. For a bundle key, this identifies the
     * component's variant. previous_attributes.variant_id.anyOf[1] (Value): string. The product
     * variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes.variant_id.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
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
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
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
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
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
         * state, including synthetic test events. activation_limit (Optional): integer or null.
         * Maximum active installations. Null when activations are unlimited.
         * activation_limit.anyOf[1] (Value): integer. Maximum active installations. Null when
         * activations are unlimited. Format: int32. activation_limit.anyOf[2] (Value): null.
         * active_activation_count (Optional): integer or null. Number of currently active
         * installations. active_activation_count.anyOf[1] (Value): integer. Number of currently
         * active installations. Format: int32. active_activation_count.anyOf[2] (Value): null.
         * bundle_component_id (Optional): string or null. ID of the component in the order line's
         * bundle_components that this key was issued for. Null when the key belongs to a
         * non-bundle order line or a subscription line. bundle_component_id.anyOf[1] (Value):
         * string. ID of the component in the order line's bundle_components that this key was
         * issued for. Null when the key belongs to a non-bundle order line or a subscription line.
         * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". bundle_component_id.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the license key was issued.
         * created_at.anyOf[1] (Value): string. When the license key was issued. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer (Optional):
         * {@link ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. customer_id.anyOf[1] (Value): string. The current customer of the owning order
         * or subscription. Null when the order has no linked customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. When the key expires. Null when no expiry is set.
         * expires_at.anyOf[1] (Value): string. When the key expires. Null when no expiry is set.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * key_last4 (Optional): string or null. Last four characters of the assigned key. Null
         * when the key is awaiting assignment. key_last4.anyOf[1] (Value): string. Last four
         * characters of the assigned key. Null when the key is awaiting assignment.
         * key_last4.anyOf[2] (Value): null. license_key_id (Optional): string or null. Unique
         * license key ID with the lk_ prefix. license_key_id.anyOf[1] (Value): string. Unique
         * license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
         * license_key_id.anyOf[2] (Value): null. license_key_pool_id (Optional): string or null.
         * The source pool ID. Null when the key is generated. license_key_pool_id.anyOf[1]
         * (Value): string. The source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". license_key_pool_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
         * order.anyOf[2] (Value): null. order_id (Optional): string or null. The owning order or
         * the order that started the subscription. Null when a subscription has no starting order.
         * order_id.anyOf[1] (Value): string. The owning order or the order that started the
         * subscription. Null when a subscription has no starting order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The owning order line. Null when the key belongs to a
         * subscription line. order_line_item_id.anyOf[1] (Value): string. The owning order line.
         * Null when the key belongs to a subscription line. Example:
         * "li_01KEZF7C008YPRCK7VDKTGWR31". order_line_item_id.anyOf[2] (Value): null. product_id
         * (Optional): string or null. The product ID. For a bundle key, this identifies the
         * component's product. product_id.anyOf[1] (Value): string. The product ID. For a bundle
         * key, this identifies the component's product. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. restrictions
         * (Optional): Array of {@link LicenseKeyRestrictionPreviousAttributes} or null.
         * Restrictions currently in force. restrictions.anyOf[1] (Value): Array of {@link
         * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
         * restrictions.anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}.
         * restrictions.anyOf[2] (Value): null. source (Optional): string or null. How the key was
         * supplied. Value enum: "generated", "pool". source.anyOf[1] (Value): string. How the key
         * was supplied. Value enum: "generated", "pool". source.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the key is usable. Expiry takes effect at
         * expires_at. Value enum: "pending", "active", "disabled", "expired". status.anyOf[1]
         * (Value): string. Whether the key is usable. Expiry takes effect at expires_at. Value
         * enum: "pending", "active", "disabled", "expired". status.anyOf[2] (Value): null.
         * subscription_id (Optional): string or null. The owning subscription. Null when the key
         * belongs to an order line. subscription_id.anyOf[1] (Value): string. The owning
         * subscription. Null when the key belongs to an order line. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_line_item_id (Optional): string or null. The owning subscription line. Null
         * when the key belongs to an order line. subscription_line_item_id.anyOf[1] (Value):
         * string. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". subscription_line_item_id.anyOf[2] (Value):
         * null. supported_actions (Optional): Array of string or null. Lifecycle actions currently
         * available for this key. [] enum: "disable", "reinstate". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions currently available for this key. [] enum:
         * "disable", "reinstate". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "disable", "reinstate". supported_actions.anyOf[2] (Value): null. unit_ordinal
         * (Optional): integer or null. The key's position on the owning line, starting at 1. For a
         * bundle line, keys are numbered in bundle_components order. Use bundle_component_id to
         * identify the component. unit_ordinal.anyOf[1] (Value): integer. The key's position on
         * the owning line, starting at 1. For a bundle line, keys are numbered in
         * bundle_components order. Use bundle_component_id to identify the component. Format:
         * int32. unit_ordinal.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the license key version last changed. updated_at.anyOf[1] (Value): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. variant_id (Optional): string or null. The product
         * variant ID. For a bundle key, this identifies the component's variant.
         * variant_id.anyOf[1] (Value): string. The product variant ID. For a bundle key, this
         * identifies the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * version of this resource's owned state. Expanded resources and external observations can
         * change independently. version.anyOf[1] (Value): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Maximum active installations. Null when activations are unlimited. anyOf[1] (Value):
             * integer. Maximum active installations. Null when activations are unlimited. Format:
             * int32. anyOf[2] (Value): null.
             */
            "activation_limit"?: ((number) | (null));
            /**
             * Number of currently active installations. anyOf[1] (Value): integer. Number of
             * currently active installations. Format: int32. anyOf[2] (Value): null.
             */
            "active_activation_count"?: ((number) | (null));
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * anyOf[1] (Value): string. ID of the component in the order line's bundle_components
             * that this key was issued for. Null when the key belongs to a non-bundle order line
             * or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". anyOf[2]
             * (Value): null.
             */
            "bundle_component_id"?: ((string) | (null));
            /**
             * When the license key was issued. anyOf[1] (Value): string. When the license key was
             * issued. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. anyOf[1] (Value): string. The current customer of the owning order
             * or subscription. Null when the order has no linked customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When the key expires. Null when no expiry is set. anyOf[1] (Value): string. When the
             * key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             * anyOf[1] (Value): string. Last four characters of the assigned key. Null when the
             * key is awaiting assignment. anyOf[2] (Value): null.
             */
            "key_last4"?: ((string) | (null));
            /**
             * Unique license key ID with the lk_ prefix. anyOf[1] (Value): string. Unique license
             * key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2]
             * (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The source pool ID. Null when the key is generated. anyOf[1] (Value): string. The
             * source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. anyOf[1] (Value): string. The owning order or
             * the order that started the subscription. Null when a subscription has no starting
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The owning order line. Null when the key belongs to a subscription line. anyOf[1]
             * (Value): string. The owning order line. Null when the key belongs to a subscription
             * line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The product ID. For a bundle key, this identifies the component's product. anyOf[1]
             * (Value): string. The product ID. For a bundle key, this identifies the component's
             * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
             */
            "product_id"?: ((string) | (null));
            /**
             * Restrictions currently in force. anyOf[1] (Value): Array of {@link
             * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
             * anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            /**
             * How the key was supplied. Value enum: "generated", "pool". anyOf[1] (Value): string.
             * How the key was supplied. Value enum: "generated", "pool". anyOf[2] (Value): null.
             */
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired". anyOf[1] (Value): string. Whether the key is
             * usable. Expiry takes effect at expires_at. Value enum: "pending", "active",
             * "disabled", "expired". anyOf[2] (Value): null.
             */
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            /**
             * The owning subscription. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription. Null when the key belongs to an order
             * line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * The owning subscription line. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription line. Null when the key belongs to an order
             * line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". anyOf[2] (Value): null.
             */
            "subscription_line_item_id"?: ((string) | (null));
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * anyOf[1] (Value): Array of string. Lifecycle actions currently available for this
             * key. [] enum: "disable", "reinstate". anyOf[1][] (Value): string. Value enum:
             * "disable", "reinstate". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. anyOf[1] (Value): integer. The key's position on the owning line,
             * starting at 1. For a bundle line, keys are numbered in bundle_components order. Use
             * bundle_component_id to identify the component. Format: int32. anyOf[2] (Value):
             * null.
             */
            "unit_ordinal"?: ((number) | (null));
            /**
             * When the license key version last changed. anyOf[1] (Value): string. When the
             * license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * anyOf[1] (Value): string. The product variant ID. For a bundle key, this identifies
             * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2]
             * (Value): null.
             */
            "variant_id"?: ((string) | (null));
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
    /** Value enum: "license_key.updated". */
    "event_type"?: "license_key.updated";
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
 * The `license_key.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LicenseKeyUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.activation_limit (Optional): integer or null.
     * Maximum active installations. Null when activations are unlimited.
     * previous_attributes.activation_limit.anyOf[1] (Value): integer. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * previous_attributes.activation_limit.anyOf[2] (Value): null.
     * previous_attributes.active_activation_count (Optional): integer or null. Number of currently
     * active installations. previous_attributes.active_activation_count.anyOf[1] (Value): integer.
     * Number of currently active installations. Format: int32.
     * previous_attributes.active_activation_count.anyOf[2] (Value): null.
     * previous_attributes.bundle_component_id (Optional): string or null. ID of the component in
     * the order line's bundle_components that this key was issued for. Null when the key belongs
     * to a non-bundle order line or a subscription line.
     * previous_attributes.bundle_component_id.anyOf[1] (Value): string. ID of the component in the
     * order line's bundle_components that this key was issued for. Null when the key belongs to a
     * non-bundle order line or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * previous_attributes.bundle_component_id.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the license key was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the license key was issued.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The current customer of
     * the owning order or subscription. Null when the order has no linked customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The current customer of the owning
     * order or subscription. Null when the order has no linked customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.expires_at (Optional): string or null. When the key expires. Null when
     * no expiry is set. previous_attributes.expires_at.anyOf[1] (Value): string. When the key
     * expires. Null when no expiry is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.key_last4
     * (Optional): string or null. Last four characters of the assigned key. Null when the key is
     * awaiting assignment. previous_attributes.key_last4.anyOf[1] (Value): string. Last four
     * characters of the assigned key. Null when the key is awaiting assignment.
     * previous_attributes.key_last4.anyOf[2] (Value): null. previous_attributes.license_key_id
     * (Optional): string or null. Unique license key ID with the lk_ prefix.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. Unique license key ID with the
     * lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * previous_attributes.license_key_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The source pool ID. Null
     * when the key is generated. previous_attributes.license_key_pool_id.anyOf[1] (Value): string.
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". previous_attributes.license_key_pool_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. previous_attributes.order_id.anyOf[1] (Value): string.
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_line_item_id
     * (Optional): string or null. The owning order line. Null when the key belongs to a
     * subscription line. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The
     * owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". previous_attributes.order_line_item_id.anyOf[2] (Value):
     * null. previous_attributes.product_id (Optional): string or null. The product ID. For a
     * bundle key, this identifies the component's product. previous_attributes.product_id.anyOf[1]
     * (Value): string. The product ID. For a bundle key, this identifies the component's product.
     * Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2] (Value):
     * null. previous_attributes.restrictions (Optional): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes} or null. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1] (Value): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1][] (Value): {@link
     * LicenseKeyRestrictionPreviousAttributes}. previous_attributes.restrictions.anyOf[2] (Value):
     * null. previous_attributes.source (Optional): string or null. How the key was supplied. Value
     * enum: "generated", "pool". previous_attributes.source.anyOf[1] (Value): string. How the key
     * was supplied. Value enum: "generated", "pool". previous_attributes.source.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the key is usable. Expiry takes
     * effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The owning subscription. Null when the key belongs to an order
     * line. previous_attributes.subscription_id.anyOf[1] (Value): string. The owning subscription.
     * Null when the key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_line_item_id (Optional): string or null. The owning
     * subscription line. Null when the key belongs to an order line.
     * previous_attributes.subscription_line_item_id.anyOf[1] (Value): string. The owning
     * subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA". previous_attributes.subscription_line_item_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "disable",
     * "reinstate". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.unit_ordinal (Optional): integer or null. The key's position on the
     * owning line, starting at 1. For a bundle line, keys are numbered in bundle_components order.
     * Use bundle_component_id to identify the component. previous_attributes.unit_ordinal.anyOf[1]
     * (Value): integer. The key's position on the owning line, starting at 1. For a bundle line,
     * keys are numbered in bundle_components order. Use bundle_component_id to identify the
     * component. Format: int32. previous_attributes.unit_ordinal.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the license key version last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the license key
     * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.variant_id
     * (Optional): string or null. The product variant ID. For a bundle key, this identifies the
     * component's variant. previous_attributes.variant_id.anyOf[1] (Value): string. The product
     * variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes.variant_id.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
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
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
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
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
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
         * state, including synthetic test events. activation_limit (Optional): integer or null.
         * Maximum active installations. Null when activations are unlimited.
         * activation_limit.anyOf[1] (Value): integer. Maximum active installations. Null when
         * activations are unlimited. Format: int32. activation_limit.anyOf[2] (Value): null.
         * active_activation_count (Optional): integer or null. Number of currently active
         * installations. active_activation_count.anyOf[1] (Value): integer. Number of currently
         * active installations. Format: int32. active_activation_count.anyOf[2] (Value): null.
         * bundle_component_id (Optional): string or null. ID of the component in the order line's
         * bundle_components that this key was issued for. Null when the key belongs to a
         * non-bundle order line or a subscription line. bundle_component_id.anyOf[1] (Value):
         * string. ID of the component in the order line's bundle_components that this key was
         * issued for. Null when the key belongs to a non-bundle order line or a subscription line.
         * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". bundle_component_id.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the license key was issued.
         * created_at.anyOf[1] (Value): string. When the license key was issued. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer (Optional):
         * {@link ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. customer_id.anyOf[1] (Value): string. The current customer of the owning order
         * or subscription. Null when the order has no linked customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. When the key expires. Null when no expiry is set.
         * expires_at.anyOf[1] (Value): string. When the key expires. Null when no expiry is set.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * key_last4 (Optional): string or null. Last four characters of the assigned key. Null
         * when the key is awaiting assignment. key_last4.anyOf[1] (Value): string. Last four
         * characters of the assigned key. Null when the key is awaiting assignment.
         * key_last4.anyOf[2] (Value): null. license_key_id (Optional): string or null. Unique
         * license key ID with the lk_ prefix. license_key_id.anyOf[1] (Value): string. Unique
         * license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
         * license_key_id.anyOf[2] (Value): null. license_key_pool_id (Optional): string or null.
         * The source pool ID. Null when the key is generated. license_key_pool_id.anyOf[1]
         * (Value): string. The source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". license_key_pool_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
         * order.anyOf[2] (Value): null. order_id (Optional): string or null. The owning order or
         * the order that started the subscription. Null when a subscription has no starting order.
         * order_id.anyOf[1] (Value): string. The owning order or the order that started the
         * subscription. Null when a subscription has no starting order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The owning order line. Null when the key belongs to a
         * subscription line. order_line_item_id.anyOf[1] (Value): string. The owning order line.
         * Null when the key belongs to a subscription line. Example:
         * "li_01KEZF7C008YPRCK7VDKTGWR31". order_line_item_id.anyOf[2] (Value): null. product_id
         * (Optional): string or null. The product ID. For a bundle key, this identifies the
         * component's product. product_id.anyOf[1] (Value): string. The product ID. For a bundle
         * key, this identifies the component's product. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. restrictions
         * (Optional): Array of {@link LicenseKeyRestrictionPreviousAttributes} or null.
         * Restrictions currently in force. restrictions.anyOf[1] (Value): Array of {@link
         * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
         * restrictions.anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}.
         * restrictions.anyOf[2] (Value): null. source (Optional): string or null. How the key was
         * supplied. Value enum: "generated", "pool". source.anyOf[1] (Value): string. How the key
         * was supplied. Value enum: "generated", "pool". source.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the key is usable. Expiry takes effect at
         * expires_at. Value enum: "pending", "active", "disabled", "expired". status.anyOf[1]
         * (Value): string. Whether the key is usable. Expiry takes effect at expires_at. Value
         * enum: "pending", "active", "disabled", "expired". status.anyOf[2] (Value): null.
         * subscription_id (Optional): string or null. The owning subscription. Null when the key
         * belongs to an order line. subscription_id.anyOf[1] (Value): string. The owning
         * subscription. Null when the key belongs to an order line. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_line_item_id (Optional): string or null. The owning subscription line. Null
         * when the key belongs to an order line. subscription_line_item_id.anyOf[1] (Value):
         * string. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". subscription_line_item_id.anyOf[2] (Value):
         * null. supported_actions (Optional): Array of string or null. Lifecycle actions currently
         * available for this key. [] enum: "disable", "reinstate". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions currently available for this key. [] enum:
         * "disable", "reinstate". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "disable", "reinstate". supported_actions.anyOf[2] (Value): null. unit_ordinal
         * (Optional): integer or null. The key's position on the owning line, starting at 1. For a
         * bundle line, keys are numbered in bundle_components order. Use bundle_component_id to
         * identify the component. unit_ordinal.anyOf[1] (Value): integer. The key's position on
         * the owning line, starting at 1. For a bundle line, keys are numbered in
         * bundle_components order. Use bundle_component_id to identify the component. Format:
         * int32. unit_ordinal.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the license key version last changed. updated_at.anyOf[1] (Value): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. variant_id (Optional): string or null. The product
         * variant ID. For a bundle key, this identifies the component's variant.
         * variant_id.anyOf[1] (Value): string. The product variant ID. For a bundle key, this
         * identifies the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * version of this resource's owned state. Expanded resources and external observations can
         * change independently. version.anyOf[1] (Value): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Maximum active installations. Null when activations are unlimited. anyOf[1] (Value):
             * integer. Maximum active installations. Null when activations are unlimited. Format:
             * int32. anyOf[2] (Value): null.
             */
            "activation_limit"?: ((number) | (null));
            /**
             * Number of currently active installations. anyOf[1] (Value): integer. Number of
             * currently active installations. Format: int32. anyOf[2] (Value): null.
             */
            "active_activation_count"?: ((number) | (null));
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * anyOf[1] (Value): string. ID of the component in the order line's bundle_components
             * that this key was issued for. Null when the key belongs to a non-bundle order line
             * or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". anyOf[2]
             * (Value): null.
             */
            "bundle_component_id"?: ((string) | (null));
            /**
             * When the license key was issued. anyOf[1] (Value): string. When the license key was
             * issued. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. anyOf[1] (Value): string. The current customer of the owning order
             * or subscription. Null when the order has no linked customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When the key expires. Null when no expiry is set. anyOf[1] (Value): string. When the
             * key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             * anyOf[1] (Value): string. Last four characters of the assigned key. Null when the
             * key is awaiting assignment. anyOf[2] (Value): null.
             */
            "key_last4"?: ((string) | (null));
            /**
             * Unique license key ID with the lk_ prefix. anyOf[1] (Value): string. Unique license
             * key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2]
             * (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The source pool ID. Null when the key is generated. anyOf[1] (Value): string. The
             * source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. anyOf[1] (Value): string. The owning order or
             * the order that started the subscription. Null when a subscription has no starting
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The owning order line. Null when the key belongs to a subscription line. anyOf[1]
             * (Value): string. The owning order line. Null when the key belongs to a subscription
             * line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The product ID. For a bundle key, this identifies the component's product. anyOf[1]
             * (Value): string. The product ID. For a bundle key, this identifies the component's
             * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
             */
            "product_id"?: ((string) | (null));
            /**
             * Restrictions currently in force. anyOf[1] (Value): Array of {@link
             * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
             * anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            /**
             * How the key was supplied. Value enum: "generated", "pool". anyOf[1] (Value): string.
             * How the key was supplied. Value enum: "generated", "pool". anyOf[2] (Value): null.
             */
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired". anyOf[1] (Value): string. Whether the key is
             * usable. Expiry takes effect at expires_at. Value enum: "pending", "active",
             * "disabled", "expired". anyOf[2] (Value): null.
             */
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            /**
             * The owning subscription. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription. Null when the key belongs to an order
             * line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * The owning subscription line. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription line. Null when the key belongs to an order
             * line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". anyOf[2] (Value): null.
             */
            "subscription_line_item_id"?: ((string) | (null));
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * anyOf[1] (Value): Array of string. Lifecycle actions currently available for this
             * key. [] enum: "disable", "reinstate". anyOf[1][] (Value): string. Value enum:
             * "disable", "reinstate". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. anyOf[1] (Value): integer. The key's position on the owning line,
             * starting at 1. For a bundle line, keys are numbered in bundle_components order. Use
             * bundle_component_id to identify the component. Format: int32. anyOf[2] (Value):
             * null.
             */
            "unit_ordinal"?: ((number) | (null));
            /**
             * When the license key version last changed. anyOf[1] (Value): string. When the
             * license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * anyOf[1] (Value): string. The product variant ID. For a bundle key, this identifies
             * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2]
             * (Value): null.
             */
            "variant_id"?: ((string) | (null));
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
    /** Value enum: "license_key.updated". */
    "event_type"?: "license_key.updated";
});
/** The result of checking a license key. */
export type LicenseKeyValidation = {
    /**
     * Maximum active installations for the matched key. Null when unlimited. Omitted when no key
     * matches. Format: int32.
     */
    "activation_limit"?: number | null;
    /** The number of active installations for the matched key, when found. Format: int32. */
    "active_activation_count"?: number;
    /**
     * The expiry of the matched key. Null when the key has no expiry. Omitted when no key matches.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expires_at"?: string | null;
    /**
     * Why the key or activation could not be used. Value enum: "not_found", "disabled", "expired",
     * "activation_not_found".
     */
    "invalid_reason"?: "not_found" | "disabled" | "expired" | "activation_not_found" | (string & {});
    /** Whether the key and any supplied activation are active. */
    "is_valid": boolean;
    /**
     * The active installation when the request supplied its ID and it belongs to this key. A
     * top-level child of a license key representing an installation.
     */
    "license_key_activation"?: LicenseKeyActivation;
    /** The matched license key ID, when found. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
    "license_key_id"?: string;
    /**
     * The listed product that the key belongs to, when found. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id"?: string;
    /**
     * The effective status of the matched key, when found. Value enum: "pending", "active",
     * "disabled", "expired".
     */
    "status"?: "pending" | "active" | "disabled" | "expired" | (string & {});
    /**
     * The variant that the key belongs to, when found. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id"?: string;
};
/** A response containing `LicenseKeyValidation` data. */
export type LicenseKeyValidationResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The result of checking a
     * license key.
     */
    "data": LicenseKeyValidation;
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
/** The request body for: Reinstate a license key; Rotate a license key. */
export type LicenseKeyVersionRequestInput = {
    /**
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
};
/** A merchant license key with its full credential when available to the caller. */
export type LicenseKeyWithKey = {
    /** Maximum active installations. Null when activations are unlimited. Format: int32. */
    "activation_limit": number | null;
    /** Number of currently active installations. Format: int32. */
    "active_activation_count": number;
    /** When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Customer summary when requested with expand=customer. Null when the key has no customer.
     * Omitted when no customer expansion is requested. A customer's summary fields, returned in
     * place of a customer ID when the customer is expanded.
     */
    "customer"?: ExpandedCustomerSummary;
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
     * The full key. Omitted when another credential replays the request, the recovery window has
     * ended, or a rotation is replayed after the resource version changed.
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
     * Order summary when requested with expand=order. Null when the key has no order. Omitted when
     * no order expansion is requested. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     */
    "order"?: ExpandedOrderSummary;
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
    /** The product ID. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". */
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
    /** The unit of the owning line, starting at 1. Format: int32. */
    "unit_ordinal": number;
    /**
     * When the license key version last changed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
    /** The product variant ID. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". */
    "variant_id": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A response containing `LicenseKeyWithKey` data. */
export type LicenseKeyWithKeyResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A merchant license key
     * with its full credential when available to the caller.
     */
    "data": LicenseKeyWithKey;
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
export type LicenseKeysDisableParams = (InputValue<DisableLicenseKeyRequestInput>);
export type LicenseKeysGetParams = {
    /**
     * Include related objects in the response. Supported expansions: customer, order. Include the
     * order or customer summary. Limits: at most 10 unique expand paths per request. [] enum:
     * "customer", "order". Value enum: "customer", "order". anyOf[1] (Value): Array of string. []
     * enum: "customer", "order". anyOf[1][] (Value): string. Value enum: "customer", "order".
     * anyOf[2] (Value): string. Value enum: "customer", "order".
     */
    "expand"?: InputValue<("customer" | "order") | readonly ("customer" | "order")[]>;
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
export type LicenseKeysListParams = {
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
     * Exact order ID, including the starting order of a subscription key. pattern:
     * ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: InputValue<string>;
    /**
     * Exact customer ID of the owning order or subscription. pattern:
     * ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
    /**
     * Exact subscription ID. pattern: ^sub_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id"?: InputValue<string>;
    /**
     * Exact product ID. pattern: ^prod_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id"?: InputValue<string>;
    /**
     * Exact variant ID. pattern: ^var_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id"?: InputValue<string>;
    /**
     * Exact license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     */
    "license_key_pool_id"?: InputValue<string>;
    /**
     * Exact buyer or customer email. Ignores case and surrounding whitespace in stored addresses,
     * with accents preserved. Send one bare email address. Format: email. Example:
     * "buyer@example.com".
     */
    "email"?: InputValue<string>;
    /**
     * Filter by effective license key status. An active key past its expiry matches expired.
     * Values are trimmed and deduplicated in first-seen order; empty or unknown entries are
     * rejected. Values within this filter are ORed; separate filters are ANDed. [] enum:
     * "pending", "active", "disabled", "expired". Value enum: "pending", "active", "disabled",
     * "expired". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "pending", "active",
     * "disabled", "expired". anyOf[1][] (Value): string. Value enum: "pending", "active",
     * "disabled", "expired". anyOf[2] (Value): string. Value enum: "pending", "active",
     * "disabled", "expired".
     */
    "status"?: InputValue<("pending" | "active" | "disabled" | "expired")
        | readonly ("pending" | "active" | "disabled" | "expired")[]>;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /**
     * Include related objects in the response. Supported expansions: customer, order. Include the
     * requested related resources using scoped batch reads for this page. Each relationship
     * requires its existing target read scopes. Expansion changes the representation without
     * changing pagination tokens. Limits: at most 10 unique expand paths per request. Checkout
     * session credentials cannot use expand on this route. [] enum: "customer", "order". Value
     * enum: "customer", "order". anyOf[1] (Value): Array of string. [] enum: "customer", "order".
     * anyOf[1][] (Value): string. Value enum: "customer", "order". anyOf[2] (Value): string. Value
     * enum: "customer", "order".
     */
    "expand"?: InputValue<("customer" | "order") | readonly ("customer" | "order")[]>;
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
export type LicenseKeysLookupParams = (InputValue<LookupLicenseKeyRequestInput>)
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
export type LicenseKeysReinstateParams = (InputValue<LicenseKeyVersionRequestInput>);
export type LicenseKeysResendParams = (InputValue<ResendLicenseKeyRequestInput>);
export type LicenseKeysRevealParams = (InputValue<RevealLicenseKeyRequestInput>);
export type LicenseKeysRotateKeyParams = LicenseKeysReinstateParams;
export type LicenseKeysUpdateParams = (UpdateLicenseKeyRequestInput);
export type LicenseKeysValidateParams = (InputValue<ValidateLicenseKeyRequestInput>);
/**
 * Where a line item ships or is fulfilled from: a fixed location, inventory routing, or the origin
 * of the fulfillment method.
 */
export type LineItemFulfillmentOriginRequest = {
    /**
     * ID of the location the item ships from. Required for `fixed_location`; not accepted for
     * other policies. minLength: 1. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: string;
    /**
     * How Flint picks the location the item ships from. Value enum: "fixed_location",
     * "inventory_routing", "method_origin".
     */
    "origin_policy_type": "fixed_location" | "inventory_routing" | "method_origin" | (string & {});
};
