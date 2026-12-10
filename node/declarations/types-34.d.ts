import type { InputValue } from '../runtime.js';
import type { DisputesAcceptParams } from './types-27.js';
import type {
    UpdateInventoryAllocationPolicyRequestInput,
    UpdateInventoryCountRequestInput,
    UpdateInventoryItemRequestInput,
    UpdateInventoryLevelRequestInput
} from './types-82.js';
import type { MetadataMap, MerchantWebhookEnvelope, MetadataRequestInput } from './types-48.js';
import type { ResponseMeta } from './types-68.js';
import type { InventoryAllocationConfigurationValue, InventoryAllocationPoliciesDeleteParams } from './types-33.js';
import type {
    InventoryRoutingSource,
    InventoryRoutingSourcePreviousAttributes,
    InventorySourceSystem,
    InventorySourceSystemPreviousAttributes
} from './types-36.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { ApplyInventoryCountRequestInput } from './types-0.js';
import type { CancelInventoryCountRequestInput } from './types-5.js';
import type { CreateInventoryCountRequestInput, CreateInventoryItemRequestInput } from './types-11.js';
import type { BackorderPolicy, BackorderPolicyPreviousAttributes } from './types-1.js';
import type { ResourceReference } from './types-67.js';
export type InventoryAllocationPoliciesGetRevisionParams = DisputesAcceptParams;
export type InventoryAllocationPoliciesListParams = {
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
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /** Search allocation policy ID, external reference ID, or name. maxLength: 255. */
    "query"?: InputValue<string>;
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
export type InventoryAllocationPoliciesListRevisionsParams = {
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
    /** Sort direction. Defaults to desc. Default: "desc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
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
export type InventoryAllocationPoliciesUpdateParams = (InputValue<UpdateInventoryAllocationPolicyRequestInput>)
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
/** Named, version-fenced rules that decide which Locations serve demand and in what order. */
export type InventoryAllocationPolicy = {
    /**
     * Routing rules: ranked groups of Locations, whether demand can be split, and the most
     * Locations one assignment may use. location_groups (Required): Array of {@link
     * InventoryAllocationPolicyLocation}. Locations ranked into priority groups. Routing prefers
     * the lowest group priority, then the lowest location ID. minItems: 1. maxItems: 25.
     * location_groups[] (Value): {@link InventoryAllocationPolicyLocation}. A Location in an
     * inventory allocation policy and the priority group it belongs to.
     * maximum_locations_per_assignment (Required): integer. Upper bound on how many Locations one
     * assignment may use. Defaults to 1 for single_location and 10 for split_when_required.
     * single_location requires 1 when sent. Format: int32. minimum: 1. maximum: 10.
     * splitting_behavior (Required): string. single_location fails rather than splitting demand
     * across Locations; split_when_required allows a split when no single Location can serve the
     * whole request. Value enum: "single_location", "split_when_required". within_group_order
     * (Required): string. Tie-break inside a priority group. Ascending location ID keeps
     * assignments reproducible. Value enum: "location_id_ascending".
     */
    "configuration": {
        /**
         * Locations ranked into priority groups. Routing prefers the lowest group priority, then
         * the lowest location ID. minItems: 1. maxItems: 25. [] (Value): {@link
         * InventoryAllocationPolicyLocation}. A Location in an inventory allocation policy and the
         * priority group it belongs to.
         */
        "location_groups": Array<InventoryAllocationPolicyLocation>;
        /**
         * Upper bound on how many Locations one assignment may use. Defaults to 1 for
         * single_location and 10 for split_when_required. single_location requires 1 when sent.
         * Format: int32. minimum: 1. maximum: 10.
         */
        "maximum_locations_per_assignment": number;
        /**
         * single_location fails rather than splitting demand across Locations; split_when_required
         * allows a split when no single Location can serve the whole request. Value enum:
         * "single_location", "split_when_required".
         */
        "splitting_behavior": "single_location" | "split_when_required" | (string & {});
        /**
         * Tie-break inside a priority group. Ascending location ID keeps assignments reproducible.
         * Value enum: "location_id_ascending".
         */
        "within_group_order": "location_id_ascending" | (string & {});
    };
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The immutable revision containing this policy's current routing configuration. Replacing
     * configuration publishes a new revision; other policy edits keep this ID. Example:
     * "invpv_01KEZF7C00JSFTTBKC1JY614JJ".
     */
    "current_inventory_allocation_policy_revision_id": string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /** ID of the policy this revision belongs to. Example: "invp_01KEZF7C0076BZX855WAGC5SQK". */
    "inventory_allocation_policy_id": string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /** Merchant-facing policy name. */
    "name": string;
    /** Current allocation policy status. Value enum: "active", "inactive", "archived". */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: uint64. minimum: 1.
     */
    "version": number;
};
/**
 * Routing rules for an inventory allocation policy: ranked groups of Locations, whether demand can
 * be split, and how many Locations one assignment may use.
 */
export type InventoryAllocationPolicyConfigurationRequestInput = {
    /**
     * Locations ranked into priority groups. Routing prefers the lowest group priority, then the
     * lowest location ID. minItems: 1. maxItems: 25. [] (Value): {@link
     * InventoryAllocationPolicyLocationInput}. A Location in an inventory allocation policy and
     * the priority group it belongs to.
     */
    "location_groups": Array<InventoryAllocationPolicyLocationInput>;
    /**
     * Upper bound on how many Locations one assignment may use. Defaults to 1 for single_location
     * and 10 for split_when_required. single_location requires 1 when sent. Format: int32.
     * minimum: 1. maximum: 10.
     */
    "maximum_locations_per_assignment"?: number;
    /**
     * single_location fails rather than splitting demand across Locations; split_when_required
     * allows a split when no single Location can serve the whole request. Value enum:
     * "single_location", "split_when_required".
     */
    "splitting_behavior": "single_location" | "split_when_required";
    /**
     * Tie-break inside a priority group. Ascending location ID keeps assignments reproducible.
     * Default: "location_id_ascending". Value enum: "location_id_ascending".
     */
    "within_group_order"?: "location_id_ascending";
};
/** A page of `InventoryAllocationPolicy` objects. */
export type InventoryAllocationPolicyListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * InventoryAllocationPolicy}. Named, version-fenced rules that decide which Locations serve
     * demand and in what order.
     */
    "data": Array<InventoryAllocationPolicy>;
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
/** A Location in an inventory allocation policy and the priority group it belongs to. */
export type InventoryAllocationPolicyLocation = {
    /**
     * Priority of the group this Location belongs to. Routing prefers the lowest number. Format:
     * int32. minimum: 1.
     */
    "group_priority": number;
    /**
     * ID of a Location in this priority group. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
};
/** A Location in an inventory allocation policy and the priority group it belongs to. */
export type InventoryAllocationPolicyLocationInput = InventoryAllocationPolicyLocation;
/** A response containing `InventoryAllocationPolicy` data. */
export type InventoryAllocationPolicyResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Named, version-fenced
     * rules that decide which Locations serve demand and in what order.
     */
    "data": InventoryAllocationPolicy;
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
/**
 * An immutable routing configuration published when an allocation policy is created or its
 * configuration is replaced. Revisions remain readable after later policy edits.
 */
export type InventoryAllocationPolicyRevision = {
    /**
     * Routing rules: ranked groups of Locations, whether demand can be split, and the most
     * Locations one assignment may use. Routing rules for an inventory allocation policy: ranked
     * groups of Locations, whether demand can be split, and how many Locations one assignment may
     * use.
     */
    "configuration": InventoryAllocationConfigurationValue;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** ID of the policy this revision belongs to. Example: "invp_01KEZF7C0076BZX855WAGC5SQK". */
    "inventory_allocation_policy_id": string;
    /**
     * Unique identifier for this inventory allocation policy revision, prefixed `invpv_`. Example:
     * "invpv_01KEZF7C00JSFTTBKC1JY614JJ".
     */
    "inventory_allocation_policy_revision_id": string;
};
/** A page of `InventoryAllocationPolicyRevision` objects. */
export type InventoryAllocationPolicyRevisionListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * InventoryAllocationPolicyRevision}. An immutable routing configuration published when an
     * allocation policy is created or its configuration is replaced. Revisions remain readable
     * after later policy edits.
     */
    "data": Array<InventoryAllocationPolicyRevision>;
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
/** A response containing `InventoryAllocationPolicyRevision` data. */
export type InventoryAllocationPolicyRevisionResponse = {
    /**
     * Resource, collection, or operation result returned by this request. An immutable routing
     * configuration published when an allocation policy is created or its configuration is
     * replaced. Revisions remain readable after later policy edits.
     */
    "data": InventoryAllocationPolicyRevision;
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
/**
 * Routed inventory and license key stock for one order line, computed at read time. Reads hold no
 * stock.
 */
export type InventoryAvailability = {
    /**
     * The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can
     * only be backordered. For a bundle this counts whole bundles. When both routed inventory and
     * imported license keys apply, Flint uses the lower quantity. Availability accounts for
     * offered delivery methods where applicable and includes backorders only when checkout can
     * accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or
     * `routing_source_required`. On product and bundle catalog reads, the count is available to
     * Dashboard users and credentials with `commerce.inventory.read` or
     * `commerce.inventory.write`. Format: int64. minimum: 0. maximum: 9999.
     */
    "available_quantity"?: number | null;
    /**
     * The routing source evaluated for the catalog item, payment link, or shop. For an evaluated
     * policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when no
     * routing source applies or Flint could not select one. anyOf[1] (Value): {@link
     * InventoryRoutingSource}. Where an order, payment link, or reservation routes inventory from:
     * a fixed Location, an inventory allocation policy, or one policy revision. anyOf[2] (Value):
     * null.
     */
    "inventory_routing_source": ((InventoryRoutingSource) | (null));
    /**
     * Whether the line has stock or can be backordered. Value enum: "in_stock", "out_of_stock",
     * "not_tracked", "routing_source_required", "low_stock", "backorder".
     */
    "status": "in_stock"
        | "out_of_stock"
        | "not_tracked"
        | "routing_source_required"
        | "low_stock"
        | "backorder"
        | (string & {});
};
export type InventoryAvailabilityPreviousAttributes = {
    /**
     * The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can
     * only be backordered. For a bundle this counts whole bundles. When both routed inventory and
     * imported license keys apply, Flint uses the lower quantity. Availability accounts for
     * offered delivery methods where applicable and includes backorders only when checkout can
     * accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or
     * `routing_source_required`. On product and bundle catalog reads, the count is available to
     * Dashboard users and credentials with `commerce.inventory.read` or
     * `commerce.inventory.write`. anyOf[1] (Value): integer. The largest whole quantity one order
     * line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this
     * counts whole bundles. When both routed inventory and imported license keys apply, Flint uses
     * the lower quantity. Availability accounts for offered delivery methods where applicable and
     * includes backorders only when checkout can accept them. Held and committed stock is
     * excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and
     * bundle catalog reads, the count is available to Dashboard users and credentials with
     * `commerce.inventory.read` or `commerce.inventory.write`. Format: int64. minimum: 0. maximum:
     * 9999. anyOf[2] (Value): null.
     */
    "available_quantity"?: ((number) | (null));
    /**
     * The routing source evaluated for the catalog item, payment link, or shop. For an evaluated
     * policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when no
     * routing source applies or Flint could not select one. anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
     */
    "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
    /**
     * Whether the line has stock or can be backordered. Value enum: "in_stock", "out_of_stock",
     * "not_tracked", "routing_source_required", "low_stock", "backorder". anyOf[1] (Value):
     * string. Whether the line has stock or can be backordered. Value enum: "in_stock",
     * "out_of_stock", "not_tracked", "routing_source_required", "low_stock", "backorder". anyOf[2]
     * (Value): null.
     */
    "status"?: (("in_stock"
        | "out_of_stock"
        | "not_tracked"
        | "routing_source_required"
        | "low_stock"
        | "backorder"
        | (string & {}))
        | (null));
};
/** Patch object: fields you send are applied, fields you omit are unchanged. minProperties: 1. */
export type InventoryBackorderPolicyRequest = {
    /** Whether this inventory item allows backorders. */
    "enabled"?: boolean;
    /**
     * Expected shipping date. Send null to clear it. Format: date. minLength: 1. pattern:
     * ^[0-9]{4}-[0-9]{2}-[0-9]{2}$. Example: "2026-08-02".
     */
    "expected_ship_date"?: string | null;
    /**
     * Maximum units on backorder across the item's levels. Send null for no cap. Format: int64.
     * minimum: 1. maximum: 9007199254740991.
     */
    "limit_quantity"?: number | null;
};
/** Patch object: fields you send are applied, fields you omit are unchanged. minProperties: 1. */
export type InventoryBackorderPolicyRequestInput = InventoryBackorderPolicyRequest;
/** A physical count used to reconcile stock. */
export type InventoryCount = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "applied_at"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key": string | null;
    /**
     * Unique identifier for this inventory count, prefixed `invc_`. Example:
     * "invc_01KEZF7C00B47NXRE3ET37QQ59".
     */
    "inventory_count_id": string;
    /**
     * Count lines, one for each inventory item being counted. [] (Value): {@link
     * InventoryCountLine}. One item's line in an inventory count, with the quantities Flint
     * expected, the quantities counted, and the variance applied.
     */
    "lines": Array<InventoryCountLine>;
    /** ID of the Location whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "location_id": string;
    /**
     * Source system, actor, and time reported with the count's observations. Where an inventory
     * count came from: the source system, an external actor ID, and when the event occurred.
     */
    "observation_provenance"?: InventoryCountObservationProvenance;
    /**
     * Whether the count is still open. Applying or canceling a `draft` count ends it. Value enum:
     * "draft", "applied", "canceled".
     */
    "status": "draft" | "applied" | "canceled" | (string & {});
    /**
     * Actions that can change this count now. A draft can be canceled, and applied once every line
     * has an observation. Empty after the count is applied or canceled. [] enum: "apply",
     * "cancel". [] (Value): string. Value enum: "apply", "cancel".
     */
    "supported_actions": Array<"apply" | "cancel" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: uint64. minimum: 1.
     */
    "version": number;
};
export type InventoryCountAppliedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "applied_at"?: string;
            "created_at": string;
            "idempotency_key"?: string | null;
            "inventory_count_id": string;
            "lines": Array<InventoryCountLine>;
            "location_id": string;
            "observation_provenance"?: InventoryCountObservationProvenance;
            "status": "draft" | "applied" | "canceled" | (string & {});
            "supported_actions": Array<"apply" | "cancel" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "applied_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_count_id"?: ((string) | (null));
            "lines"?: ((Array<InventoryCountLinePreviousAttributes>) | (null));
            "location_id"?: ((string) | (null));
            "observation_provenance"?: ((InventoryCountObservationProvenancePreviousAttributes) | (null));
            "status"?: (("draft" | "applied" | "canceled" | (string & {})) | (null));
            "supported_actions"?: ((Array<"apply" | "cancel" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_count.applied";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "applied_at"?: string;
            "created_at": string;
            "idempotency_key"?: string | null;
            "inventory_count_id": string;
            "lines": Array<InventoryCountLine>;
            "location_id": string;
            "observation_provenance"?: InventoryCountObservationProvenance;
            "status": "draft" | "applied" | "canceled" | (string & {});
            "supported_actions": Array<"apply" | "cancel" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "applied_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_count_id"?: ((string) | (null));
            "lines"?: ((Array<InventoryCountLinePreviousAttributes>) | (null));
            "location_id"?: ((string) | (null));
            "observation_provenance"?: ((InventoryCountObservationProvenancePreviousAttributes) | (null));
            "status"?: (("draft" | "applied" | "canceled" | (string & {})) | (null));
            "supported_actions"?: ((Array<"apply" | "cancel" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_count.applied";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_count.applied";
});
/**
 * The `inventory_count.applied` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type InventoryCountAppliedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.applied_at (Optional): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * object.inventory_count_id (Required): string. Unique identifier for this inventory count,
     * prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59". object.lines (Required): Array
     * of {@link InventoryCountLine}. Count lines, one for each inventory item being counted.
     * object.lines[] (Value): {@link InventoryCountLine}. One item's line in an inventory count,
     * with the quantities Flint expected, the quantities counted, and the variance applied.
     * object.location_id (Required): string. ID of the Location whose stock is counted. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2". object.observation_provenance (Optional): {@link
     * InventoryCountObservationProvenance}. Source system, actor, and time reported with the
     * count's observations. Where an inventory count came from: the source system, an external
     * actor ID, and when the event occurred. object.status (Required): string. Whether the count
     * is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
     * "applied", "canceled". object.supported_actions (Required): Array of string. Actions that
     * can change this count now. A draft can be canceled, and applied once every line has an
     * observation. Empty after the count is applied or canceled. [] enum: "apply", "cancel".
     * object.supported_actions[] (Value): string. Value enum: "apply", "cancel". object.updated_at
     * (Required): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Current version of this resource's owned state. Send it
     * as `expected_version` when changing the resource to reject a stale write. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.applied_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.applied_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.applied_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of
     * the request that created this resource. `null` when that request sent no key, Flint created
     * the resource, the reader isn't the caller that created it (another app install, a buyer, or
     * the merchant reading an app's or buyer's record), or the caller that created an older record
     * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[1] (Value):
     * string. The Idempotency-Key of the request that created this resource. `null` when that
     * request sent no key, Flint created the resource, the reader isn't the caller that created it
     * (another app install, a buyer, or the merchant reading an app's or buyer's record), or the
     * caller that created an older record is unknown. Filter its list with `idempotency_key` to
     * find it. Recorded payloads, including replayed responses and webhook events, can return
     * `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_count_id (Optional): string or null. Unique identifier for
     * this inventory count, prefixed `invc_`. previous_attributes.inventory_count_id.anyOf[1]
     * (Value): string. Unique identifier for this inventory count, prefixed `invc_`. Example:
     * "invc_01KEZF7C00B47NXRE3ET37QQ59". previous_attributes.inventory_count_id.anyOf[2] (Value):
     * null. previous_attributes.lines (Optional): Array of {@link
     * InventoryCountLinePreviousAttributes} or null. Count lines, one for each inventory item
     * being counted. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryCountLinePreviousAttributes}. Count lines, one for each inventory item being
     * counted. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryCountLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value): null.
     * previous_attributes.location_id (Optional): string or null. ID of the Location whose stock
     * is counted. previous_attributes.location_id.anyOf[1] (Value): string. ID of the Location
     * whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.location_id.anyOf[2] (Value): null.
     * previous_attributes.observation_provenance (Optional): {@link
     * InventoryCountObservationProvenancePreviousAttributes} or null. Source system, actor, and
     * time reported with the count's observations.
     * previous_attributes.observation_provenance.anyOf[1] (Value): {@link
     * InventoryCountObservationProvenancePreviousAttributes}.
     * previous_attributes.observation_provenance.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Whether the count is still open.
     * Applying or canceling a `draft` count ends it. Value enum: "draft", "applied", "canceled".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the count is still open.
     * Applying or canceling a `draft` count ends it. Value enum: "draft", "applied", "canceled".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this count now. A draft can be
     * canceled, and applied once every line has an observation. Empty after the count is applied
     * or canceled. [] enum: "apply", "cancel". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Actions that can change this count now. A draft can be canceled,
     * and applied once every line has an observation. Empty after the count is applied or
     * canceled. [] enum: "apply", "cancel". previous_attributes.supported_actions.anyOf[1][]
     * (Value): string. Value enum: "apply", "cancel".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Current version of this resource's owned state. Send it as
     * `expected_version` when changing the resource to reject a stale write.
     * previous_attributes.version.anyOf[1] (Value): integer. Current version of this resource's
     * owned state. Send it as `expected_version` when changing the resource to reject a stale
     * write. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * applied_at (Optional): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at (Required): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". idempotency_key (Optional): string or null.
         * The Idempotency-Key of the request that created this resource. `null` when that request
         * sent no key, Flint created the resource, the reader isn't the caller that created it
         * (another app install, a buyer, or the merchant reading an app's or buyer's record), or
         * the caller that created an older record is unknown. Filter its list with
         * `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. inventory_count_id (Required): string. Unique identifier for this
         * inventory count, prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59". lines
         * (Required): Array of {@link InventoryCountLine}. Count lines, one for each inventory
         * item being counted. lines[] (Value): {@link InventoryCountLine}. One item's line in an
         * inventory count, with the quantities Flint expected, the quantities counted, and the
         * variance applied. location_id (Required): string. ID of the Location whose stock is
         * counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". observation_provenance (Optional):
         * {@link InventoryCountObservationProvenance}. Source system, actor, and time reported
         * with the count's observations. Where an inventory count came from: the source system, an
         * external actor ID, and when the event occurred. status (Required): string. Whether the
         * count is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
         * "applied", "canceled". supported_actions (Required): Array of string. Actions that can
         * change this count now. A draft can be canceled, and applied once every line has an
         * observation. Empty after the count is applied or canceled. [] enum: "apply", "cancel".
         * supported_actions[] (Value): string. Value enum: "apply", "cancel". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: uint64. minimum: 1.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "applied_at"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource.
             */
            "idempotency_key"?: string | null;
            /**
             * Unique identifier for this inventory count, prefixed `invc_`. Example:
             * "invc_01KEZF7C00B47NXRE3ET37QQ59".
             */
            "inventory_count_id": string;
            /**
             * Count lines, one for each inventory item being counted. [] (Value): {@link
             * InventoryCountLine}. One item's line in an inventory count, with the quantities
             * Flint expected, the quantities counted, and the variance applied.
             */
            "lines": Array<InventoryCountLine>;
            /**
             * ID of the Location whose stock is counted. Example:
             * "loc_01KEZF7C00CMHRRYA3MV996JB2".
             */
            "location_id": string;
            /**
             * Source system, actor, and time reported with the count's observations. Where an
             * inventory count came from: the source system, an external actor ID, and when the
             * event occurred.
             */
            "observation_provenance"?: InventoryCountObservationProvenance;
            /**
             * Whether the count is still open. Applying or canceling a `draft` count ends it.
             * Value enum: "draft", "applied", "canceled".
             */
            "status": "draft" | "applied" | "canceled" | (string & {});
            /**
             * Actions that can change this count now. A draft can be canceled, and applied once
             * every line has an observation. Empty after the count is applied or canceled. []
             * enum: "apply", "cancel". [] (Value): string. Value enum: "apply", "cancel".
             */
            "supported_actions": Array<"apply" | "cancel" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. applied_at (Optional): string or null. RFC3339
         * timestamp. applied_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". applied_at.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. idempotency_key (Optional): string or null. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_count_id (Optional): string or null. Unique identifier for this inventory
         * count, prefixed `invc_`. inventory_count_id.anyOf[1] (Value): string. Unique identifier
         * for this inventory count, prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59".
         * inventory_count_id.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryCountLinePreviousAttributes} or null. Count lines, one for each inventory item
         * being counted. lines.anyOf[1] (Value): Array of {@link
         * InventoryCountLinePreviousAttributes}. Count lines, one for each inventory item being
         * counted. lines.anyOf[1][] (Value): {@link InventoryCountLinePreviousAttributes}.
         * lines.anyOf[2] (Value): null. location_id (Optional): string or null. ID of the Location
         * whose stock is counted. location_id.anyOf[1] (Value): string. ID of the Location whose
         * stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". location_id.anyOf[2]
         * (Value): null. observation_provenance (Optional): {@link
         * InventoryCountObservationProvenancePreviousAttributes} or null. Source system, actor,
         * and time reported with the count's observations. observation_provenance.anyOf[1]
         * (Value): {@link InventoryCountObservationProvenancePreviousAttributes}.
         * observation_provenance.anyOf[2] (Value): null. status (Optional): string or null.
         * Whether the count is still open. Applying or canceling a `draft` count ends it. Value
         * enum: "draft", "applied", "canceled". status.anyOf[1] (Value): string. Whether the count
         * is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
         * "applied", "canceled". status.anyOf[2] (Value): null. supported_actions (Optional):
         * Array of string or null. Actions that can change this count now. A draft can be
         * canceled, and applied once every line has an observation. Empty after the count is
         * applied or canceled. [] enum: "apply", "cancel". supported_actions.anyOf[1] (Value):
         * Array of string. Actions that can change this count now. A draft can be canceled, and
         * applied once every line has an observation. Empty after the count is applied or
         * canceled. [] enum: "apply", "cancel". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "apply", "cancel". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null. Current version
         * of this resource's owned state. Send it as `expected_version` when changing the resource
         * to reject a stale write. version.anyOf[1] (Value): integer. Current version of this
         * resource's owned state. Send it as `expected_version` when changing the resource to
         * reject a stale write. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "applied_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. anyOf[1] (Value): string. The Idempotency-Key of the
             * request that created this resource. `null` when that request sent no key, Flint
             * created the resource, the reader isn't the caller that created it (another app
             * install, a buyer, or the merchant reading an app's or buyer's record), or the caller
             * that created an older record is unknown. Filter its list with `idempotency_key` to
             * find it. Recorded payloads, including replayed responses and webhook events, can
             * return `null`. To find a key that a replay returns as `null`, read the resource.
             * anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Unique identifier for this inventory count, prefixed `invc_`. anyOf[1] (Value):
             * string. Unique identifier for this inventory count, prefixed `invc_`. Example:
             * "invc_01KEZF7C00B47NXRE3ET37QQ59". anyOf[2] (Value): null.
             */
            "inventory_count_id"?: ((string) | (null));
            /**
             * Count lines, one for each inventory item being counted. anyOf[1] (Value): Array of
             * {@link InventoryCountLinePreviousAttributes}. Count lines, one for each inventory
             * item being counted. anyOf[1][] (Value): {@link
             * InventoryCountLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryCountLinePreviousAttributes>) | (null));
            /**
             * ID of the Location whose stock is counted. anyOf[1] (Value): string. ID of the
             * Location whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2]
             * (Value): null.
             */
            "location_id"?: ((string) | (null));
            /**
             * Source system, actor, and time reported with the count's observations. anyOf[1]
             * (Value): {@link InventoryCountObservationProvenancePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "observation_provenance"?: ((InventoryCountObservationProvenancePreviousAttributes) | (null));
            /**
             * Whether the count is still open. Applying or canceling a `draft` count ends it.
             * Value enum: "draft", "applied", "canceled". anyOf[1] (Value): string. Whether the
             * count is still open. Applying or canceling a `draft` count ends it. Value enum:
             * "draft", "applied", "canceled". anyOf[2] (Value): null.
             */
            "status"?: (("draft" | "applied" | "canceled" | (string & {})) | (null));
            /**
             * Actions that can change this count now. A draft can be canceled, and applied once
             * every line has an observation. Empty after the count is applied or canceled. []
             * enum: "apply", "cancel". anyOf[1] (Value): Array of string. Actions that can change
             * this count now. A draft can be canceled, and applied once every line has an
             * observation. Empty after the count is applied or canceled. [] enum: "apply",
             * "cancel". anyOf[1][] (Value): string. Value enum: "apply", "cancel". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"apply" | "cancel" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: uint64. minimum: 1. anyOf[2] (Value):
             * null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_count.applied". */
    "event_type"?: "inventory_count.applied";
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
 * The `inventory_count.applied` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type InventoryCountAppliedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.applied_at (Optional): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * object.inventory_count_id (Required): string. Unique identifier for this inventory count,
     * prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59". object.lines (Required): Array
     * of {@link InventoryCountLine}. Count lines, one for each inventory item being counted.
     * object.lines[] (Value): {@link InventoryCountLine}. One item's line in an inventory count,
     * with the quantities Flint expected, the quantities counted, and the variance applied.
     * object.location_id (Required): string. ID of the Location whose stock is counted. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2". object.observation_provenance (Optional): {@link
     * InventoryCountObservationProvenance}. Source system, actor, and time reported with the
     * count's observations. Where an inventory count came from: the source system, an external
     * actor ID, and when the event occurred. object.status (Required): string. Whether the count
     * is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
     * "applied", "canceled". object.supported_actions (Required): Array of string. Actions that
     * can change this count now. A draft can be canceled, and applied once every line has an
     * observation. Empty after the count is applied or canceled. [] enum: "apply", "cancel".
     * object.supported_actions[] (Value): string. Value enum: "apply", "cancel". object.updated_at
     * (Required): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Current version of this resource's owned state. Send it
     * as `expected_version` when changing the resource to reject a stale write. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.applied_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.applied_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.applied_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of
     * the request that created this resource. `null` when that request sent no key, Flint created
     * the resource, the reader isn't the caller that created it (another app install, a buyer, or
     * the merchant reading an app's or buyer's record), or the caller that created an older record
     * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[1] (Value):
     * string. The Idempotency-Key of the request that created this resource. `null` when that
     * request sent no key, Flint created the resource, the reader isn't the caller that created it
     * (another app install, a buyer, or the merchant reading an app's or buyer's record), or the
     * caller that created an older record is unknown. Filter its list with `idempotency_key` to
     * find it. Recorded payloads, including replayed responses and webhook events, can return
     * `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_count_id (Optional): string or null. Unique identifier for
     * this inventory count, prefixed `invc_`. previous_attributes.inventory_count_id.anyOf[1]
     * (Value): string. Unique identifier for this inventory count, prefixed `invc_`. Example:
     * "invc_01KEZF7C00B47NXRE3ET37QQ59". previous_attributes.inventory_count_id.anyOf[2] (Value):
     * null. previous_attributes.lines (Optional): Array of {@link
     * InventoryCountLinePreviousAttributes} or null. Count lines, one for each inventory item
     * being counted. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryCountLinePreviousAttributes}. Count lines, one for each inventory item being
     * counted. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryCountLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value): null.
     * previous_attributes.location_id (Optional): string or null. ID of the Location whose stock
     * is counted. previous_attributes.location_id.anyOf[1] (Value): string. ID of the Location
     * whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.location_id.anyOf[2] (Value): null.
     * previous_attributes.observation_provenance (Optional): {@link
     * InventoryCountObservationProvenancePreviousAttributes} or null. Source system, actor, and
     * time reported with the count's observations.
     * previous_attributes.observation_provenance.anyOf[1] (Value): {@link
     * InventoryCountObservationProvenancePreviousAttributes}.
     * previous_attributes.observation_provenance.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Whether the count is still open.
     * Applying or canceling a `draft` count ends it. Value enum: "draft", "applied", "canceled".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the count is still open.
     * Applying or canceling a `draft` count ends it. Value enum: "draft", "applied", "canceled".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this count now. A draft can be
     * canceled, and applied once every line has an observation. Empty after the count is applied
     * or canceled. [] enum: "apply", "cancel". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Actions that can change this count now. A draft can be canceled,
     * and applied once every line has an observation. Empty after the count is applied or
     * canceled. [] enum: "apply", "cancel". previous_attributes.supported_actions.anyOf[1][]
     * (Value): string. Value enum: "apply", "cancel".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Current version of this resource's owned state. Send it as
     * `expected_version` when changing the resource to reject a stale write.
     * previous_attributes.version.anyOf[1] (Value): integer. Current version of this resource's
     * owned state. Send it as `expected_version` when changing the resource to reject a stale
     * write. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * applied_at (Optional): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at (Required): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". idempotency_key (Optional): string or null.
         * The Idempotency-Key of the request that created this resource. `null` when that request
         * sent no key, Flint created the resource, the reader isn't the caller that created it
         * (another app install, a buyer, or the merchant reading an app's or buyer's record), or
         * the caller that created an older record is unknown. Filter its list with
         * `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. inventory_count_id (Required): string. Unique identifier for this
         * inventory count, prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59". lines
         * (Required): Array of {@link InventoryCountLine}. Count lines, one for each inventory
         * item being counted. lines[] (Value): {@link InventoryCountLine}. One item's line in an
         * inventory count, with the quantities Flint expected, the quantities counted, and the
         * variance applied. location_id (Required): string. ID of the Location whose stock is
         * counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". observation_provenance (Optional):
         * {@link InventoryCountObservationProvenance}. Source system, actor, and time reported
         * with the count's observations. Where an inventory count came from: the source system, an
         * external actor ID, and when the event occurred. status (Required): string. Whether the
         * count is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
         * "applied", "canceled". supported_actions (Required): Array of string. Actions that can
         * change this count now. A draft can be canceled, and applied once every line has an
         * observation. Empty after the count is applied or canceled. [] enum: "apply", "cancel".
         * supported_actions[] (Value): string. Value enum: "apply", "cancel". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: uint64. minimum: 1.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "applied_at"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource.
             */
            "idempotency_key"?: string | null;
            /**
             * Unique identifier for this inventory count, prefixed `invc_`. Example:
             * "invc_01KEZF7C00B47NXRE3ET37QQ59".
             */
            "inventory_count_id": string;
            /**
             * Count lines, one for each inventory item being counted. [] (Value): {@link
             * InventoryCountLine}. One item's line in an inventory count, with the quantities
             * Flint expected, the quantities counted, and the variance applied.
             */
            "lines": Array<InventoryCountLine>;
            /**
             * ID of the Location whose stock is counted. Example:
             * "loc_01KEZF7C00CMHRRYA3MV996JB2".
             */
            "location_id": string;
            /**
             * Source system, actor, and time reported with the count's observations. Where an
             * inventory count came from: the source system, an external actor ID, and when the
             * event occurred.
             */
            "observation_provenance"?: InventoryCountObservationProvenance;
            /**
             * Whether the count is still open. Applying or canceling a `draft` count ends it.
             * Value enum: "draft", "applied", "canceled".
             */
            "status": "draft" | "applied" | "canceled" | (string & {});
            /**
             * Actions that can change this count now. A draft can be canceled, and applied once
             * every line has an observation. Empty after the count is applied or canceled. []
             * enum: "apply", "cancel". [] (Value): string. Value enum: "apply", "cancel".
             */
            "supported_actions": Array<"apply" | "cancel" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. applied_at (Optional): string or null. RFC3339
         * timestamp. applied_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". applied_at.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. idempotency_key (Optional): string or null. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_count_id (Optional): string or null. Unique identifier for this inventory
         * count, prefixed `invc_`. inventory_count_id.anyOf[1] (Value): string. Unique identifier
         * for this inventory count, prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59".
         * inventory_count_id.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryCountLinePreviousAttributes} or null. Count lines, one for each inventory item
         * being counted. lines.anyOf[1] (Value): Array of {@link
         * InventoryCountLinePreviousAttributes}. Count lines, one for each inventory item being
         * counted. lines.anyOf[1][] (Value): {@link InventoryCountLinePreviousAttributes}.
         * lines.anyOf[2] (Value): null. location_id (Optional): string or null. ID of the Location
         * whose stock is counted. location_id.anyOf[1] (Value): string. ID of the Location whose
         * stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". location_id.anyOf[2]
         * (Value): null. observation_provenance (Optional): {@link
         * InventoryCountObservationProvenancePreviousAttributes} or null. Source system, actor,
         * and time reported with the count's observations. observation_provenance.anyOf[1]
         * (Value): {@link InventoryCountObservationProvenancePreviousAttributes}.
         * observation_provenance.anyOf[2] (Value): null. status (Optional): string or null.
         * Whether the count is still open. Applying or canceling a `draft` count ends it. Value
         * enum: "draft", "applied", "canceled". status.anyOf[1] (Value): string. Whether the count
         * is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
         * "applied", "canceled". status.anyOf[2] (Value): null. supported_actions (Optional):
         * Array of string or null. Actions that can change this count now. A draft can be
         * canceled, and applied once every line has an observation. Empty after the count is
         * applied or canceled. [] enum: "apply", "cancel". supported_actions.anyOf[1] (Value):
         * Array of string. Actions that can change this count now. A draft can be canceled, and
         * applied once every line has an observation. Empty after the count is applied or
         * canceled. [] enum: "apply", "cancel". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "apply", "cancel". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null. Current version
         * of this resource's owned state. Send it as `expected_version` when changing the resource
         * to reject a stale write. version.anyOf[1] (Value): integer. Current version of this
         * resource's owned state. Send it as `expected_version` when changing the resource to
         * reject a stale write. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "applied_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. anyOf[1] (Value): string. The Idempotency-Key of the
             * request that created this resource. `null` when that request sent no key, Flint
             * created the resource, the reader isn't the caller that created it (another app
             * install, a buyer, or the merchant reading an app's or buyer's record), or the caller
             * that created an older record is unknown. Filter its list with `idempotency_key` to
             * find it. Recorded payloads, including replayed responses and webhook events, can
             * return `null`. To find a key that a replay returns as `null`, read the resource.
             * anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Unique identifier for this inventory count, prefixed `invc_`. anyOf[1] (Value):
             * string. Unique identifier for this inventory count, prefixed `invc_`. Example:
             * "invc_01KEZF7C00B47NXRE3ET37QQ59". anyOf[2] (Value): null.
             */
            "inventory_count_id"?: ((string) | (null));
            /**
             * Count lines, one for each inventory item being counted. anyOf[1] (Value): Array of
             * {@link InventoryCountLinePreviousAttributes}. Count lines, one for each inventory
             * item being counted. anyOf[1][] (Value): {@link
             * InventoryCountLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryCountLinePreviousAttributes>) | (null));
            /**
             * ID of the Location whose stock is counted. anyOf[1] (Value): string. ID of the
             * Location whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2]
             * (Value): null.
             */
            "location_id"?: ((string) | (null));
            /**
             * Source system, actor, and time reported with the count's observations. anyOf[1]
             * (Value): {@link InventoryCountObservationProvenancePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "observation_provenance"?: ((InventoryCountObservationProvenancePreviousAttributes) | (null));
            /**
             * Whether the count is still open. Applying or canceling a `draft` count ends it.
             * Value enum: "draft", "applied", "canceled". anyOf[1] (Value): string. Whether the
             * count is still open. Applying or canceling a `draft` count ends it. Value enum:
             * "draft", "applied", "canceled". anyOf[2] (Value): null.
             */
            "status"?: (("draft" | "applied" | "canceled" | (string & {})) | (null));
            /**
             * Actions that can change this count now. A draft can be canceled, and applied once
             * every line has an observation. Empty after the count is applied or canceled. []
             * enum: "apply", "cancel". anyOf[1] (Value): Array of string. Actions that can change
             * this count now. A draft can be canceled, and applied once every line has an
             * observation. Empty after the count is applied or canceled. [] enum: "apply",
             * "cancel". anyOf[1][] (Value): string. Value enum: "apply", "cancel". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"apply" | "cancel" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: uint64. minimum: 1. anyOf[2] (Value):
             * null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_count.applied". */
    "event_type"?: "inventory_count.applied";
});
/**
 * One item's line in an inventory count, with the quantities Flint expected, the quantities
 * counted, and the variance applied.
 */
export type InventoryCountLine = {
    /**
     * Physical version accepted with the latest saved observation. Meaningful once
     * counted_on_hand_quantity is present. Applying the count requires the same physical version.
     * Format: int64. minimum: 0.
     */
    "captured_physical_version": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "counted_damaged_quantity"?: number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "counted_on_hand_quantity"?: number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "counted_quality_control_quantity"?: number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "counted_quarantined_quantity"?: number;
    /**
     * The difference this line applied to the damaged quantity. Present once the count is applied.
     * A draft or canceled count omits it. Format: int64.
     */
    "damaged_variance"?: number;
    /**
     * The damaged quantity Flint holds for this item at this location right now. Present while the
     * count is unapplied, on every line whether or not it has been counted. Applying the count
     * sets the level to the counted quantities, and the apply is rejected if the level changed
     * since the line was captured. An applied or canceled count omits it. Whole-number quantity;
     * fractional quantities are not supported. Format: int64.
     */
    "expected_damaged_quantity"?: number;
    /**
     * The on-hand quantity Flint holds for this item at this location right now. Present while the
     * count is unapplied, on every line whether or not it has been counted. Applying the count
     * sets the level to the counted quantities, and the apply is rejected if the level changed
     * since the line was captured. An applied or canceled count omits it. Whole-number quantity;
     * fractional quantities are not supported. Format: int64.
     */
    "expected_on_hand_quantity"?: number;
    /**
     * The quality-control quantity Flint holds for this item at this location right now. Present
     * while the count is unapplied, on every line whether or not it has been counted. Applying the
     * count sets the level to the counted quantities, and the apply is rejected if the level
     * changed since the line was captured. An applied or canceled count omits it. Whole-number
     * quantity; fractional quantities are not supported. Format: int64.
     */
    "expected_quality_control_quantity"?: number;
    /**
     * The quarantined quantity Flint holds for this item at this location right now. Present while
     * the count is unapplied, on every line whether or not it has been counted. Applying the count
     * sets the level to the counted quantities, and the apply is rejected if the level changed
     * since the line was captured. An applied or canceled count omits it. Whole-number quantity;
     * fractional quantities are not supported. Format: int64.
     */
    "expected_quarantined_quantity"?: number;
    /**
     * Unique identifier for this inventory count line, prefixed `invcln_`. Example:
     * "invcln_01KEZF7C00BJK1S36219KK040Q".
     */
    "inventory_count_line_id": string;
    /** ID of the inventory item counted. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". */
    "inventory_item_id": string;
    /**
     * Movement this line wrote when the count was applied. Absent on a draft or canceled count.
     * Example: "invm_01KEZF7C00DYPFT9PS0NZY805Z".
     */
    "inventory_movement_id"?: string;
    /**
     * The difference this line applied to the on-hand quantity. Present once the count is applied.
     * A draft or canceled count omits it. Format: int64.
     */
    "on_hand_variance"?: number;
    /**
     * Live physical version of the level, read alongside expected quantities on draft lines.
     * Evidence of current stock, not a fence captured at count creation. `null` when the count is
     * applied or canceled. Format: uint64. minimum: 0. maximum: 9007199254740991.
     */
    "physical_version": number | null;
    /**
     * The difference this line applied to the quality-control quantity. Present once the count is
     * applied. A draft or canceled count omits it. Format: int64.
     */
    "quality_control_variance"?: number;
    /**
     * The difference this line applied to the quarantined quantity. Present once the count is
     * applied. A draft or canceled count omits it. Format: int64.
     */
    "quarantined_variance"?: number;
    /** Format: int64. minimum: 0. */
    "source_observation_sequence"?: number;
};
export type InventoryCountLinePreviousAttributes = {
    /**
     * Physical version accepted with the latest saved observation. Meaningful once
     * counted_on_hand_quantity is present. Applying the count requires the same physical version.
     * anyOf[1] (Value): integer. Physical version accepted with the latest saved observation.
     * Meaningful once counted_on_hand_quantity is present. Applying the count requires the same
     * physical version. Format: int64. minimum: 0. anyOf[2] (Value): null.
     */
    "captured_physical_version"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "counted_damaged_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "counted_on_hand_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "counted_quality_control_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "counted_quarantined_quantity"?: ((number) | (null));
    /**
     * The difference this line applied to the damaged quantity. Present once the count is applied.
     * A draft or canceled count omits it. anyOf[1] (Value): integer. The difference this line
     * applied to the damaged quantity. Present once the count is applied. A draft or canceled
     * count omits it. Format: int64. anyOf[2] (Value): null.
     */
    "damaged_variance"?: ((number) | (null));
    /**
     * The damaged quantity Flint holds for this item at this location right now. Present while the
     * count is unapplied, on every line whether or not it has been counted. Applying the count
     * sets the level to the counted quantities, and the apply is rejected if the level changed
     * since the line was captured. An applied or canceled count omits it. Whole-number quantity;
     * fractional quantities are not supported. anyOf[1] (Value): integer. The damaged quantity
     * Flint holds for this item at this location right now. Present while the count is unapplied,
     * on every line whether or not it has been counted. Applying the count sets the level to the
     * counted quantities, and the apply is rejected if the level changed since the line was
     * captured. An applied or canceled count omits it. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. anyOf[2] (Value): null.
     */
    "expected_damaged_quantity"?: ((number) | (null));
    /**
     * The on-hand quantity Flint holds for this item at this location right now. Present while the
     * count is unapplied, on every line whether or not it has been counted. Applying the count
     * sets the level to the counted quantities, and the apply is rejected if the level changed
     * since the line was captured. An applied or canceled count omits it. Whole-number quantity;
     * fractional quantities are not supported. anyOf[1] (Value): integer. The on-hand quantity
     * Flint holds for this item at this location right now. Present while the count is unapplied,
     * on every line whether or not it has been counted. Applying the count sets the level to the
     * counted quantities, and the apply is rejected if the level changed since the line was
     * captured. An applied or canceled count omits it. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. anyOf[2] (Value): null.
     */
    "expected_on_hand_quantity"?: ((number) | (null));
    /**
     * The quality-control quantity Flint holds for this item at this location right now. Present
     * while the count is unapplied, on every line whether or not it has been counted. Applying the
     * count sets the level to the counted quantities, and the apply is rejected if the level
     * changed since the line was captured. An applied or canceled count omits it. Whole-number
     * quantity; fractional quantities are not supported. anyOf[1] (Value): integer. The
     * quality-control quantity Flint holds for this item at this location right now. Present while
     * the count is unapplied, on every line whether or not it has been counted. Applying the count
     * sets the level to the counted quantities, and the apply is rejected if the level changed
     * since the line was captured. An applied or canceled count omits it. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. anyOf[2] (Value): null.
     */
    "expected_quality_control_quantity"?: ((number) | (null));
    /**
     * The quarantined quantity Flint holds for this item at this location right now. Present while
     * the count is unapplied, on every line whether or not it has been counted. Applying the count
     * sets the level to the counted quantities, and the apply is rejected if the level changed
     * since the line was captured. An applied or canceled count omits it. Whole-number quantity;
     * fractional quantities are not supported. anyOf[1] (Value): integer. The quarantined quantity
     * Flint holds for this item at this location right now. Present while the count is unapplied,
     * on every line whether or not it has been counted. Applying the count sets the level to the
     * counted quantities, and the apply is rejected if the level changed since the line was
     * captured. An applied or canceled count omits it. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. anyOf[2] (Value): null.
     */
    "expected_quarantined_quantity"?: ((number) | (null));
    /**
     * Unique identifier for this inventory count line, prefixed `invcln_`. anyOf[1] (Value):
     * string. Unique identifier for this inventory count line, prefixed `invcln_`. Example:
     * "invcln_01KEZF7C00BJK1S36219KK040Q". anyOf[2] (Value): null.
     */
    "inventory_count_line_id"?: ((string) | (null));
    /**
     * ID of the inventory item counted. anyOf[1] (Value): string. ID of the inventory item
     * counted. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". anyOf[2] (Value): null.
     */
    "inventory_item_id"?: ((string) | (null));
    /**
     * Movement this line wrote when the count was applied. Absent on a draft or canceled count.
     * anyOf[1] (Value): string. Movement this line wrote when the count was applied. Absent on a
     * draft or canceled count. Example: "invm_01KEZF7C00DYPFT9PS0NZY805Z". anyOf[2] (Value): null.
     */
    "inventory_movement_id"?: ((string) | (null));
    /**
     * The difference this line applied to the on-hand quantity. Present once the count is applied.
     * A draft or canceled count omits it. anyOf[1] (Value): integer. The difference this line
     * applied to the on-hand quantity. Present once the count is applied. A draft or canceled
     * count omits it. Format: int64. anyOf[2] (Value): null.
     */
    "on_hand_variance"?: ((number) | (null));
    /**
     * Live physical version of the level, read alongside expected quantities on draft lines.
     * Evidence of current stock, not a fence captured at count creation. `null` when the count is
     * applied or canceled. anyOf[1] (Value): integer. Live physical version of the level, read
     * alongside expected quantities on draft lines. Evidence of current stock, not a fence
     * captured at count creation. `null` when the count is applied or canceled. Format: uint64.
     * minimum: 0. maximum: 9007199254740991. anyOf[2] (Value): null.
     */
    "physical_version"?: ((number) | (null));
    /**
     * The difference this line applied to the quality-control quantity. Present once the count is
     * applied. A draft or canceled count omits it. anyOf[1] (Value): integer. The difference this
     * line applied to the quality-control quantity. Present once the count is applied. A draft or
     * canceled count omits it. Format: int64. anyOf[2] (Value): null.
     */
    "quality_control_variance"?: ((number) | (null));
    /**
     * The difference this line applied to the quarantined quantity. Present once the count is
     * applied. A draft or canceled count omits it. anyOf[1] (Value): integer. The difference this
     * line applied to the quarantined quantity. Present once the count is applied. A draft or
     * canceled count omits it. Format: int64. anyOf[2] (Value): null.
     */
    "quarantined_variance"?: ((number) | (null));
    /**  anyOf[1] (Value): integer. Format: int64. minimum: 0. anyOf[2] (Value): null. */
    "source_observation_sequence"?: ((number) | (null));
};
/** A page of `InventoryCount` objects. */
export type InventoryCountListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * InventoryCount}. A physical count used to reconcile stock.
     */
    "data": Array<InventoryCount>;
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
/**
 * Where an inventory count came from: the source system, an external actor ID, and when the event
 * occurred.
 */
export type InventoryCountObservationProvenance = ({
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_actor_id"?: string;
    /**
     * When the event occurred, at most 5 minutes in the future. Required when source_system.type
     * is pos, wms, erp, or other. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string;
    /**
     * System the change came from, such as a point-of-sale or warehouse system. `null` when the
     * request named no source system. anyOf[1] (Value): {@link InventorySourceSystem}. The system
     * an inventory event came from, such as manual entry, a point of sale, a warehouse system, or
     * Flint, with your source identifier when it applies. anyOf[2] (Value): null.
     */
    "source_system": ((InventorySourceSystem) | (null));
});
export type InventoryCountObservationProvenancePreviousAttributes = ({
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * anyOf[1] (Value): string. Your identifier for the actor who recorded the event. Don't put
     * secrets in this field. maxLength: 255. Example: "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_actor_id"?: ((string) | (null));
    /**
     * When the event occurred, at most 5 minutes in the future. Required when source_system.type
     * is pos, wms, erp, or other. anyOf[1] (Value): string. When the event occurred, at most 5
     * minutes in the future. Required when source_system.type is pos, wms, erp, or other. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "occurred_at"?: ((string) | (null));
    /**
     * System the change came from, such as a point-of-sale or warehouse system. `null` when the
     * request named no source system. anyOf[1] (Value): {@link
     * InventorySourceSystemPreviousAttributes}. anyOf[2] (Value): null.
     */
    "source_system"?: ((InventorySourceSystemPreviousAttributes) | (null));
});
/**
 * A counted quantity for one item in an inventory count, with the physical version it was read at.
 */
export type InventoryCountObservationRequest = {
    /**
     * Whole-number quantity; fractional quantities are not supported. When omitted, keeps the
     * line's expected_damaged_quantity from the same locked physical snapshot whose version was
     * checked; the saved line reports that value as counted. Format: int64. minimum: 0.
     */
    "counted_damaged_quantity"?: number;
    /**
     * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "counted_on_hand_quantity": number;
    /**
     * Whole-number quantity; fractional quantities are not supported. When omitted, keeps the
     * line's expected_quality_control_quantity from the same locked physical snapshot whose
     * version was checked; the saved line reports that value as counted. Format: int64. minimum:
     * 0.
     */
    "counted_quality_control_quantity"?: number;
    /**
     * Whole-number quantity; fractional quantities are not supported. When omitted, keeps the
     * line's expected_quarantined_quantity from the same locked physical snapshot whose version
     * was checked; the saved line reports that value as counted. Format: int64. minimum: 0.
     */
    "counted_quarantined_quantity"?: number;
    /**
     * Physical version read before counting this item. Zero is valid for a missing level. Recount
     * after physical stock changes, even when the count is unchanged; never refresh only the
     * token. Format: int64. minimum: 0.
     */
    "expected_physical_version": number;
    /**
     * ID of the inventory item counted. minLength: 1. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id": string;
    /** Format: int64. minimum: 0. */
    "source_observation_sequence"?: number;
};
/**
 * A counted quantity for one item in an inventory count, with the physical version it was read at.
 */
export type InventoryCountObservationRequestInput = InventoryCountObservationRequest;
/** A response containing `InventoryCount` data. */
export type InventoryCountResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A physical count used to
     * reconcile stock.
     */
    "data": InventoryCount;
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
/**
 * inventory_count is the primary resource and expected_version target. Stock-moving actions return
 * this result instead of a resource alone.
 */
export type InventoryCountResult = {
    /** The inventory count. A physical count used to reconcile stock. */
    "inventory_count": InventoryCount;
    /**
     * Post-commit state of every level this command touched, one entry per level. A replay returns
     * the levels the original command produced. Empty when no levels changed. [] (Value): {@link
     * InventoryLevel}. The quantity state of one inventory item at one Location.
     */
    "inventory_levels": Array<InventoryLevel>;
};
/** A response containing `InventoryCountResult` data. */
export type InventoryCountResultResponse = {
    /**
     * Resource, collection, or operation result returned by this request. inventory_count is the
     * primary resource and expected_version target. Stock-moving actions return this result
     * instead of a resource alone.
     */
    "data": InventoryCountResult;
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
export type InventoryCountUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "applied_at"?: string;
            "created_at": string;
            "idempotency_key"?: string | null;
            "inventory_count_id": string;
            "lines": Array<InventoryCountLine>;
            "location_id": string;
            "observation_provenance"?: InventoryCountObservationProvenance;
            "status": "draft" | "applied" | "canceled" | (string & {});
            "supported_actions": Array<"apply" | "cancel" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "applied_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_count_id"?: ((string) | (null));
            "lines"?: ((Array<InventoryCountLinePreviousAttributes>) | (null));
            "location_id"?: ((string) | (null));
            "observation_provenance"?: ((InventoryCountObservationProvenancePreviousAttributes) | (null));
            "status"?: (("draft" | "applied" | "canceled" | (string & {})) | (null));
            "supported_actions"?: ((Array<"apply" | "cancel" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_count.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "applied_at"?: string;
            "created_at": string;
            "idempotency_key"?: string | null;
            "inventory_count_id": string;
            "lines": Array<InventoryCountLine>;
            "location_id": string;
            "observation_provenance"?: InventoryCountObservationProvenance;
            "status": "draft" | "applied" | "canceled" | (string & {});
            "supported_actions": Array<"apply" | "cancel" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "applied_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_count_id"?: ((string) | (null));
            "lines"?: ((Array<InventoryCountLinePreviousAttributes>) | (null));
            "location_id"?: ((string) | (null));
            "observation_provenance"?: ((InventoryCountObservationProvenancePreviousAttributes) | (null));
            "status"?: (("draft" | "applied" | "canceled" | (string & {})) | (null));
            "supported_actions"?: ((Array<"apply" | "cancel" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_count.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_count.updated";
});
/**
 * The `inventory_count.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type InventoryCountUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.applied_at (Optional): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * object.inventory_count_id (Required): string. Unique identifier for this inventory count,
     * prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59". object.lines (Required): Array
     * of {@link InventoryCountLine}. Count lines, one for each inventory item being counted.
     * object.lines[] (Value): {@link InventoryCountLine}. One item's line in an inventory count,
     * with the quantities Flint expected, the quantities counted, and the variance applied.
     * object.location_id (Required): string. ID of the Location whose stock is counted. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2". object.observation_provenance (Optional): {@link
     * InventoryCountObservationProvenance}. Source system, actor, and time reported with the
     * count's observations. Where an inventory count came from: the source system, an external
     * actor ID, and when the event occurred. object.status (Required): string. Whether the count
     * is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
     * "applied", "canceled". object.supported_actions (Required): Array of string. Actions that
     * can change this count now. A draft can be canceled, and applied once every line has an
     * observation. Empty after the count is applied or canceled. [] enum: "apply", "cancel".
     * object.supported_actions[] (Value): string. Value enum: "apply", "cancel". object.updated_at
     * (Required): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Current version of this resource's owned state. Send it
     * as `expected_version` when changing the resource to reject a stale write. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.applied_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.applied_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.applied_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of
     * the request that created this resource. `null` when that request sent no key, Flint created
     * the resource, the reader isn't the caller that created it (another app install, a buyer, or
     * the merchant reading an app's or buyer's record), or the caller that created an older record
     * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[1] (Value):
     * string. The Idempotency-Key of the request that created this resource. `null` when that
     * request sent no key, Flint created the resource, the reader isn't the caller that created it
     * (another app install, a buyer, or the merchant reading an app's or buyer's record), or the
     * caller that created an older record is unknown. Filter its list with `idempotency_key` to
     * find it. Recorded payloads, including replayed responses and webhook events, can return
     * `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_count_id (Optional): string or null. Unique identifier for
     * this inventory count, prefixed `invc_`. previous_attributes.inventory_count_id.anyOf[1]
     * (Value): string. Unique identifier for this inventory count, prefixed `invc_`. Example:
     * "invc_01KEZF7C00B47NXRE3ET37QQ59". previous_attributes.inventory_count_id.anyOf[2] (Value):
     * null. previous_attributes.lines (Optional): Array of {@link
     * InventoryCountLinePreviousAttributes} or null. Count lines, one for each inventory item
     * being counted. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryCountLinePreviousAttributes}. Count lines, one for each inventory item being
     * counted. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryCountLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value): null.
     * previous_attributes.location_id (Optional): string or null. ID of the Location whose stock
     * is counted. previous_attributes.location_id.anyOf[1] (Value): string. ID of the Location
     * whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.location_id.anyOf[2] (Value): null.
     * previous_attributes.observation_provenance (Optional): {@link
     * InventoryCountObservationProvenancePreviousAttributes} or null. Source system, actor, and
     * time reported with the count's observations.
     * previous_attributes.observation_provenance.anyOf[1] (Value): {@link
     * InventoryCountObservationProvenancePreviousAttributes}.
     * previous_attributes.observation_provenance.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Whether the count is still open.
     * Applying or canceling a `draft` count ends it. Value enum: "draft", "applied", "canceled".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the count is still open.
     * Applying or canceling a `draft` count ends it. Value enum: "draft", "applied", "canceled".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this count now. A draft can be
     * canceled, and applied once every line has an observation. Empty after the count is applied
     * or canceled. [] enum: "apply", "cancel". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Actions that can change this count now. A draft can be canceled,
     * and applied once every line has an observation. Empty after the count is applied or
     * canceled. [] enum: "apply", "cancel". previous_attributes.supported_actions.anyOf[1][]
     * (Value): string. Value enum: "apply", "cancel".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Current version of this resource's owned state. Send it as
     * `expected_version` when changing the resource to reject a stale write.
     * previous_attributes.version.anyOf[1] (Value): integer. Current version of this resource's
     * owned state. Send it as `expected_version` when changing the resource to reject a stale
     * write. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * applied_at (Optional): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at (Required): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". idempotency_key (Optional): string or null.
         * The Idempotency-Key of the request that created this resource. `null` when that request
         * sent no key, Flint created the resource, the reader isn't the caller that created it
         * (another app install, a buyer, or the merchant reading an app's or buyer's record), or
         * the caller that created an older record is unknown. Filter its list with
         * `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. inventory_count_id (Required): string. Unique identifier for this
         * inventory count, prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59". lines
         * (Required): Array of {@link InventoryCountLine}. Count lines, one for each inventory
         * item being counted. lines[] (Value): {@link InventoryCountLine}. One item's line in an
         * inventory count, with the quantities Flint expected, the quantities counted, and the
         * variance applied. location_id (Required): string. ID of the Location whose stock is
         * counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". observation_provenance (Optional):
         * {@link InventoryCountObservationProvenance}. Source system, actor, and time reported
         * with the count's observations. Where an inventory count came from: the source system, an
         * external actor ID, and when the event occurred. status (Required): string. Whether the
         * count is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
         * "applied", "canceled". supported_actions (Required): Array of string. Actions that can
         * change this count now. A draft can be canceled, and applied once every line has an
         * observation. Empty after the count is applied or canceled. [] enum: "apply", "cancel".
         * supported_actions[] (Value): string. Value enum: "apply", "cancel". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: uint64. minimum: 1.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "applied_at"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource.
             */
            "idempotency_key"?: string | null;
            /**
             * Unique identifier for this inventory count, prefixed `invc_`. Example:
             * "invc_01KEZF7C00B47NXRE3ET37QQ59".
             */
            "inventory_count_id": string;
            /**
             * Count lines, one for each inventory item being counted. [] (Value): {@link
             * InventoryCountLine}. One item's line in an inventory count, with the quantities
             * Flint expected, the quantities counted, and the variance applied.
             */
            "lines": Array<InventoryCountLine>;
            /**
             * ID of the Location whose stock is counted. Example:
             * "loc_01KEZF7C00CMHRRYA3MV996JB2".
             */
            "location_id": string;
            /**
             * Source system, actor, and time reported with the count's observations. Where an
             * inventory count came from: the source system, an external actor ID, and when the
             * event occurred.
             */
            "observation_provenance"?: InventoryCountObservationProvenance;
            /**
             * Whether the count is still open. Applying or canceling a `draft` count ends it.
             * Value enum: "draft", "applied", "canceled".
             */
            "status": "draft" | "applied" | "canceled" | (string & {});
            /**
             * Actions that can change this count now. A draft can be canceled, and applied once
             * every line has an observation. Empty after the count is applied or canceled. []
             * enum: "apply", "cancel". [] (Value): string. Value enum: "apply", "cancel".
             */
            "supported_actions": Array<"apply" | "cancel" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. applied_at (Optional): string or null. RFC3339
         * timestamp. applied_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". applied_at.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. idempotency_key (Optional): string or null. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_count_id (Optional): string or null. Unique identifier for this inventory
         * count, prefixed `invc_`. inventory_count_id.anyOf[1] (Value): string. Unique identifier
         * for this inventory count, prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59".
         * inventory_count_id.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryCountLinePreviousAttributes} or null. Count lines, one for each inventory item
         * being counted. lines.anyOf[1] (Value): Array of {@link
         * InventoryCountLinePreviousAttributes}. Count lines, one for each inventory item being
         * counted. lines.anyOf[1][] (Value): {@link InventoryCountLinePreviousAttributes}.
         * lines.anyOf[2] (Value): null. location_id (Optional): string or null. ID of the Location
         * whose stock is counted. location_id.anyOf[1] (Value): string. ID of the Location whose
         * stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". location_id.anyOf[2]
         * (Value): null. observation_provenance (Optional): {@link
         * InventoryCountObservationProvenancePreviousAttributes} or null. Source system, actor,
         * and time reported with the count's observations. observation_provenance.anyOf[1]
         * (Value): {@link InventoryCountObservationProvenancePreviousAttributes}.
         * observation_provenance.anyOf[2] (Value): null. status (Optional): string or null.
         * Whether the count is still open. Applying or canceling a `draft` count ends it. Value
         * enum: "draft", "applied", "canceled". status.anyOf[1] (Value): string. Whether the count
         * is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
         * "applied", "canceled". status.anyOf[2] (Value): null. supported_actions (Optional):
         * Array of string or null. Actions that can change this count now. A draft can be
         * canceled, and applied once every line has an observation. Empty after the count is
         * applied or canceled. [] enum: "apply", "cancel". supported_actions.anyOf[1] (Value):
         * Array of string. Actions that can change this count now. A draft can be canceled, and
         * applied once every line has an observation. Empty after the count is applied or
         * canceled. [] enum: "apply", "cancel". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "apply", "cancel". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null. Current version
         * of this resource's owned state. Send it as `expected_version` when changing the resource
         * to reject a stale write. version.anyOf[1] (Value): integer. Current version of this
         * resource's owned state. Send it as `expected_version` when changing the resource to
         * reject a stale write. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "applied_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. anyOf[1] (Value): string. The Idempotency-Key of the
             * request that created this resource. `null` when that request sent no key, Flint
             * created the resource, the reader isn't the caller that created it (another app
             * install, a buyer, or the merchant reading an app's or buyer's record), or the caller
             * that created an older record is unknown. Filter its list with `idempotency_key` to
             * find it. Recorded payloads, including replayed responses and webhook events, can
             * return `null`. To find a key that a replay returns as `null`, read the resource.
             * anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Unique identifier for this inventory count, prefixed `invc_`. anyOf[1] (Value):
             * string. Unique identifier for this inventory count, prefixed `invc_`. Example:
             * "invc_01KEZF7C00B47NXRE3ET37QQ59". anyOf[2] (Value): null.
             */
            "inventory_count_id"?: ((string) | (null));
            /**
             * Count lines, one for each inventory item being counted. anyOf[1] (Value): Array of
             * {@link InventoryCountLinePreviousAttributes}. Count lines, one for each inventory
             * item being counted. anyOf[1][] (Value): {@link
             * InventoryCountLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryCountLinePreviousAttributes>) | (null));
            /**
             * ID of the Location whose stock is counted. anyOf[1] (Value): string. ID of the
             * Location whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2]
             * (Value): null.
             */
            "location_id"?: ((string) | (null));
            /**
             * Source system, actor, and time reported with the count's observations. anyOf[1]
             * (Value): {@link InventoryCountObservationProvenancePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "observation_provenance"?: ((InventoryCountObservationProvenancePreviousAttributes) | (null));
            /**
             * Whether the count is still open. Applying or canceling a `draft` count ends it.
             * Value enum: "draft", "applied", "canceled". anyOf[1] (Value): string. Whether the
             * count is still open. Applying or canceling a `draft` count ends it. Value enum:
             * "draft", "applied", "canceled". anyOf[2] (Value): null.
             */
            "status"?: (("draft" | "applied" | "canceled" | (string & {})) | (null));
            /**
             * Actions that can change this count now. A draft can be canceled, and applied once
             * every line has an observation. Empty after the count is applied or canceled. []
             * enum: "apply", "cancel". anyOf[1] (Value): Array of string. Actions that can change
             * this count now. A draft can be canceled, and applied once every line has an
             * observation. Empty after the count is applied or canceled. [] enum: "apply",
             * "cancel". anyOf[1][] (Value): string. Value enum: "apply", "cancel". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"apply" | "cancel" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: uint64. minimum: 1. anyOf[2] (Value):
             * null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_count.updated". */
    "event_type"?: "inventory_count.updated";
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
 * The `inventory_count.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type InventoryCountUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.applied_at (Optional): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * object.inventory_count_id (Required): string. Unique identifier for this inventory count,
     * prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59". object.lines (Required): Array
     * of {@link InventoryCountLine}. Count lines, one for each inventory item being counted.
     * object.lines[] (Value): {@link InventoryCountLine}. One item's line in an inventory count,
     * with the quantities Flint expected, the quantities counted, and the variance applied.
     * object.location_id (Required): string. ID of the Location whose stock is counted. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2". object.observation_provenance (Optional): {@link
     * InventoryCountObservationProvenance}. Source system, actor, and time reported with the
     * count's observations. Where an inventory count came from: the source system, an external
     * actor ID, and when the event occurred. object.status (Required): string. Whether the count
     * is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
     * "applied", "canceled". object.supported_actions (Required): Array of string. Actions that
     * can change this count now. A draft can be canceled, and applied once every line has an
     * observation. Empty after the count is applied or canceled. [] enum: "apply", "cancel".
     * object.supported_actions[] (Value): string. Value enum: "apply", "cancel". object.updated_at
     * (Required): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.version (Required): integer. Current version of this resource's owned state. Send it
     * as `expected_version` when changing the resource to reject a stale write. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.applied_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.applied_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.applied_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of
     * the request that created this resource. `null` when that request sent no key, Flint created
     * the resource, the reader isn't the caller that created it (another app install, a buyer, or
     * the merchant reading an app's or buyer's record), or the caller that created an older record
     * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[1] (Value):
     * string. The Idempotency-Key of the request that created this resource. `null` when that
     * request sent no key, Flint created the resource, the reader isn't the caller that created it
     * (another app install, a buyer, or the merchant reading an app's or buyer's record), or the
     * caller that created an older record is unknown. Filter its list with `idempotency_key` to
     * find it. Recorded payloads, including replayed responses and webhook events, can return
     * `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_count_id (Optional): string or null. Unique identifier for
     * this inventory count, prefixed `invc_`. previous_attributes.inventory_count_id.anyOf[1]
     * (Value): string. Unique identifier for this inventory count, prefixed `invc_`. Example:
     * "invc_01KEZF7C00B47NXRE3ET37QQ59". previous_attributes.inventory_count_id.anyOf[2] (Value):
     * null. previous_attributes.lines (Optional): Array of {@link
     * InventoryCountLinePreviousAttributes} or null. Count lines, one for each inventory item
     * being counted. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryCountLinePreviousAttributes}. Count lines, one for each inventory item being
     * counted. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryCountLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value): null.
     * previous_attributes.location_id (Optional): string or null. ID of the Location whose stock
     * is counted. previous_attributes.location_id.anyOf[1] (Value): string. ID of the Location
     * whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.location_id.anyOf[2] (Value): null.
     * previous_attributes.observation_provenance (Optional): {@link
     * InventoryCountObservationProvenancePreviousAttributes} or null. Source system, actor, and
     * time reported with the count's observations.
     * previous_attributes.observation_provenance.anyOf[1] (Value): {@link
     * InventoryCountObservationProvenancePreviousAttributes}.
     * previous_attributes.observation_provenance.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Whether the count is still open.
     * Applying or canceling a `draft` count ends it. Value enum: "draft", "applied", "canceled".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the count is still open.
     * Applying or canceling a `draft` count ends it. Value enum: "draft", "applied", "canceled".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this count now. A draft can be
     * canceled, and applied once every line has an observation. Empty after the count is applied
     * or canceled. [] enum: "apply", "cancel". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Actions that can change this count now. A draft can be canceled,
     * and applied once every line has an observation. Empty after the count is applied or
     * canceled. [] enum: "apply", "cancel". previous_attributes.supported_actions.anyOf[1][]
     * (Value): string. Value enum: "apply", "cancel".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Current version of this resource's owned state. Send it as
     * `expected_version` when changing the resource to reject a stale write.
     * previous_attributes.version.anyOf[1] (Value): integer. Current version of this resource's
     * owned state. Send it as `expected_version` when changing the resource to reject a stale
     * write. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * applied_at (Optional): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at (Required): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". idempotency_key (Optional): string or null.
         * The Idempotency-Key of the request that created this resource. `null` when that request
         * sent no key, Flint created the resource, the reader isn't the caller that created it
         * (another app install, a buyer, or the merchant reading an app's or buyer's record), or
         * the caller that created an older record is unknown. Filter its list with
         * `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. inventory_count_id (Required): string. Unique identifier for this
         * inventory count, prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59". lines
         * (Required): Array of {@link InventoryCountLine}. Count lines, one for each inventory
         * item being counted. lines[] (Value): {@link InventoryCountLine}. One item's line in an
         * inventory count, with the quantities Flint expected, the quantities counted, and the
         * variance applied. location_id (Required): string. ID of the Location whose stock is
         * counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". observation_provenance (Optional):
         * {@link InventoryCountObservationProvenance}. Source system, actor, and time reported
         * with the count's observations. Where an inventory count came from: the source system, an
         * external actor ID, and when the event occurred. status (Required): string. Whether the
         * count is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
         * "applied", "canceled". supported_actions (Required): Array of string. Actions that can
         * change this count now. A draft can be canceled, and applied once every line has an
         * observation. Empty after the count is applied or canceled. [] enum: "apply", "cancel".
         * supported_actions[] (Value): string. Value enum: "apply", "cancel". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: uint64. minimum: 1.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "applied_at"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource.
             */
            "idempotency_key"?: string | null;
            /**
             * Unique identifier for this inventory count, prefixed `invc_`. Example:
             * "invc_01KEZF7C00B47NXRE3ET37QQ59".
             */
            "inventory_count_id": string;
            /**
             * Count lines, one for each inventory item being counted. [] (Value): {@link
             * InventoryCountLine}. One item's line in an inventory count, with the quantities
             * Flint expected, the quantities counted, and the variance applied.
             */
            "lines": Array<InventoryCountLine>;
            /**
             * ID of the Location whose stock is counted. Example:
             * "loc_01KEZF7C00CMHRRYA3MV996JB2".
             */
            "location_id": string;
            /**
             * Source system, actor, and time reported with the count's observations. Where an
             * inventory count came from: the source system, an external actor ID, and when the
             * event occurred.
             */
            "observation_provenance"?: InventoryCountObservationProvenance;
            /**
             * Whether the count is still open. Applying or canceling a `draft` count ends it.
             * Value enum: "draft", "applied", "canceled".
             */
            "status": "draft" | "applied" | "canceled" | (string & {});
            /**
             * Actions that can change this count now. A draft can be canceled, and applied once
             * every line has an observation. Empty after the count is applied or canceled. []
             * enum: "apply", "cancel". [] (Value): string. Value enum: "apply", "cancel".
             */
            "supported_actions": Array<"apply" | "cancel" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. applied_at (Optional): string or null. RFC3339
         * timestamp. applied_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". applied_at.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. idempotency_key (Optional): string or null. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_count_id (Optional): string or null. Unique identifier for this inventory
         * count, prefixed `invc_`. inventory_count_id.anyOf[1] (Value): string. Unique identifier
         * for this inventory count, prefixed `invc_`. Example: "invc_01KEZF7C00B47NXRE3ET37QQ59".
         * inventory_count_id.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryCountLinePreviousAttributes} or null. Count lines, one for each inventory item
         * being counted. lines.anyOf[1] (Value): Array of {@link
         * InventoryCountLinePreviousAttributes}. Count lines, one for each inventory item being
         * counted. lines.anyOf[1][] (Value): {@link InventoryCountLinePreviousAttributes}.
         * lines.anyOf[2] (Value): null. location_id (Optional): string or null. ID of the Location
         * whose stock is counted. location_id.anyOf[1] (Value): string. ID of the Location whose
         * stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". location_id.anyOf[2]
         * (Value): null. observation_provenance (Optional): {@link
         * InventoryCountObservationProvenancePreviousAttributes} or null. Source system, actor,
         * and time reported with the count's observations. observation_provenance.anyOf[1]
         * (Value): {@link InventoryCountObservationProvenancePreviousAttributes}.
         * observation_provenance.anyOf[2] (Value): null. status (Optional): string or null.
         * Whether the count is still open. Applying or canceling a `draft` count ends it. Value
         * enum: "draft", "applied", "canceled". status.anyOf[1] (Value): string. Whether the count
         * is still open. Applying or canceling a `draft` count ends it. Value enum: "draft",
         * "applied", "canceled". status.anyOf[2] (Value): null. supported_actions (Optional):
         * Array of string or null. Actions that can change this count now. A draft can be
         * canceled, and applied once every line has an observation. Empty after the count is
         * applied or canceled. [] enum: "apply", "cancel". supported_actions.anyOf[1] (Value):
         * Array of string. Actions that can change this count now. A draft can be canceled, and
         * applied once every line has an observation. Empty after the count is applied or
         * canceled. [] enum: "apply", "cancel". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "apply", "cancel". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null. Current version
         * of this resource's owned state. Send it as `expected_version` when changing the resource
         * to reject a stale write. version.anyOf[1] (Value): integer. Current version of this
         * resource's owned state. Send it as `expected_version` when changing the resource to
         * reject a stale write. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "applied_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. anyOf[1] (Value): string. The Idempotency-Key of the
             * request that created this resource. `null` when that request sent no key, Flint
             * created the resource, the reader isn't the caller that created it (another app
             * install, a buyer, or the merchant reading an app's or buyer's record), or the caller
             * that created an older record is unknown. Filter its list with `idempotency_key` to
             * find it. Recorded payloads, including replayed responses and webhook events, can
             * return `null`. To find a key that a replay returns as `null`, read the resource.
             * anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Unique identifier for this inventory count, prefixed `invc_`. anyOf[1] (Value):
             * string. Unique identifier for this inventory count, prefixed `invc_`. Example:
             * "invc_01KEZF7C00B47NXRE3ET37QQ59". anyOf[2] (Value): null.
             */
            "inventory_count_id"?: ((string) | (null));
            /**
             * Count lines, one for each inventory item being counted. anyOf[1] (Value): Array of
             * {@link InventoryCountLinePreviousAttributes}. Count lines, one for each inventory
             * item being counted. anyOf[1][] (Value): {@link
             * InventoryCountLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryCountLinePreviousAttributes>) | (null));
            /**
             * ID of the Location whose stock is counted. anyOf[1] (Value): string. ID of the
             * Location whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2]
             * (Value): null.
             */
            "location_id"?: ((string) | (null));
            /**
             * Source system, actor, and time reported with the count's observations. anyOf[1]
             * (Value): {@link InventoryCountObservationProvenancePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "observation_provenance"?: ((InventoryCountObservationProvenancePreviousAttributes) | (null));
            /**
             * Whether the count is still open. Applying or canceling a `draft` count ends it.
             * Value enum: "draft", "applied", "canceled". anyOf[1] (Value): string. Whether the
             * count is still open. Applying or canceling a `draft` count ends it. Value enum:
             * "draft", "applied", "canceled". anyOf[2] (Value): null.
             */
            "status"?: (("draft" | "applied" | "canceled" | (string & {})) | (null));
            /**
             * Actions that can change this count now. A draft can be canceled, and applied once
             * every line has an observation. Empty after the count is applied or canceled. []
             * enum: "apply", "cancel". anyOf[1] (Value): Array of string. Actions that can change
             * this count now. A draft can be canceled, and applied once every line has an
             * observation. Empty after the count is applied or canceled. [] enum: "apply",
             * "cancel". anyOf[1][] (Value): string. Value enum: "apply", "cancel". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"apply" | "cancel" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: uint64. minimum: 1. anyOf[2] (Value):
             * null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_count.updated". */
    "event_type"?: "inventory_count.updated";
});
export type InventoryCountsApplyParams = (InputValue<ApplyInventoryCountRequestInput> | {
    "expected_version"?: never;
})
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
export type InventoryCountsCancelParams = (InputValue<CancelInventoryCountRequestInput> | {
    "expected_version"?: never;
})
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
export type InventoryCountsCreateParams = (InputValue<CreateInventoryCountRequestInput>)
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
export type InventoryCountsGetParams = DisputesAcceptParams;
export type InventoryCountsListParams = {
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
     * Filter by a counted inventory item. pattern: ^invi_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id"?: InputValue<string>;
    /**
     * Filter by Location. pattern: ^loc_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: InputValue<string>;
    /**
     * Filter by count status. Values are trimmed and deduplicated in first-seen order; empty or
     * unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "draft", "applied", "canceled". Value enum: "draft", "applied", "canceled".
     * anyOf[1] (Value): Array of string. minItems: 1. [] enum: "draft", "applied", "canceled".
     * anyOf[1][] (Value): string. Value enum: "draft", "applied", "canceled". anyOf[2] (Value):
     * string. Value enum: "draft", "applied", "canceled".
     */
    "status"?: InputValue<("draft" | "applied" | "canceled") | readonly ("draft" | "applied" | "canceled")[]>;
    /**
     * Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is
     * exact and case-sensitive. Returns only resources created in your caller namespace, plus
     * resources created before caller scoping under the original key. Returns current authorized
     * resources, not the recorded response. A pending resource does not prove that the operation
     * succeeded, and an empty list does not prove that it had no effect. A match can show
     * `idempotency_key: null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * minLength: 1. maxLength: 255. pattern: ^[^\x00\r\n]*[^\x00\t\n\v\f\r ][^\x00\r\n]*$.
     */
    "idempotency_key"?: InputValue<string>;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on applied_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "applied_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on applied_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "applied_before"?: InputValue<string | globalThis.Date>;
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
export type InventoryCountsUpdateParams = (InputValue<UpdateInventoryCountRequestInput>)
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
/**
 * A stock-keeping unit that inventory quantities are tracked against. Catalog variants reference
 * an inventory item rather than carrying their own counter.
 */
export type InventoryItem = {
    /**
     * Backorder settings shared by every variant using this inventory item. Backorder settings
     * shared by every variant using an inventory item.
     */
    "backorder": BackorderPolicy;
    /** Optional searchable barcode. */
    "barcode"?: string;
    /** Time the inventory item was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /** Stable inventory item ID. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". */
    "inventory_item_id": string;
    /**
     * Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys starting with
     * flint_ are reserved for Flint and are not returned. Writes follow the limits on
     * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /** Merchant-facing inventory item name. */
    "name": string;
    /** Optional searchable stock-keeping unit. */
    "sku"?: string;
    /** Current inventory item lifecycle status. Value enum: "active", "inactive", "archived". */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** Time the inventory item last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /** Optimistic-concurrency version for item writes. Format: uint64. minimum: 1. */
    "version": number;
};
/**
 * Inventory item details you supply when creating an inventory item for a product variant: `name`,
 * `sku`, `barcode`, and metadata.
 */
export type InventoryItemCreateRequest = {
    /** Barcode assigned to the new inventory item. minLength: 1. maxLength: 255. */
    "barcode"?: string;
    /**
     * Caller-owned metadata for the new inventory item. Caller-owned key-value data for a new or
     * replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode
     * code points, values are 1 to 4096 Unicode code points, and keys plus values total at most
     * 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved
     * for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataMap;
    /**
     * Name of the inventory item to create for this variant. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name": string;
    /** Stock keeping unit assigned to the new inventory item. minLength: 1. maxLength: 255. */
    "sku"?: string;
};
/**
 * Inventory item details you supply when creating an inventory item for a product variant: `name`,
 * `sku`, `barcode`, and metadata.
 */
export type InventoryItemCreateRequestInput = {
    /** Barcode assigned to the new inventory item. minLength: 1. maxLength: 255. */
    "barcode"?: string;
    /**
     * Caller-owned metadata for the new inventory item. Caller-owned key-value data for a new or
     * replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode
     * code points, values are 1 to 4096 Unicode code points, and keys plus values total at most
     * 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved
     * for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataRequestInput;
    /**
     * Name of the inventory item to create for this variant. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name": string;
    /** Stock keeping unit assigned to the new inventory item. minLength: 1. maxLength: 255. */
    "sku"?: string;
};
/** A page of `InventoryItem` objects. */
export type InventoryItemListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * InventoryItem}. A stock-keeping unit that inventory quantities are tracked against. Catalog
     * variants reference an inventory item rather than carrying their own counter.
     */
    "data": Array<InventoryItem>;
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
export type InventoryItemPreviousAttributes = {
    /**
     * Backorder settings shared by every variant using this inventory item. anyOf[1] (Value):
     * {@link BackorderPolicyPreviousAttributes}. anyOf[2] (Value): null.
     */
    "backorder"?: ((BackorderPolicyPreviousAttributes) | (null));
    /**
     * Optional searchable barcode. anyOf[1] (Value): string. Optional searchable barcode. anyOf[2]
     * (Value): null.
     */
    "barcode"?: ((string) | (null));
    /**
     * Time the inventory item was created. anyOf[1] (Value): string. Time the inventory item was
     * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "created_at"?: ((string) | (null));
    /**
     * Caller-owned identifier for this resource in an external system. anyOf[1] (Value): string.
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Stable inventory item ID. anyOf[1] (Value): string. Stable inventory item ID. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY". anyOf[2] (Value): null.
     */
    "inventory_item_id"?: ((string) | (null));
    /** Caller-owned metadata. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null. */
    "metadata"?: ((MetadataMap) | (null));
    /**
     * Merchant-facing inventory item name. anyOf[1] (Value): string. Merchant-facing inventory
     * item name. anyOf[2] (Value): null.
     */
    "name"?: ((string) | (null));
    /**
     * Optional searchable stock-keeping unit. anyOf[1] (Value): string. Optional searchable
     * stock-keeping unit. anyOf[2] (Value): null.
     */
    "sku"?: ((string) | (null));
    /**
     * Current inventory item lifecycle status. Value enum: "active", "inactive", "archived".
     * anyOf[1] (Value): string. Current inventory item lifecycle status. Value enum: "active",
     * "inactive", "archived". anyOf[2] (Value): null.
     */
    "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
    /**
     * Time the inventory item last changed. anyOf[1] (Value): string. Time the inventory item last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "updated_at"?: ((string) | (null));
    /**
     * Optimistic-concurrency version for item writes. anyOf[1] (Value): integer.
     * Optimistic-concurrency version for item writes. Format: uint64. minimum: 1. anyOf[2]
     * (Value): null.
     */
    "version"?: ((number) | (null));
};
/** A response containing `InventoryItem` data. */
export type InventoryItemResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A stock-keeping unit
     * that inventory quantities are tracked against. Catalog variants reference an inventory item
     * rather than carrying their own counter.
     */
    "data": InventoryItem;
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
export type InventoryItemsCreateParams = (InputValue<CreateInventoryItemRequestInput>)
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
export type InventoryItemsDeleteParams = InventoryAllocationPoliciesDeleteParams;
export type InventoryItemsGetParams = DisputesAcceptParams;
export type InventoryItemsListParams = {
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
    /** Filter by exact SKU. */
    "sku"?: InputValue<string>;
    /** Filter by exact barcode. */
    "barcode"?: InputValue<string>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /** Search inventory item ID, external reference ID, name, SKU, or barcode. maxLength: 255. */
    "query"?: InputValue<string>;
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
export type InventoryItemsUpdateParams = (InputValue<UpdateInventoryItemRequestInput>)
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
/** The quantity state of one inventory item at one Location. */
export type InventoryLevel = {
    /**
     * Derived and never written: on_hand minus unavailable, held, committed, and safety stock,
     * never below 0. See shortage_quantity for the excess. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     */
    "available_quantity": number;
    /**
     * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "backordered_quantity": number;
    /** Advances only when held or committed quantities change. Format: int64. minimum: 0. */
    "claim_version": number;
    /**
     * Units promised to accepted orders. Still physically present until fulfillment consumes them.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     */
    "committed_quantity": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     */
    "damaged_quantity": number;
    /**
     * Units claimed by an open reservation that has not been committed. Whole-number quantity;
     * fractional quantities are not supported. Format: int64.
     */
    "held_quantity": number;
    /**
     * Units recorded as inbound but not yet on hand. Does not count toward availability.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     */
    "incoming_quantity": number;
    /**
     * The inventory item this level belongs to. Present only when the list request asked for
     * expand=inventory_item. A stock-keeping unit that inventory quantities are tracked against.
     * Catalog variants reference an inventory item rather than carrying their own counter.
     */
    "inventory_item"?: InventoryItem;
    /** ID of the inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". */
    "inventory_item_id": string;
    /**
     * Unique identifier for this inventory level, prefixed `invl_`. Example:
     * "invl_01KEZF7C00H201XZXKRX5KMDDE".
     */
    "inventory_level_id": string;
    /** ID of the Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "location_id": string;
    /**
     * Units physically present at the Location, in any condition. Whole-number quantity;
     * fractional quantities are not supported. Format: int64.
     */
    "on_hand_quantity": number;
    /** Advances only when on-hand or condition quantities change. Format: int64. minimum: 0. */
    "physical_version": number;
    /**
     * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     */
    "quality_control_quantity": number;
    /**
     * On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     */
    "quarantined_quantity": number;
    /**
     * Buffer withheld from allocation. Change it with PATCH
     * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities are
     * not supported. Format: int64.
     */
    "safety_stock_quantity": number;
    /**
     * Derived: claims exceeding sellable physical stock. Positive only after stock is lost,
     * damaged, or corrected down. Whole-number quantity; fractional quantities are not supported.
     * Format: int64.
     */
    "shortage_quantity": number;
    /**
     * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     */
    "unavailable_on_hand_quantity": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Changes on every quantity or claim change at this level, including holds and commits. Read
     * it immediately before a PATCH. A level that a counted adjustment creates without a quantity
     * change starts at version 0. Format: int64. minimum: 0.
     */
    "version": number;
};
/** A page of `InventoryLevel` objects. */
export type InventoryLevelListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * InventoryLevel}. The quantity state of one inventory item at one Location.
     */
    "data": Array<InventoryLevel>;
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
/** A response containing `InventoryLevel` data. */
export type InventoryLevelResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The quantity state of
     * one inventory item at one Location.
     */
    "data": InventoryLevel;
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
export type InventoryLevelShortageDetectedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_quantity": number;
            "backordered_quantity": number;
            "claim_version": number;
            "committed_quantity": number;
            "created_at": string;
            "damaged_quantity": number;
            "held_quantity": number;
            "incoming_quantity": number;
            "inventory_item"?: InventoryItem;
            "inventory_item_id": string;
            "inventory_level_id": string;
            "location_id": string;
            "on_hand_quantity": number;
            "physical_version": number;
            "quality_control_quantity": number;
            "quarantined_quantity": number;
            "safety_stock_quantity": number;
            "shortage_quantity": number;
            "unavailable_on_hand_quantity": number;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_quantity"?: ((number) | (null));
            "backordered_quantity"?: ((number) | (null));
            "claim_version"?: ((number) | (null));
            "committed_quantity"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "damaged_quantity"?: ((number) | (null));
            "held_quantity"?: ((number) | (null));
            "incoming_quantity"?: ((number) | (null));
            "inventory_item"?: ((InventoryItemPreviousAttributes) | (null));
            "inventory_item_id"?: ((string) | (null));
            "inventory_level_id"?: ((string) | (null));
            "location_id"?: ((string) | (null));
            "on_hand_quantity"?: ((number) | (null));
            "physical_version"?: ((number) | (null));
            "quality_control_quantity"?: ((number) | (null));
            "quarantined_quantity"?: ((number) | (null));
            "safety_stock_quantity"?: ((number) | (null));
            "shortage_quantity"?: ((number) | (null));
            "unavailable_on_hand_quantity"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_level.shortage_detected";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_quantity": number;
            "backordered_quantity": number;
            "claim_version": number;
            "committed_quantity": number;
            "created_at": string;
            "damaged_quantity": number;
            "held_quantity": number;
            "incoming_quantity": number;
            "inventory_item"?: InventoryItem;
            "inventory_item_id": string;
            "inventory_level_id": string;
            "location_id": string;
            "on_hand_quantity": number;
            "physical_version": number;
            "quality_control_quantity": number;
            "quarantined_quantity": number;
            "safety_stock_quantity": number;
            "shortage_quantity": number;
            "unavailable_on_hand_quantity": number;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_quantity"?: ((number) | (null));
            "backordered_quantity"?: ((number) | (null));
            "claim_version"?: ((number) | (null));
            "committed_quantity"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "damaged_quantity"?: ((number) | (null));
            "held_quantity"?: ((number) | (null));
            "incoming_quantity"?: ((number) | (null));
            "inventory_item"?: ((InventoryItemPreviousAttributes) | (null));
            "inventory_item_id"?: ((string) | (null));
            "inventory_level_id"?: ((string) | (null));
            "location_id"?: ((string) | (null));
            "on_hand_quantity"?: ((number) | (null));
            "physical_version"?: ((number) | (null));
            "quality_control_quantity"?: ((number) | (null));
            "quarantined_quantity"?: ((number) | (null));
            "safety_stock_quantity"?: ((number) | (null));
            "shortage_quantity"?: ((number) | (null));
            "unavailable_on_hand_quantity"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_level.shortage_detected";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_level.shortage_detected";
});
/**
 * The `inventory_level.shortage_detected` webhook payload for the `installed_merchants` event
 * source. Fields shared by partner webhook payloads.
 */
export type InventoryLevelShortageDetectedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_quantity (Required): integer. Derived and never written:
     * on_hand minus unavailable, held, committed, and safety stock, never below 0. See
     * shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. object.backordered_quantity (Required): integer. Whole-number
     * quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     * object.claim_version (Required): integer. Advances only when held or committed quantities
     * change. Format: int64. minimum: 0. object.committed_quantity (Required): integer. Units
     * promised to accepted orders. Still physically present until fulfillment consumes them.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.damaged_quantity (Required): integer. On-hand units known to
     * be damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * Format: int64. object.held_quantity (Required): integer. Units claimed by an open
     * reservation that has not been committed. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. object.incoming_quantity (Required): integer. Units recorded
     * as inbound but not yet on hand. Does not count toward availability. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. object.inventory_item (Optional):
     * {@link InventoryItem}. The inventory item this level belongs to. Present only when the list
     * request asked for expand=inventory_item. A stock-keeping unit that inventory quantities are
     * tracked against. Catalog variants reference an inventory item rather than carrying their own
     * counter. object.inventory_item_id (Required): string. ID of the inventory item the stock is
     * for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". object.inventory_level_id (Required):
     * string. Unique identifier for this inventory level, prefixed `invl_`. Example:
     * "invl_01KEZF7C00H201XZXKRX5KMDDE". object.location_id (Required): string. ID of the Location
     * that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". object.on_hand_quantity
     * (Required): integer. Units physically present at the Location, in any condition.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.physical_version (Required): integer. Advances only when on-hand or condition
     * quantities change. Format: int64. minimum: 0. object.quality_control_quantity (Required):
     * integer. On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. object.quarantined_quantity (Required):
     * integer. On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. object.safety_stock_quantity (Required):
     * integer. Buffer withheld from allocation. Change it with PATCH
     * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. object.shortage_quantity (Required): integer. Derived: claims
     * exceeding sellable physical stock. Positive only after stock is lost, damaged, or corrected
     * down. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.unavailable_on_hand_quantity (Required): integer. Derived: quality_control + damaged
     * + quarantined. Whole-number quantity; fractional quantities are not supported. Format:
     * int64. object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.version (Required): integer. Changes on every quantity or
     * claim change at this level, including holds and commits. Read it immediately before a PATCH.
     * A level that a counted adjustment creates without a quantity change starts at version 0.
     * Format: int64. minimum: 0. previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.available_quantity (Optional): integer or null. Derived and
     * never written: on_hand minus unavailable, held, committed, and safety stock, never below 0.
     * See shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.available_quantity.anyOf[1] (Value): integer. Derived and
     * never written: on_hand minus unavailable, held, committed, and safety stock, never below 0.
     * See shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.available_quantity.anyOf[2] (Value): null.
     * previous_attributes.backordered_quantity (Optional): integer or null. Whole-number quantity;
     * fractional quantities are not supported. previous_attributes.backordered_quantity.anyOf[1]
     * (Value): integer. Whole-number quantity; fractional quantities are not supported. Format:
     * int64. minimum: 0. previous_attributes.backordered_quantity.anyOf[2] (Value): null.
     * previous_attributes.claim_version (Optional): integer or null. Advances only when held or
     * committed quantities change. previous_attributes.claim_version.anyOf[1] (Value): integer.
     * Advances only when held or committed quantities change. Format: int64. minimum: 0.
     * previous_attributes.claim_version.anyOf[2] (Value): null.
     * previous_attributes.committed_quantity (Optional): integer or null. Units promised to
     * accepted orders. Still physically present until fulfillment consumes them. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.committed_quantity.anyOf[1] (Value): integer. Units promised to accepted
     * orders. Still physically present until fulfillment consumes them. Whole-number quantity;
     * fractional quantities are not supported. Format: int64.
     * previous_attributes.committed_quantity.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.damaged_quantity (Optional): integer or null. On-hand units known
     * to be damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.damaged_quantity.anyOf[1] (Value): integer. On-hand units known to be
     * damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * Format: int64. previous_attributes.damaged_quantity.anyOf[2] (Value): null.
     * previous_attributes.held_quantity (Optional): integer or null. Units claimed by an open
     * reservation that has not been committed. Whole-number quantity; fractional quantities are
     * not supported. previous_attributes.held_quantity.anyOf[1] (Value): integer. Units claimed by
     * an open reservation that has not been committed. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. previous_attributes.held_quantity.anyOf[2]
     * (Value): null. previous_attributes.incoming_quantity (Optional): integer or null. Units
     * recorded as inbound but not yet on hand. Does not count toward availability. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.incoming_quantity.anyOf[1] (Value): integer. Units recorded as inbound
     * but not yet on hand. Does not count toward availability. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. previous_attributes.incoming_quantity.anyOf[2]
     * (Value): null. previous_attributes.inventory_item (Optional): {@link
     * InventoryItemPreviousAttributes} or null. The inventory item this level belongs to. Present
     * only when the list request asked for expand=inventory_item.
     * previous_attributes.inventory_item.anyOf[1] (Value): {@link
     * InventoryItemPreviousAttributes}. previous_attributes.inventory_item.anyOf[2] (Value): null.
     * previous_attributes.inventory_item_id (Optional): string or null. ID of the inventory item
     * the stock is for. previous_attributes.inventory_item_id.anyOf[1] (Value): string. ID of the
     * inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     * previous_attributes.inventory_item_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_level_id (Optional): string or null. Unique identifier for
     * this inventory level, prefixed `invl_`. previous_attributes.inventory_level_id.anyOf[1]
     * (Value): string. Unique identifier for this inventory level, prefixed `invl_`. Example:
     * "invl_01KEZF7C00H201XZXKRX5KMDDE". previous_attributes.inventory_level_id.anyOf[2] (Value):
     * null. previous_attributes.location_id (Optional): string or null. ID of the Location that
     * holds the stock. previous_attributes.location_id.anyOf[1] (Value): string. ID of the
     * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.location_id.anyOf[2] (Value): null. previous_attributes.on_hand_quantity
     * (Optional): integer or null. Units physically present at the Location, in any condition.
     * Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.on_hand_quantity.anyOf[1] (Value): integer. Units physically present at
     * the Location, in any condition. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.on_hand_quantity.anyOf[2] (Value): null.
     * previous_attributes.physical_version (Optional): integer or null. Advances only when on-hand
     * or condition quantities change. previous_attributes.physical_version.anyOf[1] (Value):
     * integer. Advances only when on-hand or condition quantities change. Format: int64. minimum:
     * 0. previous_attributes.physical_version.anyOf[2] (Value): null.
     * previous_attributes.quality_control_quantity (Optional): integer or null. On-hand units
     * awaiting inspection. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.quality_control_quantity.anyOf[1] (Value): integer. On-hand
     * units awaiting inspection. Not sellable. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. previous_attributes.quality_control_quantity.anyOf[2] (Value):
     * null. previous_attributes.quarantined_quantity (Optional): integer or null. On-hand units
     * isolated for review. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.quarantined_quantity.anyOf[1] (Value): integer. On-hand units
     * isolated for review. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.quarantined_quantity.anyOf[2] (Value): null.
     * previous_attributes.safety_stock_quantity (Optional): integer or null. Buffer withheld from
     * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.safety_stock_quantity.anyOf[1] (Value): integer. Buffer withheld from
     * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
     * quantity; fractional quantities are not supported. Format: int64.
     * previous_attributes.safety_stock_quantity.anyOf[2] (Value): null.
     * previous_attributes.shortage_quantity (Optional): integer or null. Derived: claims exceeding
     * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
     * Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.shortage_quantity.anyOf[1] (Value): integer. Derived: claims exceeding
     * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * previous_attributes.shortage_quantity.anyOf[2] (Value): null.
     * previous_attributes.unavailable_on_hand_quantity (Optional): integer or null. Derived:
     * quality_control + damaged + quarantined. Whole-number quantity; fractional quantities are
     * not supported. previous_attributes.unavailable_on_hand_quantity.anyOf[1] (Value): integer.
     * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     * previous_attributes.unavailable_on_hand_quantity.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Changes on every quantity or
     * claim change at this level, including holds and commits. Read it immediately before a PATCH.
     * A level that a counted adjustment creates without a quantity change starts at version 0.
     * previous_attributes.version.anyOf[1] (Value): integer. Changes on every quantity or claim
     * change at this level, including holds and commits. Read it immediately before a PATCH. A
     * level that a counted adjustment creates without a quantity change starts at version 0.
     * Format: int64. minimum: 0. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Derived and never written: on_hand minus
         * unavailable, held, committed, and safety stock, never below 0. See shortage_quantity for
         * the excess. Whole-number quantity; fractional quantities are not supported. Format:
         * int64. backordered_quantity (Required): integer. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. minimum: 0. claim_version (Required):
         * integer. Advances only when held or committed quantities change. Format: int64. minimum:
         * 0. committed_quantity (Required): integer. Units promised to accepted orders. Still
         * physically present until fulfillment consumes them. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". damaged_quantity
         * (Required): integer. On-hand units known to be damaged. Not sellable. Whole-number
         * quantity; fractional quantities are not supported. Format: int64. held_quantity
         * (Required): integer. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * incoming_quantity (Required): integer. Units recorded as inbound but not yet on hand.
         * Does not count toward availability. Whole-number quantity; fractional quantities are not
         * supported. Format: int64. inventory_item (Optional): {@link InventoryItem}. The
         * inventory item this level belongs to. Present only when the list request asked for
         * expand=inventory_item. A stock-keeping unit that inventory quantities are tracked
         * against. Catalog variants reference an inventory item rather than carrying their own
         * counter. inventory_item_id (Required): string. ID of the inventory item the stock is
         * for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". inventory_level_id (Required): string.
         * Unique identifier for this inventory level, prefixed `invl_`. Example:
         * "invl_01KEZF7C00H201XZXKRX5KMDDE". location_id (Required): string. ID of the Location
         * that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". on_hand_quantity
         * (Required): integer. Units physically present at the Location, in any condition.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * physical_version (Required): integer. Advances only when on-hand or condition quantities
         * change. Format: int64. minimum: 0. quality_control_quantity (Required): integer. On-hand
         * units awaiting inspection. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. quarantined_quantity (Required): integer. On-hand
         * units isolated for review. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. safety_stock_quantity (Required): integer. Buffer
         * withheld from allocation. Change it with PATCH
         * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. shortage_quantity (Required): integer. Derived: claims
         * exceeding sellable physical stock. Positive only after stock is lost, damaged, or
         * corrected down. Whole-number quantity; fractional quantities are not supported. Format:
         * int64. unavailable_on_hand_quantity (Required): integer. Derived: quality_control +
         * damaged + quarantined. Whole-number quantity; fractional quantities are not supported.
         * Format: int64. updated_at (Required): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". version (Required): integer. Changes on every quantity
         * or claim change at this level, including holds and commits. Read it immediately before a
         * PATCH. A level that a counted adjustment creates without a quantity change starts at
         * version 0. Format: int64. minimum: 0.
         */
        "object": {
            /**
             * Derived and never written: on_hand minus unavailable, held, committed, and safety
             * stock, never below 0. See shortage_quantity for the excess. Whole-number quantity;
             * fractional quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /**
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * minimum: 0.
             */
            "backordered_quantity": number;
            /**
             * Advances only when held or committed quantities change. Format: int64. minimum: 0.
             */
            "claim_version": number;
            /**
             * Units promised to accepted orders. Still physically present until fulfillment
             * consumes them. Whole-number quantity; fractional quantities are not supported.
             * Format: int64.
             */
            "committed_quantity": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "damaged_quantity": number;
            /**
             * Units claimed by an open reservation that has not been committed. Whole-number
             * quantity; fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Units recorded as inbound but not yet on hand. Does not count toward availability.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             */
            "incoming_quantity": number;
            /**
             * The inventory item this level belongs to. Present only when the list request asked
             * for expand=inventory_item. A stock-keeping unit that inventory quantities are
             * tracked against. Catalog variants reference an inventory item rather than carrying
             * their own counter.
             */
            "inventory_item"?: InventoryItem;
            /**
             * ID of the inventory item the stock is for. Example:
             * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
             */
            "inventory_item_id": string;
            /**
             * Unique identifier for this inventory level, prefixed `invl_`. Example:
             * "invl_01KEZF7C00H201XZXKRX5KMDDE".
             */
            "inventory_level_id": string;
            /**
             * ID of the Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             */
            "location_id": string;
            /**
             * Units physically present at the Location, in any condition. Whole-number quantity;
             * fractional quantities are not supported. Format: int64.
             */
            "on_hand_quantity": number;
            /**
             * Advances only when on-hand or condition quantities change. Format: int64. minimum:
             * 0.
             */
            "physical_version": number;
            /**
             * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "quality_control_quantity": number;
            /**
             * On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "quarantined_quantity": number;
            /**
             * Buffer withheld from allocation. Change it with PATCH
             * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "safety_stock_quantity": number;
            /**
             * Derived: claims exceeding sellable physical stock. Positive only after stock is
             * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are
             * not supported. Format: int64.
             */
            "shortage_quantity": number;
            /**
             * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "unavailable_on_hand_quantity": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. available_quantity (Optional): integer or null.
         * Derived and never written: on_hand minus unavailable, held, committed, and safety stock,
         * never below 0. See shortage_quantity for the excess. Whole-number quantity; fractional
         * quantities are not supported. available_quantity.anyOf[1] (Value): integer. Derived and
         * never written: on_hand minus unavailable, held, committed, and safety stock, never below
         * 0. See shortage_quantity for the excess. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. available_quantity.anyOf[2] (Value): null.
         * backordered_quantity (Optional): integer or null. Whole-number quantity; fractional
         * quantities are not supported. backordered_quantity.anyOf[1] (Value): integer.
         * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum:
         * 0. backordered_quantity.anyOf[2] (Value): null. claim_version (Optional): integer or
         * null. Advances only when held or committed quantities change. claim_version.anyOf[1]
         * (Value): integer. Advances only when held or committed quantities change. Format: int64.
         * minimum: 0. claim_version.anyOf[2] (Value): null. committed_quantity (Optional): integer
         * or null. Units promised to accepted orders. Still physically present until fulfillment
         * consumes them. Whole-number quantity; fractional quantities are not supported.
         * committed_quantity.anyOf[1] (Value): integer. Units promised to accepted orders. Still
         * physically present until fulfillment consumes them. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. committed_quantity.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. damaged_quantity (Optional): integer or null. On-hand
         * units known to be damaged. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. damaged_quantity.anyOf[1] (Value): integer. On-hand units known to be
         * damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
         * Format: int64. damaged_quantity.anyOf[2] (Value): null. held_quantity (Optional):
         * integer or null. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. held_quantity.anyOf[1]
         * (Value): integer. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * held_quantity.anyOf[2] (Value): null. incoming_quantity (Optional): integer or null.
         * Units recorded as inbound but not yet on hand. Does not count toward availability.
         * Whole-number quantity; fractional quantities are not supported.
         * incoming_quantity.anyOf[1] (Value): integer. Units recorded as inbound but not yet on
         * hand. Does not count toward availability. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. incoming_quantity.anyOf[2] (Value): null.
         * inventory_item (Optional): {@link InventoryItemPreviousAttributes} or null. The
         * inventory item this level belongs to. Present only when the list request asked for
         * expand=inventory_item. inventory_item.anyOf[1] (Value): {@link
         * InventoryItemPreviousAttributes}. inventory_item.anyOf[2] (Value): null.
         * inventory_item_id (Optional): string or null. ID of the inventory item the stock is for.
         * inventory_item_id.anyOf[1] (Value): string. ID of the inventory item the stock is for.
         * Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". inventory_item_id.anyOf[2] (Value): null.
         * inventory_level_id (Optional): string or null. Unique identifier for this inventory
         * level, prefixed `invl_`. inventory_level_id.anyOf[1] (Value): string. Unique identifier
         * for this inventory level, prefixed `invl_`. Example: "invl_01KEZF7C00H201XZXKRX5KMDDE".
         * inventory_level_id.anyOf[2] (Value): null. location_id (Optional): string or null. ID of
         * the Location that holds the stock. location_id.anyOf[1] (Value): string. ID of the
         * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * location_id.anyOf[2] (Value): null. on_hand_quantity (Optional): integer or null. Units
         * physically present at the Location, in any condition. Whole-number quantity; fractional
         * quantities are not supported. on_hand_quantity.anyOf[1] (Value): integer. Units
         * physically present at the Location, in any condition. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. on_hand_quantity.anyOf[2] (Value): null.
         * physical_version (Optional): integer or null. Advances only when on-hand or condition
         * quantities change. physical_version.anyOf[1] (Value): integer. Advances only when
         * on-hand or condition quantities change. Format: int64. minimum: 0.
         * physical_version.anyOf[2] (Value): null. quality_control_quantity (Optional): integer or
         * null. On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
         * quantities are not supported. quality_control_quantity.anyOf[1] (Value): integer.
         * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. quality_control_quantity.anyOf[2] (Value):
         * null. quarantined_quantity (Optional): integer or null. On-hand units isolated for
         * review. Not sellable. Whole-number quantity; fractional quantities are not supported.
         * quarantined_quantity.anyOf[1] (Value): integer. On-hand units isolated for review. Not
         * sellable. Whole-number quantity; fractional quantities are not supported. Format: int64.
         * quarantined_quantity.anyOf[2] (Value): null. safety_stock_quantity (Optional): integer
         * or null. Buffer withheld from allocation. Change it with PATCH
         * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities
         * are not supported. safety_stock_quantity.anyOf[1] (Value): integer. Buffer withheld from
         * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
         * quantity; fractional quantities are not supported. Format: int64.
         * safety_stock_quantity.anyOf[2] (Value): null. shortage_quantity (Optional): integer or
         * null. Derived: claims exceeding sellable physical stock. Positive only after stock is
         * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are not
         * supported. shortage_quantity.anyOf[1] (Value): integer. Derived: claims exceeding
         * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * shortage_quantity.anyOf[2] (Value): null. unavailable_on_hand_quantity (Optional):
         * integer or null. Derived: quality_control + damaged + quarantined. Whole-number
         * quantity; fractional quantities are not supported. unavailable_on_hand_quantity.anyOf[1]
         * (Value): integer. Derived: quality_control + damaged + quarantined. Whole-number
         * quantity; fractional quantities are not supported. Format: int64.
         * unavailable_on_hand_quantity.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Changes on every quantity or claim change at this level,
         * including holds and commits. Read it immediately before a PATCH. A level that a counted
         * adjustment creates without a quantity change starts at version 0. version.anyOf[1]
         * (Value): integer. Changes on every quantity or claim change at this level, including
         * holds and commits. Read it immediately before a PATCH. A level that a counted adjustment
         * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Derived and never written: on_hand minus unavailable, held, committed, and safety
             * stock, never below 0. See shortage_quantity for the excess. Whole-number quantity;
             * fractional quantities are not supported. anyOf[1] (Value): integer. Derived and
             * never written: on_hand minus unavailable, held, committed, and safety stock, never
             * below 0. See shortage_quantity for the excess. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "available_quantity"?: ((number) | (null));
            /**
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Whole-number quantity; fractional quantities are not supported. Format:
             * int64. minimum: 0. anyOf[2] (Value): null.
             */
            "backordered_quantity"?: ((number) | (null));
            /**
             * Advances only when held or committed quantities change. anyOf[1] (Value): integer.
             * Advances only when held or committed quantities change. Format: int64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "claim_version"?: ((number) | (null));
            /**
             * Units promised to accepted orders. Still physically present until fulfillment
             * consumes them. Whole-number quantity; fractional quantities are not supported.
             * anyOf[1] (Value): integer. Units promised to accepted orders. Still physically
             * present until fulfillment consumes them. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "committed_quantity"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units known to be
             * damaged. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "damaged_quantity"?: ((number) | (null));
            /**
             * Units claimed by an open reservation that has not been committed. Whole-number
             * quantity; fractional quantities are not supported. anyOf[1] (Value): integer. Units
             * claimed by an open reservation that has not been committed. Whole-number quantity;
             * fractional quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "held_quantity"?: ((number) | (null));
            /**
             * Units recorded as inbound but not yet on hand. Does not count toward availability.
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Units recorded as inbound but not yet on hand. Does not count toward
             * availability. Whole-number quantity; fractional quantities are not supported.
             * Format: int64. anyOf[2] (Value): null.
             */
            "incoming_quantity"?: ((number) | (null));
            /**
             * The inventory item this level belongs to. Present only when the list request asked
             * for expand=inventory_item. anyOf[1] (Value): {@link
             * InventoryItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_item"?: ((InventoryItemPreviousAttributes) | (null));
            /**
             * ID of the inventory item the stock is for. anyOf[1] (Value): string. ID of the
             * inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
             * anyOf[2] (Value): null.
             */
            "inventory_item_id"?: ((string) | (null));
            /**
             * Unique identifier for this inventory level, prefixed `invl_`. anyOf[1] (Value):
             * string. Unique identifier for this inventory level, prefixed `invl_`. Example:
             * "invl_01KEZF7C00H201XZXKRX5KMDDE". anyOf[2] (Value): null.
             */
            "inventory_level_id"?: ((string) | (null));
            /**
             * ID of the Location that holds the stock. anyOf[1] (Value): string. ID of the
             * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2]
             * (Value): null.
             */
            "location_id"?: ((string) | (null));
            /**
             * Units physically present at the Location, in any condition. Whole-number quantity;
             * fractional quantities are not supported. anyOf[1] (Value): integer. Units physically
             * present at the Location, in any condition. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "on_hand_quantity"?: ((number) | (null));
            /**
             * Advances only when on-hand or condition quantities change. anyOf[1] (Value):
             * integer. Advances only when on-hand or condition quantities change. Format: int64.
             * minimum: 0. anyOf[2] (Value): null.
             */
            "physical_version"?: ((number) | (null));
            /**
             * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units awaiting
             * inspection. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "quality_control_quantity"?: ((number) | (null));
            /**
             * On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units isolated for
             * review. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "quarantined_quantity"?: ((number) | (null));
            /**
             * Buffer withheld from allocation. Change it with PATCH
             * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. Buffer withheld from
             * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * anyOf[2] (Value): null.
             */
            "safety_stock_quantity"?: ((number) | (null));
            /**
             * Derived: claims exceeding sellable physical stock. Positive only after stock is
             * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are
             * not supported. anyOf[1] (Value): integer. Derived: claims exceeding sellable
             * physical stock. Positive only after stock is lost, damaged, or corrected down.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * anyOf[2] (Value): null.
             */
            "shortage_quantity"?: ((number) | (null));
            /**
             * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. Derived: quality_control +
             * damaged + quarantined. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "unavailable_on_hand_quantity"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. anyOf[1] (Value): integer.
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_level.shortage_detected". */
    "event_type"?: "inventory_level.shortage_detected";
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
 * The `inventory_level.shortage_detected` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type InventoryLevelShortageDetectedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_quantity (Required): integer. Derived and never written:
     * on_hand minus unavailable, held, committed, and safety stock, never below 0. See
     * shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. object.backordered_quantity (Required): integer. Whole-number
     * quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     * object.claim_version (Required): integer. Advances only when held or committed quantities
     * change. Format: int64. minimum: 0. object.committed_quantity (Required): integer. Units
     * promised to accepted orders. Still physically present until fulfillment consumes them.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.damaged_quantity (Required): integer. On-hand units known to
     * be damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * Format: int64. object.held_quantity (Required): integer. Units claimed by an open
     * reservation that has not been committed. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. object.incoming_quantity (Required): integer. Units recorded
     * as inbound but not yet on hand. Does not count toward availability. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. object.inventory_item (Optional):
     * {@link InventoryItem}. The inventory item this level belongs to. Present only when the list
     * request asked for expand=inventory_item. A stock-keeping unit that inventory quantities are
     * tracked against. Catalog variants reference an inventory item rather than carrying their own
     * counter. object.inventory_item_id (Required): string. ID of the inventory item the stock is
     * for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". object.inventory_level_id (Required):
     * string. Unique identifier for this inventory level, prefixed `invl_`. Example:
     * "invl_01KEZF7C00H201XZXKRX5KMDDE". object.location_id (Required): string. ID of the Location
     * that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". object.on_hand_quantity
     * (Required): integer. Units physically present at the Location, in any condition.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.physical_version (Required): integer. Advances only when on-hand or condition
     * quantities change. Format: int64. minimum: 0. object.quality_control_quantity (Required):
     * integer. On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. object.quarantined_quantity (Required):
     * integer. On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. object.safety_stock_quantity (Required):
     * integer. Buffer withheld from allocation. Change it with PATCH
     * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. object.shortage_quantity (Required): integer. Derived: claims
     * exceeding sellable physical stock. Positive only after stock is lost, damaged, or corrected
     * down. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.unavailable_on_hand_quantity (Required): integer. Derived: quality_control + damaged
     * + quarantined. Whole-number quantity; fractional quantities are not supported. Format:
     * int64. object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.version (Required): integer. Changes on every quantity or
     * claim change at this level, including holds and commits. Read it immediately before a PATCH.
     * A level that a counted adjustment creates without a quantity change starts at version 0.
     * Format: int64. minimum: 0. previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.available_quantity (Optional): integer or null. Derived and
     * never written: on_hand minus unavailable, held, committed, and safety stock, never below 0.
     * See shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.available_quantity.anyOf[1] (Value): integer. Derived and
     * never written: on_hand minus unavailable, held, committed, and safety stock, never below 0.
     * See shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.available_quantity.anyOf[2] (Value): null.
     * previous_attributes.backordered_quantity (Optional): integer or null. Whole-number quantity;
     * fractional quantities are not supported. previous_attributes.backordered_quantity.anyOf[1]
     * (Value): integer. Whole-number quantity; fractional quantities are not supported. Format:
     * int64. minimum: 0. previous_attributes.backordered_quantity.anyOf[2] (Value): null.
     * previous_attributes.claim_version (Optional): integer or null. Advances only when held or
     * committed quantities change. previous_attributes.claim_version.anyOf[1] (Value): integer.
     * Advances only when held or committed quantities change. Format: int64. minimum: 0.
     * previous_attributes.claim_version.anyOf[2] (Value): null.
     * previous_attributes.committed_quantity (Optional): integer or null. Units promised to
     * accepted orders. Still physically present until fulfillment consumes them. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.committed_quantity.anyOf[1] (Value): integer. Units promised to accepted
     * orders. Still physically present until fulfillment consumes them. Whole-number quantity;
     * fractional quantities are not supported. Format: int64.
     * previous_attributes.committed_quantity.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.damaged_quantity (Optional): integer or null. On-hand units known
     * to be damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.damaged_quantity.anyOf[1] (Value): integer. On-hand units known to be
     * damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * Format: int64. previous_attributes.damaged_quantity.anyOf[2] (Value): null.
     * previous_attributes.held_quantity (Optional): integer or null. Units claimed by an open
     * reservation that has not been committed. Whole-number quantity; fractional quantities are
     * not supported. previous_attributes.held_quantity.anyOf[1] (Value): integer. Units claimed by
     * an open reservation that has not been committed. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. previous_attributes.held_quantity.anyOf[2]
     * (Value): null. previous_attributes.incoming_quantity (Optional): integer or null. Units
     * recorded as inbound but not yet on hand. Does not count toward availability. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.incoming_quantity.anyOf[1] (Value): integer. Units recorded as inbound
     * but not yet on hand. Does not count toward availability. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. previous_attributes.incoming_quantity.anyOf[2]
     * (Value): null. previous_attributes.inventory_item (Optional): {@link
     * InventoryItemPreviousAttributes} or null. The inventory item this level belongs to. Present
     * only when the list request asked for expand=inventory_item.
     * previous_attributes.inventory_item.anyOf[1] (Value): {@link
     * InventoryItemPreviousAttributes}. previous_attributes.inventory_item.anyOf[2] (Value): null.
     * previous_attributes.inventory_item_id (Optional): string or null. ID of the inventory item
     * the stock is for. previous_attributes.inventory_item_id.anyOf[1] (Value): string. ID of the
     * inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     * previous_attributes.inventory_item_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_level_id (Optional): string or null. Unique identifier for
     * this inventory level, prefixed `invl_`. previous_attributes.inventory_level_id.anyOf[1]
     * (Value): string. Unique identifier for this inventory level, prefixed `invl_`. Example:
     * "invl_01KEZF7C00H201XZXKRX5KMDDE". previous_attributes.inventory_level_id.anyOf[2] (Value):
     * null. previous_attributes.location_id (Optional): string or null. ID of the Location that
     * holds the stock. previous_attributes.location_id.anyOf[1] (Value): string. ID of the
     * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.location_id.anyOf[2] (Value): null. previous_attributes.on_hand_quantity
     * (Optional): integer or null. Units physically present at the Location, in any condition.
     * Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.on_hand_quantity.anyOf[1] (Value): integer. Units physically present at
     * the Location, in any condition. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.on_hand_quantity.anyOf[2] (Value): null.
     * previous_attributes.physical_version (Optional): integer or null. Advances only when on-hand
     * or condition quantities change. previous_attributes.physical_version.anyOf[1] (Value):
     * integer. Advances only when on-hand or condition quantities change. Format: int64. minimum:
     * 0. previous_attributes.physical_version.anyOf[2] (Value): null.
     * previous_attributes.quality_control_quantity (Optional): integer or null. On-hand units
     * awaiting inspection. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.quality_control_quantity.anyOf[1] (Value): integer. On-hand
     * units awaiting inspection. Not sellable. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. previous_attributes.quality_control_quantity.anyOf[2] (Value):
     * null. previous_attributes.quarantined_quantity (Optional): integer or null. On-hand units
     * isolated for review. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.quarantined_quantity.anyOf[1] (Value): integer. On-hand units
     * isolated for review. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.quarantined_quantity.anyOf[2] (Value): null.
     * previous_attributes.safety_stock_quantity (Optional): integer or null. Buffer withheld from
     * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.safety_stock_quantity.anyOf[1] (Value): integer. Buffer withheld from
     * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
     * quantity; fractional quantities are not supported. Format: int64.
     * previous_attributes.safety_stock_quantity.anyOf[2] (Value): null.
     * previous_attributes.shortage_quantity (Optional): integer or null. Derived: claims exceeding
     * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
     * Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.shortage_quantity.anyOf[1] (Value): integer. Derived: claims exceeding
     * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * previous_attributes.shortage_quantity.anyOf[2] (Value): null.
     * previous_attributes.unavailable_on_hand_quantity (Optional): integer or null. Derived:
     * quality_control + damaged + quarantined. Whole-number quantity; fractional quantities are
     * not supported. previous_attributes.unavailable_on_hand_quantity.anyOf[1] (Value): integer.
     * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     * previous_attributes.unavailable_on_hand_quantity.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Changes on every quantity or
     * claim change at this level, including holds and commits. Read it immediately before a PATCH.
     * A level that a counted adjustment creates without a quantity change starts at version 0.
     * previous_attributes.version.anyOf[1] (Value): integer. Changes on every quantity or claim
     * change at this level, including holds and commits. Read it immediately before a PATCH. A
     * level that a counted adjustment creates without a quantity change starts at version 0.
     * Format: int64. minimum: 0. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Derived and never written: on_hand minus
         * unavailable, held, committed, and safety stock, never below 0. See shortage_quantity for
         * the excess. Whole-number quantity; fractional quantities are not supported. Format:
         * int64. backordered_quantity (Required): integer. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. minimum: 0. claim_version (Required):
         * integer. Advances only when held or committed quantities change. Format: int64. minimum:
         * 0. committed_quantity (Required): integer. Units promised to accepted orders. Still
         * physically present until fulfillment consumes them. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". damaged_quantity
         * (Required): integer. On-hand units known to be damaged. Not sellable. Whole-number
         * quantity; fractional quantities are not supported. Format: int64. held_quantity
         * (Required): integer. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * incoming_quantity (Required): integer. Units recorded as inbound but not yet on hand.
         * Does not count toward availability. Whole-number quantity; fractional quantities are not
         * supported. Format: int64. inventory_item (Optional): {@link InventoryItem}. The
         * inventory item this level belongs to. Present only when the list request asked for
         * expand=inventory_item. A stock-keeping unit that inventory quantities are tracked
         * against. Catalog variants reference an inventory item rather than carrying their own
         * counter. inventory_item_id (Required): string. ID of the inventory item the stock is
         * for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". inventory_level_id (Required): string.
         * Unique identifier for this inventory level, prefixed `invl_`. Example:
         * "invl_01KEZF7C00H201XZXKRX5KMDDE". location_id (Required): string. ID of the Location
         * that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". on_hand_quantity
         * (Required): integer. Units physically present at the Location, in any condition.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * physical_version (Required): integer. Advances only when on-hand or condition quantities
         * change. Format: int64. minimum: 0. quality_control_quantity (Required): integer. On-hand
         * units awaiting inspection. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. quarantined_quantity (Required): integer. On-hand
         * units isolated for review. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. safety_stock_quantity (Required): integer. Buffer
         * withheld from allocation. Change it with PATCH
         * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. shortage_quantity (Required): integer. Derived: claims
         * exceeding sellable physical stock. Positive only after stock is lost, damaged, or
         * corrected down. Whole-number quantity; fractional quantities are not supported. Format:
         * int64. unavailable_on_hand_quantity (Required): integer. Derived: quality_control +
         * damaged + quarantined. Whole-number quantity; fractional quantities are not supported.
         * Format: int64. updated_at (Required): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". version (Required): integer. Changes on every quantity
         * or claim change at this level, including holds and commits. Read it immediately before a
         * PATCH. A level that a counted adjustment creates without a quantity change starts at
         * version 0. Format: int64. minimum: 0.
         */
        "object": {
            /**
             * Derived and never written: on_hand minus unavailable, held, committed, and safety
             * stock, never below 0. See shortage_quantity for the excess. Whole-number quantity;
             * fractional quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /**
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * minimum: 0.
             */
            "backordered_quantity": number;
            /**
             * Advances only when held or committed quantities change. Format: int64. minimum: 0.
             */
            "claim_version": number;
            /**
             * Units promised to accepted orders. Still physically present until fulfillment
             * consumes them. Whole-number quantity; fractional quantities are not supported.
             * Format: int64.
             */
            "committed_quantity": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "damaged_quantity": number;
            /**
             * Units claimed by an open reservation that has not been committed. Whole-number
             * quantity; fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Units recorded as inbound but not yet on hand. Does not count toward availability.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             */
            "incoming_quantity": number;
            /**
             * The inventory item this level belongs to. Present only when the list request asked
             * for expand=inventory_item. A stock-keeping unit that inventory quantities are
             * tracked against. Catalog variants reference an inventory item rather than carrying
             * their own counter.
             */
            "inventory_item"?: InventoryItem;
            /**
             * ID of the inventory item the stock is for. Example:
             * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
             */
            "inventory_item_id": string;
            /**
             * Unique identifier for this inventory level, prefixed `invl_`. Example:
             * "invl_01KEZF7C00H201XZXKRX5KMDDE".
             */
            "inventory_level_id": string;
            /**
             * ID of the Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             */
            "location_id": string;
            /**
             * Units physically present at the Location, in any condition. Whole-number quantity;
             * fractional quantities are not supported. Format: int64.
             */
            "on_hand_quantity": number;
            /**
             * Advances only when on-hand or condition quantities change. Format: int64. minimum:
             * 0.
             */
            "physical_version": number;
            /**
             * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "quality_control_quantity": number;
            /**
             * On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "quarantined_quantity": number;
            /**
             * Buffer withheld from allocation. Change it with PATCH
             * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "safety_stock_quantity": number;
            /**
             * Derived: claims exceeding sellable physical stock. Positive only after stock is
             * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are
             * not supported. Format: int64.
             */
            "shortage_quantity": number;
            /**
             * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "unavailable_on_hand_quantity": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. available_quantity (Optional): integer or null.
         * Derived and never written: on_hand minus unavailable, held, committed, and safety stock,
         * never below 0. See shortage_quantity for the excess. Whole-number quantity; fractional
         * quantities are not supported. available_quantity.anyOf[1] (Value): integer. Derived and
         * never written: on_hand minus unavailable, held, committed, and safety stock, never below
         * 0. See shortage_quantity for the excess. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. available_quantity.anyOf[2] (Value): null.
         * backordered_quantity (Optional): integer or null. Whole-number quantity; fractional
         * quantities are not supported. backordered_quantity.anyOf[1] (Value): integer.
         * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum:
         * 0. backordered_quantity.anyOf[2] (Value): null. claim_version (Optional): integer or
         * null. Advances only when held or committed quantities change. claim_version.anyOf[1]
         * (Value): integer. Advances only when held or committed quantities change. Format: int64.
         * minimum: 0. claim_version.anyOf[2] (Value): null. committed_quantity (Optional): integer
         * or null. Units promised to accepted orders. Still physically present until fulfillment
         * consumes them. Whole-number quantity; fractional quantities are not supported.
         * committed_quantity.anyOf[1] (Value): integer. Units promised to accepted orders. Still
         * physically present until fulfillment consumes them. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. committed_quantity.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. damaged_quantity (Optional): integer or null. On-hand
         * units known to be damaged. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. damaged_quantity.anyOf[1] (Value): integer. On-hand units known to be
         * damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
         * Format: int64. damaged_quantity.anyOf[2] (Value): null. held_quantity (Optional):
         * integer or null. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. held_quantity.anyOf[1]
         * (Value): integer. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * held_quantity.anyOf[2] (Value): null. incoming_quantity (Optional): integer or null.
         * Units recorded as inbound but not yet on hand. Does not count toward availability.
         * Whole-number quantity; fractional quantities are not supported.
         * incoming_quantity.anyOf[1] (Value): integer. Units recorded as inbound but not yet on
         * hand. Does not count toward availability. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. incoming_quantity.anyOf[2] (Value): null.
         * inventory_item (Optional): {@link InventoryItemPreviousAttributes} or null. The
         * inventory item this level belongs to. Present only when the list request asked for
         * expand=inventory_item. inventory_item.anyOf[1] (Value): {@link
         * InventoryItemPreviousAttributes}. inventory_item.anyOf[2] (Value): null.
         * inventory_item_id (Optional): string or null. ID of the inventory item the stock is for.
         * inventory_item_id.anyOf[1] (Value): string. ID of the inventory item the stock is for.
         * Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". inventory_item_id.anyOf[2] (Value): null.
         * inventory_level_id (Optional): string or null. Unique identifier for this inventory
         * level, prefixed `invl_`. inventory_level_id.anyOf[1] (Value): string. Unique identifier
         * for this inventory level, prefixed `invl_`. Example: "invl_01KEZF7C00H201XZXKRX5KMDDE".
         * inventory_level_id.anyOf[2] (Value): null. location_id (Optional): string or null. ID of
         * the Location that holds the stock. location_id.anyOf[1] (Value): string. ID of the
         * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * location_id.anyOf[2] (Value): null. on_hand_quantity (Optional): integer or null. Units
         * physically present at the Location, in any condition. Whole-number quantity; fractional
         * quantities are not supported. on_hand_quantity.anyOf[1] (Value): integer. Units
         * physically present at the Location, in any condition. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. on_hand_quantity.anyOf[2] (Value): null.
         * physical_version (Optional): integer or null. Advances only when on-hand or condition
         * quantities change. physical_version.anyOf[1] (Value): integer. Advances only when
         * on-hand or condition quantities change. Format: int64. minimum: 0.
         * physical_version.anyOf[2] (Value): null. quality_control_quantity (Optional): integer or
         * null. On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
         * quantities are not supported. quality_control_quantity.anyOf[1] (Value): integer.
         * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. quality_control_quantity.anyOf[2] (Value):
         * null. quarantined_quantity (Optional): integer or null. On-hand units isolated for
         * review. Not sellable. Whole-number quantity; fractional quantities are not supported.
         * quarantined_quantity.anyOf[1] (Value): integer. On-hand units isolated for review. Not
         * sellable. Whole-number quantity; fractional quantities are not supported. Format: int64.
         * quarantined_quantity.anyOf[2] (Value): null. safety_stock_quantity (Optional): integer
         * or null. Buffer withheld from allocation. Change it with PATCH
         * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities
         * are not supported. safety_stock_quantity.anyOf[1] (Value): integer. Buffer withheld from
         * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
         * quantity; fractional quantities are not supported. Format: int64.
         * safety_stock_quantity.anyOf[2] (Value): null. shortage_quantity (Optional): integer or
         * null. Derived: claims exceeding sellable physical stock. Positive only after stock is
         * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are not
         * supported. shortage_quantity.anyOf[1] (Value): integer. Derived: claims exceeding
         * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * shortage_quantity.anyOf[2] (Value): null. unavailable_on_hand_quantity (Optional):
         * integer or null. Derived: quality_control + damaged + quarantined. Whole-number
         * quantity; fractional quantities are not supported. unavailable_on_hand_quantity.anyOf[1]
         * (Value): integer. Derived: quality_control + damaged + quarantined. Whole-number
         * quantity; fractional quantities are not supported. Format: int64.
         * unavailable_on_hand_quantity.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Changes on every quantity or claim change at this level,
         * including holds and commits. Read it immediately before a PATCH. A level that a counted
         * adjustment creates without a quantity change starts at version 0. version.anyOf[1]
         * (Value): integer. Changes on every quantity or claim change at this level, including
         * holds and commits. Read it immediately before a PATCH. A level that a counted adjustment
         * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Derived and never written: on_hand minus unavailable, held, committed, and safety
             * stock, never below 0. See shortage_quantity for the excess. Whole-number quantity;
             * fractional quantities are not supported. anyOf[1] (Value): integer. Derived and
             * never written: on_hand minus unavailable, held, committed, and safety stock, never
             * below 0. See shortage_quantity for the excess. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "available_quantity"?: ((number) | (null));
            /**
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Whole-number quantity; fractional quantities are not supported. Format:
             * int64. minimum: 0. anyOf[2] (Value): null.
             */
            "backordered_quantity"?: ((number) | (null));
            /**
             * Advances only when held or committed quantities change. anyOf[1] (Value): integer.
             * Advances only when held or committed quantities change. Format: int64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "claim_version"?: ((number) | (null));
            /**
             * Units promised to accepted orders. Still physically present until fulfillment
             * consumes them. Whole-number quantity; fractional quantities are not supported.
             * anyOf[1] (Value): integer. Units promised to accepted orders. Still physically
             * present until fulfillment consumes them. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "committed_quantity"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units known to be
             * damaged. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "damaged_quantity"?: ((number) | (null));
            /**
             * Units claimed by an open reservation that has not been committed. Whole-number
             * quantity; fractional quantities are not supported. anyOf[1] (Value): integer. Units
             * claimed by an open reservation that has not been committed. Whole-number quantity;
             * fractional quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "held_quantity"?: ((number) | (null));
            /**
             * Units recorded as inbound but not yet on hand. Does not count toward availability.
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Units recorded as inbound but not yet on hand. Does not count toward
             * availability. Whole-number quantity; fractional quantities are not supported.
             * Format: int64. anyOf[2] (Value): null.
             */
            "incoming_quantity"?: ((number) | (null));
            /**
             * The inventory item this level belongs to. Present only when the list request asked
             * for expand=inventory_item. anyOf[1] (Value): {@link
             * InventoryItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_item"?: ((InventoryItemPreviousAttributes) | (null));
            /**
             * ID of the inventory item the stock is for. anyOf[1] (Value): string. ID of the
             * inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
             * anyOf[2] (Value): null.
             */
            "inventory_item_id"?: ((string) | (null));
            /**
             * Unique identifier for this inventory level, prefixed `invl_`. anyOf[1] (Value):
             * string. Unique identifier for this inventory level, prefixed `invl_`. Example:
             * "invl_01KEZF7C00H201XZXKRX5KMDDE". anyOf[2] (Value): null.
             */
            "inventory_level_id"?: ((string) | (null));
            /**
             * ID of the Location that holds the stock. anyOf[1] (Value): string. ID of the
             * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2]
             * (Value): null.
             */
            "location_id"?: ((string) | (null));
            /**
             * Units physically present at the Location, in any condition. Whole-number quantity;
             * fractional quantities are not supported. anyOf[1] (Value): integer. Units physically
             * present at the Location, in any condition. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "on_hand_quantity"?: ((number) | (null));
            /**
             * Advances only when on-hand or condition quantities change. anyOf[1] (Value):
             * integer. Advances only when on-hand or condition quantities change. Format: int64.
             * minimum: 0. anyOf[2] (Value): null.
             */
            "physical_version"?: ((number) | (null));
            /**
             * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units awaiting
             * inspection. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "quality_control_quantity"?: ((number) | (null));
            /**
             * On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units isolated for
             * review. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "quarantined_quantity"?: ((number) | (null));
            /**
             * Buffer withheld from allocation. Change it with PATCH
             * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. Buffer withheld from
             * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * anyOf[2] (Value): null.
             */
            "safety_stock_quantity"?: ((number) | (null));
            /**
             * Derived: claims exceeding sellable physical stock. Positive only after stock is
             * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are
             * not supported. anyOf[1] (Value): integer. Derived: claims exceeding sellable
             * physical stock. Positive only after stock is lost, damaged, or corrected down.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * anyOf[2] (Value): null.
             */
            "shortage_quantity"?: ((number) | (null));
            /**
             * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. Derived: quality_control +
             * damaged + quarantined. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "unavailable_on_hand_quantity"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. anyOf[1] (Value): integer.
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_level.shortage_detected". */
    "event_type"?: "inventory_level.shortage_detected";
});
export type InventoryLevelUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_quantity": number;
            "backordered_quantity": number;
            "claim_version": number;
            "committed_quantity": number;
            "created_at": string;
            "damaged_quantity": number;
            "held_quantity": number;
            "incoming_quantity": number;
            "inventory_item"?: InventoryItem;
            "inventory_item_id": string;
            "inventory_level_id": string;
            "location_id": string;
            "on_hand_quantity": number;
            "physical_version": number;
            "quality_control_quantity": number;
            "quarantined_quantity": number;
            "safety_stock_quantity": number;
            "shortage_quantity": number;
            "unavailable_on_hand_quantity": number;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_quantity"?: ((number) | (null));
            "backordered_quantity"?: ((number) | (null));
            "claim_version"?: ((number) | (null));
            "committed_quantity"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "damaged_quantity"?: ((number) | (null));
            "held_quantity"?: ((number) | (null));
            "incoming_quantity"?: ((number) | (null));
            "inventory_item"?: ((InventoryItemPreviousAttributes) | (null));
            "inventory_item_id"?: ((string) | (null));
            "inventory_level_id"?: ((string) | (null));
            "location_id"?: ((string) | (null));
            "on_hand_quantity"?: ((number) | (null));
            "physical_version"?: ((number) | (null));
            "quality_control_quantity"?: ((number) | (null));
            "quarantined_quantity"?: ((number) | (null));
            "safety_stock_quantity"?: ((number) | (null));
            "shortage_quantity"?: ((number) | (null));
            "unavailable_on_hand_quantity"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_level.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_quantity": number;
            "backordered_quantity": number;
            "claim_version": number;
            "committed_quantity": number;
            "created_at": string;
            "damaged_quantity": number;
            "held_quantity": number;
            "incoming_quantity": number;
            "inventory_item"?: InventoryItem;
            "inventory_item_id": string;
            "inventory_level_id": string;
            "location_id": string;
            "on_hand_quantity": number;
            "physical_version": number;
            "quality_control_quantity": number;
            "quarantined_quantity": number;
            "safety_stock_quantity": number;
            "shortage_quantity": number;
            "unavailable_on_hand_quantity": number;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_quantity"?: ((number) | (null));
            "backordered_quantity"?: ((number) | (null));
            "claim_version"?: ((number) | (null));
            "committed_quantity"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "damaged_quantity"?: ((number) | (null));
            "held_quantity"?: ((number) | (null));
            "incoming_quantity"?: ((number) | (null));
            "inventory_item"?: ((InventoryItemPreviousAttributes) | (null));
            "inventory_item_id"?: ((string) | (null));
            "inventory_level_id"?: ((string) | (null));
            "location_id"?: ((string) | (null));
            "on_hand_quantity"?: ((number) | (null));
            "physical_version"?: ((number) | (null));
            "quality_control_quantity"?: ((number) | (null));
            "quarantined_quantity"?: ((number) | (null));
            "safety_stock_quantity"?: ((number) | (null));
            "shortage_quantity"?: ((number) | (null));
            "unavailable_on_hand_quantity"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_level.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_level.updated";
});
/**
 * The `inventory_level.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type InventoryLevelUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_quantity (Required): integer. Derived and never written:
     * on_hand minus unavailable, held, committed, and safety stock, never below 0. See
     * shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. object.backordered_quantity (Required): integer. Whole-number
     * quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     * object.claim_version (Required): integer. Advances only when held or committed quantities
     * change. Format: int64. minimum: 0. object.committed_quantity (Required): integer. Units
     * promised to accepted orders. Still physically present until fulfillment consumes them.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.damaged_quantity (Required): integer. On-hand units known to
     * be damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * Format: int64. object.held_quantity (Required): integer. Units claimed by an open
     * reservation that has not been committed. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. object.incoming_quantity (Required): integer. Units recorded
     * as inbound but not yet on hand. Does not count toward availability. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. object.inventory_item (Optional):
     * {@link InventoryItem}. The inventory item this level belongs to. Present only when the list
     * request asked for expand=inventory_item. A stock-keeping unit that inventory quantities are
     * tracked against. Catalog variants reference an inventory item rather than carrying their own
     * counter. object.inventory_item_id (Required): string. ID of the inventory item the stock is
     * for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". object.inventory_level_id (Required):
     * string. Unique identifier for this inventory level, prefixed `invl_`. Example:
     * "invl_01KEZF7C00H201XZXKRX5KMDDE". object.location_id (Required): string. ID of the Location
     * that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". object.on_hand_quantity
     * (Required): integer. Units physically present at the Location, in any condition.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.physical_version (Required): integer. Advances only when on-hand or condition
     * quantities change. Format: int64. minimum: 0. object.quality_control_quantity (Required):
     * integer. On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. object.quarantined_quantity (Required):
     * integer. On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. object.safety_stock_quantity (Required):
     * integer. Buffer withheld from allocation. Change it with PATCH
     * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. object.shortage_quantity (Required): integer. Derived: claims
     * exceeding sellable physical stock. Positive only after stock is lost, damaged, or corrected
     * down. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.unavailable_on_hand_quantity (Required): integer. Derived: quality_control + damaged
     * + quarantined. Whole-number quantity; fractional quantities are not supported. Format:
     * int64. object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.version (Required): integer. Changes on every quantity or
     * claim change at this level, including holds and commits. Read it immediately before a PATCH.
     * A level that a counted adjustment creates without a quantity change starts at version 0.
     * Format: int64. minimum: 0. previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.available_quantity (Optional): integer or null. Derived and
     * never written: on_hand minus unavailable, held, committed, and safety stock, never below 0.
     * See shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.available_quantity.anyOf[1] (Value): integer. Derived and
     * never written: on_hand minus unavailable, held, committed, and safety stock, never below 0.
     * See shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.available_quantity.anyOf[2] (Value): null.
     * previous_attributes.backordered_quantity (Optional): integer or null. Whole-number quantity;
     * fractional quantities are not supported. previous_attributes.backordered_quantity.anyOf[1]
     * (Value): integer. Whole-number quantity; fractional quantities are not supported. Format:
     * int64. minimum: 0. previous_attributes.backordered_quantity.anyOf[2] (Value): null.
     * previous_attributes.claim_version (Optional): integer or null. Advances only when held or
     * committed quantities change. previous_attributes.claim_version.anyOf[1] (Value): integer.
     * Advances only when held or committed quantities change. Format: int64. minimum: 0.
     * previous_attributes.claim_version.anyOf[2] (Value): null.
     * previous_attributes.committed_quantity (Optional): integer or null. Units promised to
     * accepted orders. Still physically present until fulfillment consumes them. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.committed_quantity.anyOf[1] (Value): integer. Units promised to accepted
     * orders. Still physically present until fulfillment consumes them. Whole-number quantity;
     * fractional quantities are not supported. Format: int64.
     * previous_attributes.committed_quantity.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.damaged_quantity (Optional): integer or null. On-hand units known
     * to be damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.damaged_quantity.anyOf[1] (Value): integer. On-hand units known to be
     * damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * Format: int64. previous_attributes.damaged_quantity.anyOf[2] (Value): null.
     * previous_attributes.held_quantity (Optional): integer or null. Units claimed by an open
     * reservation that has not been committed. Whole-number quantity; fractional quantities are
     * not supported. previous_attributes.held_quantity.anyOf[1] (Value): integer. Units claimed by
     * an open reservation that has not been committed. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. previous_attributes.held_quantity.anyOf[2]
     * (Value): null. previous_attributes.incoming_quantity (Optional): integer or null. Units
     * recorded as inbound but not yet on hand. Does not count toward availability. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.incoming_quantity.anyOf[1] (Value): integer. Units recorded as inbound
     * but not yet on hand. Does not count toward availability. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. previous_attributes.incoming_quantity.anyOf[2]
     * (Value): null. previous_attributes.inventory_item (Optional): {@link
     * InventoryItemPreviousAttributes} or null. The inventory item this level belongs to. Present
     * only when the list request asked for expand=inventory_item.
     * previous_attributes.inventory_item.anyOf[1] (Value): {@link
     * InventoryItemPreviousAttributes}. previous_attributes.inventory_item.anyOf[2] (Value): null.
     * previous_attributes.inventory_item_id (Optional): string or null. ID of the inventory item
     * the stock is for. previous_attributes.inventory_item_id.anyOf[1] (Value): string. ID of the
     * inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     * previous_attributes.inventory_item_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_level_id (Optional): string or null. Unique identifier for
     * this inventory level, prefixed `invl_`. previous_attributes.inventory_level_id.anyOf[1]
     * (Value): string. Unique identifier for this inventory level, prefixed `invl_`. Example:
     * "invl_01KEZF7C00H201XZXKRX5KMDDE". previous_attributes.inventory_level_id.anyOf[2] (Value):
     * null. previous_attributes.location_id (Optional): string or null. ID of the Location that
     * holds the stock. previous_attributes.location_id.anyOf[1] (Value): string. ID of the
     * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.location_id.anyOf[2] (Value): null. previous_attributes.on_hand_quantity
     * (Optional): integer or null. Units physically present at the Location, in any condition.
     * Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.on_hand_quantity.anyOf[1] (Value): integer. Units physically present at
     * the Location, in any condition. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.on_hand_quantity.anyOf[2] (Value): null.
     * previous_attributes.physical_version (Optional): integer or null. Advances only when on-hand
     * or condition quantities change. previous_attributes.physical_version.anyOf[1] (Value):
     * integer. Advances only when on-hand or condition quantities change. Format: int64. minimum:
     * 0. previous_attributes.physical_version.anyOf[2] (Value): null.
     * previous_attributes.quality_control_quantity (Optional): integer or null. On-hand units
     * awaiting inspection. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.quality_control_quantity.anyOf[1] (Value): integer. On-hand
     * units awaiting inspection. Not sellable. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. previous_attributes.quality_control_quantity.anyOf[2] (Value):
     * null. previous_attributes.quarantined_quantity (Optional): integer or null. On-hand units
     * isolated for review. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.quarantined_quantity.anyOf[1] (Value): integer. On-hand units
     * isolated for review. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.quarantined_quantity.anyOf[2] (Value): null.
     * previous_attributes.safety_stock_quantity (Optional): integer or null. Buffer withheld from
     * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.safety_stock_quantity.anyOf[1] (Value): integer. Buffer withheld from
     * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
     * quantity; fractional quantities are not supported. Format: int64.
     * previous_attributes.safety_stock_quantity.anyOf[2] (Value): null.
     * previous_attributes.shortage_quantity (Optional): integer or null. Derived: claims exceeding
     * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
     * Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.shortage_quantity.anyOf[1] (Value): integer. Derived: claims exceeding
     * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * previous_attributes.shortage_quantity.anyOf[2] (Value): null.
     * previous_attributes.unavailable_on_hand_quantity (Optional): integer or null. Derived:
     * quality_control + damaged + quarantined. Whole-number quantity; fractional quantities are
     * not supported. previous_attributes.unavailable_on_hand_quantity.anyOf[1] (Value): integer.
     * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     * previous_attributes.unavailable_on_hand_quantity.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Changes on every quantity or
     * claim change at this level, including holds and commits. Read it immediately before a PATCH.
     * A level that a counted adjustment creates without a quantity change starts at version 0.
     * previous_attributes.version.anyOf[1] (Value): integer. Changes on every quantity or claim
     * change at this level, including holds and commits. Read it immediately before a PATCH. A
     * level that a counted adjustment creates without a quantity change starts at version 0.
     * Format: int64. minimum: 0. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Derived and never written: on_hand minus
         * unavailable, held, committed, and safety stock, never below 0. See shortage_quantity for
         * the excess. Whole-number quantity; fractional quantities are not supported. Format:
         * int64. backordered_quantity (Required): integer. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. minimum: 0. claim_version (Required):
         * integer. Advances only when held or committed quantities change. Format: int64. minimum:
         * 0. committed_quantity (Required): integer. Units promised to accepted orders. Still
         * physically present until fulfillment consumes them. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". damaged_quantity
         * (Required): integer. On-hand units known to be damaged. Not sellable. Whole-number
         * quantity; fractional quantities are not supported. Format: int64. held_quantity
         * (Required): integer. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * incoming_quantity (Required): integer. Units recorded as inbound but not yet on hand.
         * Does not count toward availability. Whole-number quantity; fractional quantities are not
         * supported. Format: int64. inventory_item (Optional): {@link InventoryItem}. The
         * inventory item this level belongs to. Present only when the list request asked for
         * expand=inventory_item. A stock-keeping unit that inventory quantities are tracked
         * against. Catalog variants reference an inventory item rather than carrying their own
         * counter. inventory_item_id (Required): string. ID of the inventory item the stock is
         * for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". inventory_level_id (Required): string.
         * Unique identifier for this inventory level, prefixed `invl_`. Example:
         * "invl_01KEZF7C00H201XZXKRX5KMDDE". location_id (Required): string. ID of the Location
         * that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". on_hand_quantity
         * (Required): integer. Units physically present at the Location, in any condition.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * physical_version (Required): integer. Advances only when on-hand or condition quantities
         * change. Format: int64. minimum: 0. quality_control_quantity (Required): integer. On-hand
         * units awaiting inspection. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. quarantined_quantity (Required): integer. On-hand
         * units isolated for review. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. safety_stock_quantity (Required): integer. Buffer
         * withheld from allocation. Change it with PATCH
         * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. shortage_quantity (Required): integer. Derived: claims
         * exceeding sellable physical stock. Positive only after stock is lost, damaged, or
         * corrected down. Whole-number quantity; fractional quantities are not supported. Format:
         * int64. unavailable_on_hand_quantity (Required): integer. Derived: quality_control +
         * damaged + quarantined. Whole-number quantity; fractional quantities are not supported.
         * Format: int64. updated_at (Required): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". version (Required): integer. Changes on every quantity
         * or claim change at this level, including holds and commits. Read it immediately before a
         * PATCH. A level that a counted adjustment creates without a quantity change starts at
         * version 0. Format: int64. minimum: 0.
         */
        "object": {
            /**
             * Derived and never written: on_hand minus unavailable, held, committed, and safety
             * stock, never below 0. See shortage_quantity for the excess. Whole-number quantity;
             * fractional quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /**
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * minimum: 0.
             */
            "backordered_quantity": number;
            /**
             * Advances only when held or committed quantities change. Format: int64. minimum: 0.
             */
            "claim_version": number;
            /**
             * Units promised to accepted orders. Still physically present until fulfillment
             * consumes them. Whole-number quantity; fractional quantities are not supported.
             * Format: int64.
             */
            "committed_quantity": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "damaged_quantity": number;
            /**
             * Units claimed by an open reservation that has not been committed. Whole-number
             * quantity; fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Units recorded as inbound but not yet on hand. Does not count toward availability.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             */
            "incoming_quantity": number;
            /**
             * The inventory item this level belongs to. Present only when the list request asked
             * for expand=inventory_item. A stock-keeping unit that inventory quantities are
             * tracked against. Catalog variants reference an inventory item rather than carrying
             * their own counter.
             */
            "inventory_item"?: InventoryItem;
            /**
             * ID of the inventory item the stock is for. Example:
             * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
             */
            "inventory_item_id": string;
            /**
             * Unique identifier for this inventory level, prefixed `invl_`. Example:
             * "invl_01KEZF7C00H201XZXKRX5KMDDE".
             */
            "inventory_level_id": string;
            /**
             * ID of the Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             */
            "location_id": string;
            /**
             * Units physically present at the Location, in any condition. Whole-number quantity;
             * fractional quantities are not supported. Format: int64.
             */
            "on_hand_quantity": number;
            /**
             * Advances only when on-hand or condition quantities change. Format: int64. minimum:
             * 0.
             */
            "physical_version": number;
            /**
             * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "quality_control_quantity": number;
            /**
             * On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "quarantined_quantity": number;
            /**
             * Buffer withheld from allocation. Change it with PATCH
             * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "safety_stock_quantity": number;
            /**
             * Derived: claims exceeding sellable physical stock. Positive only after stock is
             * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are
             * not supported. Format: int64.
             */
            "shortage_quantity": number;
            /**
             * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "unavailable_on_hand_quantity": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. available_quantity (Optional): integer or null.
         * Derived and never written: on_hand minus unavailable, held, committed, and safety stock,
         * never below 0. See shortage_quantity for the excess. Whole-number quantity; fractional
         * quantities are not supported. available_quantity.anyOf[1] (Value): integer. Derived and
         * never written: on_hand minus unavailable, held, committed, and safety stock, never below
         * 0. See shortage_quantity for the excess. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. available_quantity.anyOf[2] (Value): null.
         * backordered_quantity (Optional): integer or null. Whole-number quantity; fractional
         * quantities are not supported. backordered_quantity.anyOf[1] (Value): integer.
         * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum:
         * 0. backordered_quantity.anyOf[2] (Value): null. claim_version (Optional): integer or
         * null. Advances only when held or committed quantities change. claim_version.anyOf[1]
         * (Value): integer. Advances only when held or committed quantities change. Format: int64.
         * minimum: 0. claim_version.anyOf[2] (Value): null. committed_quantity (Optional): integer
         * or null. Units promised to accepted orders. Still physically present until fulfillment
         * consumes them. Whole-number quantity; fractional quantities are not supported.
         * committed_quantity.anyOf[1] (Value): integer. Units promised to accepted orders. Still
         * physically present until fulfillment consumes them. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. committed_quantity.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. damaged_quantity (Optional): integer or null. On-hand
         * units known to be damaged. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. damaged_quantity.anyOf[1] (Value): integer. On-hand units known to be
         * damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
         * Format: int64. damaged_quantity.anyOf[2] (Value): null. held_quantity (Optional):
         * integer or null. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. held_quantity.anyOf[1]
         * (Value): integer. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * held_quantity.anyOf[2] (Value): null. incoming_quantity (Optional): integer or null.
         * Units recorded as inbound but not yet on hand. Does not count toward availability.
         * Whole-number quantity; fractional quantities are not supported.
         * incoming_quantity.anyOf[1] (Value): integer. Units recorded as inbound but not yet on
         * hand. Does not count toward availability. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. incoming_quantity.anyOf[2] (Value): null.
         * inventory_item (Optional): {@link InventoryItemPreviousAttributes} or null. The
         * inventory item this level belongs to. Present only when the list request asked for
         * expand=inventory_item. inventory_item.anyOf[1] (Value): {@link
         * InventoryItemPreviousAttributes}. inventory_item.anyOf[2] (Value): null.
         * inventory_item_id (Optional): string or null. ID of the inventory item the stock is for.
         * inventory_item_id.anyOf[1] (Value): string. ID of the inventory item the stock is for.
         * Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". inventory_item_id.anyOf[2] (Value): null.
         * inventory_level_id (Optional): string or null. Unique identifier for this inventory
         * level, prefixed `invl_`. inventory_level_id.anyOf[1] (Value): string. Unique identifier
         * for this inventory level, prefixed `invl_`. Example: "invl_01KEZF7C00H201XZXKRX5KMDDE".
         * inventory_level_id.anyOf[2] (Value): null. location_id (Optional): string or null. ID of
         * the Location that holds the stock. location_id.anyOf[1] (Value): string. ID of the
         * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * location_id.anyOf[2] (Value): null. on_hand_quantity (Optional): integer or null. Units
         * physically present at the Location, in any condition. Whole-number quantity; fractional
         * quantities are not supported. on_hand_quantity.anyOf[1] (Value): integer. Units
         * physically present at the Location, in any condition. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. on_hand_quantity.anyOf[2] (Value): null.
         * physical_version (Optional): integer or null. Advances only when on-hand or condition
         * quantities change. physical_version.anyOf[1] (Value): integer. Advances only when
         * on-hand or condition quantities change. Format: int64. minimum: 0.
         * physical_version.anyOf[2] (Value): null. quality_control_quantity (Optional): integer or
         * null. On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
         * quantities are not supported. quality_control_quantity.anyOf[1] (Value): integer.
         * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. quality_control_quantity.anyOf[2] (Value):
         * null. quarantined_quantity (Optional): integer or null. On-hand units isolated for
         * review. Not sellable. Whole-number quantity; fractional quantities are not supported.
         * quarantined_quantity.anyOf[1] (Value): integer. On-hand units isolated for review. Not
         * sellable. Whole-number quantity; fractional quantities are not supported. Format: int64.
         * quarantined_quantity.anyOf[2] (Value): null. safety_stock_quantity (Optional): integer
         * or null. Buffer withheld from allocation. Change it with PATCH
         * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities
         * are not supported. safety_stock_quantity.anyOf[1] (Value): integer. Buffer withheld from
         * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
         * quantity; fractional quantities are not supported. Format: int64.
         * safety_stock_quantity.anyOf[2] (Value): null. shortage_quantity (Optional): integer or
         * null. Derived: claims exceeding sellable physical stock. Positive only after stock is
         * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are not
         * supported. shortage_quantity.anyOf[1] (Value): integer. Derived: claims exceeding
         * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * shortage_quantity.anyOf[2] (Value): null. unavailable_on_hand_quantity (Optional):
         * integer or null. Derived: quality_control + damaged + quarantined. Whole-number
         * quantity; fractional quantities are not supported. unavailable_on_hand_quantity.anyOf[1]
         * (Value): integer. Derived: quality_control + damaged + quarantined. Whole-number
         * quantity; fractional quantities are not supported. Format: int64.
         * unavailable_on_hand_quantity.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Changes on every quantity or claim change at this level,
         * including holds and commits. Read it immediately before a PATCH. A level that a counted
         * adjustment creates without a quantity change starts at version 0. version.anyOf[1]
         * (Value): integer. Changes on every quantity or claim change at this level, including
         * holds and commits. Read it immediately before a PATCH. A level that a counted adjustment
         * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Derived and never written: on_hand minus unavailable, held, committed, and safety
             * stock, never below 0. See shortage_quantity for the excess. Whole-number quantity;
             * fractional quantities are not supported. anyOf[1] (Value): integer. Derived and
             * never written: on_hand minus unavailable, held, committed, and safety stock, never
             * below 0. See shortage_quantity for the excess. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "available_quantity"?: ((number) | (null));
            /**
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Whole-number quantity; fractional quantities are not supported. Format:
             * int64. minimum: 0. anyOf[2] (Value): null.
             */
            "backordered_quantity"?: ((number) | (null));
            /**
             * Advances only when held or committed quantities change. anyOf[1] (Value): integer.
             * Advances only when held or committed quantities change. Format: int64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "claim_version"?: ((number) | (null));
            /**
             * Units promised to accepted orders. Still physically present until fulfillment
             * consumes them. Whole-number quantity; fractional quantities are not supported.
             * anyOf[1] (Value): integer. Units promised to accepted orders. Still physically
             * present until fulfillment consumes them. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "committed_quantity"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units known to be
             * damaged. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "damaged_quantity"?: ((number) | (null));
            /**
             * Units claimed by an open reservation that has not been committed. Whole-number
             * quantity; fractional quantities are not supported. anyOf[1] (Value): integer. Units
             * claimed by an open reservation that has not been committed. Whole-number quantity;
             * fractional quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "held_quantity"?: ((number) | (null));
            /**
             * Units recorded as inbound but not yet on hand. Does not count toward availability.
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Units recorded as inbound but not yet on hand. Does not count toward
             * availability. Whole-number quantity; fractional quantities are not supported.
             * Format: int64. anyOf[2] (Value): null.
             */
            "incoming_quantity"?: ((number) | (null));
            /**
             * The inventory item this level belongs to. Present only when the list request asked
             * for expand=inventory_item. anyOf[1] (Value): {@link
             * InventoryItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_item"?: ((InventoryItemPreviousAttributes) | (null));
            /**
             * ID of the inventory item the stock is for. anyOf[1] (Value): string. ID of the
             * inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
             * anyOf[2] (Value): null.
             */
            "inventory_item_id"?: ((string) | (null));
            /**
             * Unique identifier for this inventory level, prefixed `invl_`. anyOf[1] (Value):
             * string. Unique identifier for this inventory level, prefixed `invl_`. Example:
             * "invl_01KEZF7C00H201XZXKRX5KMDDE". anyOf[2] (Value): null.
             */
            "inventory_level_id"?: ((string) | (null));
            /**
             * ID of the Location that holds the stock. anyOf[1] (Value): string. ID of the
             * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2]
             * (Value): null.
             */
            "location_id"?: ((string) | (null));
            /**
             * Units physically present at the Location, in any condition. Whole-number quantity;
             * fractional quantities are not supported. anyOf[1] (Value): integer. Units physically
             * present at the Location, in any condition. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "on_hand_quantity"?: ((number) | (null));
            /**
             * Advances only when on-hand or condition quantities change. anyOf[1] (Value):
             * integer. Advances only when on-hand or condition quantities change. Format: int64.
             * minimum: 0. anyOf[2] (Value): null.
             */
            "physical_version"?: ((number) | (null));
            /**
             * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units awaiting
             * inspection. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "quality_control_quantity"?: ((number) | (null));
            /**
             * On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units isolated for
             * review. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "quarantined_quantity"?: ((number) | (null));
            /**
             * Buffer withheld from allocation. Change it with PATCH
             * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. Buffer withheld from
             * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * anyOf[2] (Value): null.
             */
            "safety_stock_quantity"?: ((number) | (null));
            /**
             * Derived: claims exceeding sellable physical stock. Positive only after stock is
             * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are
             * not supported. anyOf[1] (Value): integer. Derived: claims exceeding sellable
             * physical stock. Positive only after stock is lost, damaged, or corrected down.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * anyOf[2] (Value): null.
             */
            "shortage_quantity"?: ((number) | (null));
            /**
             * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. Derived: quality_control +
             * damaged + quarantined. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "unavailable_on_hand_quantity"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. anyOf[1] (Value): integer.
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_level.updated". */
    "event_type"?: "inventory_level.updated";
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
 * The `inventory_level.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type InventoryLevelUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_quantity (Required): integer. Derived and never written:
     * on_hand minus unavailable, held, committed, and safety stock, never below 0. See
     * shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. object.backordered_quantity (Required): integer. Whole-number
     * quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     * object.claim_version (Required): integer. Advances only when held or committed quantities
     * change. Format: int64. minimum: 0. object.committed_quantity (Required): integer. Units
     * promised to accepted orders. Still physically present until fulfillment consumes them.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.damaged_quantity (Required): integer. On-hand units known to
     * be damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * Format: int64. object.held_quantity (Required): integer. Units claimed by an open
     * reservation that has not been committed. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. object.incoming_quantity (Required): integer. Units recorded
     * as inbound but not yet on hand. Does not count toward availability. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. object.inventory_item (Optional):
     * {@link InventoryItem}. The inventory item this level belongs to. Present only when the list
     * request asked for expand=inventory_item. A stock-keeping unit that inventory quantities are
     * tracked against. Catalog variants reference an inventory item rather than carrying their own
     * counter. object.inventory_item_id (Required): string. ID of the inventory item the stock is
     * for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". object.inventory_level_id (Required):
     * string. Unique identifier for this inventory level, prefixed `invl_`. Example:
     * "invl_01KEZF7C00H201XZXKRX5KMDDE". object.location_id (Required): string. ID of the Location
     * that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". object.on_hand_quantity
     * (Required): integer. Units physically present at the Location, in any condition.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.physical_version (Required): integer. Advances only when on-hand or condition
     * quantities change. Format: int64. minimum: 0. object.quality_control_quantity (Required):
     * integer. On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. object.quarantined_quantity (Required):
     * integer. On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. object.safety_stock_quantity (Required):
     * integer. Buffer withheld from allocation. Change it with PATCH
     * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. object.shortage_quantity (Required): integer. Derived: claims
     * exceeding sellable physical stock. Positive only after stock is lost, damaged, or corrected
     * down. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * object.unavailable_on_hand_quantity (Required): integer. Derived: quality_control + damaged
     * + quarantined. Whole-number quantity; fractional quantities are not supported. Format:
     * int64. object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.version (Required): integer. Changes on every quantity or
     * claim change at this level, including holds and commits. Read it immediately before a PATCH.
     * A level that a counted adjustment creates without a quantity change starts at version 0.
     * Format: int64. minimum: 0. previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.available_quantity (Optional): integer or null. Derived and
     * never written: on_hand minus unavailable, held, committed, and safety stock, never below 0.
     * See shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.available_quantity.anyOf[1] (Value): integer. Derived and
     * never written: on_hand minus unavailable, held, committed, and safety stock, never below 0.
     * See shortage_quantity for the excess. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.available_quantity.anyOf[2] (Value): null.
     * previous_attributes.backordered_quantity (Optional): integer or null. Whole-number quantity;
     * fractional quantities are not supported. previous_attributes.backordered_quantity.anyOf[1]
     * (Value): integer. Whole-number quantity; fractional quantities are not supported. Format:
     * int64. minimum: 0. previous_attributes.backordered_quantity.anyOf[2] (Value): null.
     * previous_attributes.claim_version (Optional): integer or null. Advances only when held or
     * committed quantities change. previous_attributes.claim_version.anyOf[1] (Value): integer.
     * Advances only when held or committed quantities change. Format: int64. minimum: 0.
     * previous_attributes.claim_version.anyOf[2] (Value): null.
     * previous_attributes.committed_quantity (Optional): integer or null. Units promised to
     * accepted orders. Still physically present until fulfillment consumes them. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.committed_quantity.anyOf[1] (Value): integer. Units promised to accepted
     * orders. Still physically present until fulfillment consumes them. Whole-number quantity;
     * fractional quantities are not supported. Format: int64.
     * previous_attributes.committed_quantity.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.damaged_quantity (Optional): integer or null. On-hand units known
     * to be damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.damaged_quantity.anyOf[1] (Value): integer. On-hand units known to be
     * damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
     * Format: int64. previous_attributes.damaged_quantity.anyOf[2] (Value): null.
     * previous_attributes.held_quantity (Optional): integer or null. Units claimed by an open
     * reservation that has not been committed. Whole-number quantity; fractional quantities are
     * not supported. previous_attributes.held_quantity.anyOf[1] (Value): integer. Units claimed by
     * an open reservation that has not been committed. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. previous_attributes.held_quantity.anyOf[2]
     * (Value): null. previous_attributes.incoming_quantity (Optional): integer or null. Units
     * recorded as inbound but not yet on hand. Does not count toward availability. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.incoming_quantity.anyOf[1] (Value): integer. Units recorded as inbound
     * but not yet on hand. Does not count toward availability. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. previous_attributes.incoming_quantity.anyOf[2]
     * (Value): null. previous_attributes.inventory_item (Optional): {@link
     * InventoryItemPreviousAttributes} or null. The inventory item this level belongs to. Present
     * only when the list request asked for expand=inventory_item.
     * previous_attributes.inventory_item.anyOf[1] (Value): {@link
     * InventoryItemPreviousAttributes}. previous_attributes.inventory_item.anyOf[2] (Value): null.
     * previous_attributes.inventory_item_id (Optional): string or null. ID of the inventory item
     * the stock is for. previous_attributes.inventory_item_id.anyOf[1] (Value): string. ID of the
     * inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     * previous_attributes.inventory_item_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_level_id (Optional): string or null. Unique identifier for
     * this inventory level, prefixed `invl_`. previous_attributes.inventory_level_id.anyOf[1]
     * (Value): string. Unique identifier for this inventory level, prefixed `invl_`. Example:
     * "invl_01KEZF7C00H201XZXKRX5KMDDE". previous_attributes.inventory_level_id.anyOf[2] (Value):
     * null. previous_attributes.location_id (Optional): string or null. ID of the Location that
     * holds the stock. previous_attributes.location_id.anyOf[1] (Value): string. ID of the
     * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.location_id.anyOf[2] (Value): null. previous_attributes.on_hand_quantity
     * (Optional): integer or null. Units physically present at the Location, in any condition.
     * Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.on_hand_quantity.anyOf[1] (Value): integer. Units physically present at
     * the Location, in any condition. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.on_hand_quantity.anyOf[2] (Value): null.
     * previous_attributes.physical_version (Optional): integer or null. Advances only when on-hand
     * or condition quantities change. previous_attributes.physical_version.anyOf[1] (Value):
     * integer. Advances only when on-hand or condition quantities change. Format: int64. minimum:
     * 0. previous_attributes.physical_version.anyOf[2] (Value): null.
     * previous_attributes.quality_control_quantity (Optional): integer or null. On-hand units
     * awaiting inspection. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.quality_control_quantity.anyOf[1] (Value): integer. On-hand
     * units awaiting inspection. Not sellable. Whole-number quantity; fractional quantities are
     * not supported. Format: int64. previous_attributes.quality_control_quantity.anyOf[2] (Value):
     * null. previous_attributes.quarantined_quantity (Optional): integer or null. On-hand units
     * isolated for review. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. previous_attributes.quarantined_quantity.anyOf[1] (Value): integer. On-hand units
     * isolated for review. Not sellable. Whole-number quantity; fractional quantities are not
     * supported. Format: int64. previous_attributes.quarantined_quantity.anyOf[2] (Value): null.
     * previous_attributes.safety_stock_quantity (Optional): integer or null. Buffer withheld from
     * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
     * quantity; fractional quantities are not supported.
     * previous_attributes.safety_stock_quantity.anyOf[1] (Value): integer. Buffer withheld from
     * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
     * quantity; fractional quantities are not supported. Format: int64.
     * previous_attributes.safety_stock_quantity.anyOf[2] (Value): null.
     * previous_attributes.shortage_quantity (Optional): integer or null. Derived: claims exceeding
     * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
     * Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.shortage_quantity.anyOf[1] (Value): integer. Derived: claims exceeding
     * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
     * Whole-number quantity; fractional quantities are not supported. Format: int64.
     * previous_attributes.shortage_quantity.anyOf[2] (Value): null.
     * previous_attributes.unavailable_on_hand_quantity (Optional): integer or null. Derived:
     * quality_control + damaged + quarantined. Whole-number quantity; fractional quantities are
     * not supported. previous_attributes.unavailable_on_hand_quantity.anyOf[1] (Value): integer.
     * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     * previous_attributes.unavailable_on_hand_quantity.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Changes on every quantity or
     * claim change at this level, including holds and commits. Read it immediately before a PATCH.
     * A level that a counted adjustment creates without a quantity change starts at version 0.
     * previous_attributes.version.anyOf[1] (Value): integer. Changes on every quantity or claim
     * change at this level, including holds and commits. Read it immediately before a PATCH. A
     * level that a counted adjustment creates without a quantity change starts at version 0.
     * Format: int64. minimum: 0. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_quantity (Required): integer. Derived and never written: on_hand minus
         * unavailable, held, committed, and safety stock, never below 0. See shortage_quantity for
         * the excess. Whole-number quantity; fractional quantities are not supported. Format:
         * int64. backordered_quantity (Required): integer. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. minimum: 0. claim_version (Required):
         * integer. Advances only when held or committed quantities change. Format: int64. minimum:
         * 0. committed_quantity (Required): integer. Units promised to accepted orders. Still
         * physically present until fulfillment consumes them. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". damaged_quantity
         * (Required): integer. On-hand units known to be damaged. Not sellable. Whole-number
         * quantity; fractional quantities are not supported. Format: int64. held_quantity
         * (Required): integer. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * incoming_quantity (Required): integer. Units recorded as inbound but not yet on hand.
         * Does not count toward availability. Whole-number quantity; fractional quantities are not
         * supported. Format: int64. inventory_item (Optional): {@link InventoryItem}. The
         * inventory item this level belongs to. Present only when the list request asked for
         * expand=inventory_item. A stock-keeping unit that inventory quantities are tracked
         * against. Catalog variants reference an inventory item rather than carrying their own
         * counter. inventory_item_id (Required): string. ID of the inventory item the stock is
         * for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". inventory_level_id (Required): string.
         * Unique identifier for this inventory level, prefixed `invl_`. Example:
         * "invl_01KEZF7C00H201XZXKRX5KMDDE". location_id (Required): string. ID of the Location
         * that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". on_hand_quantity
         * (Required): integer. Units physically present at the Location, in any condition.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * physical_version (Required): integer. Advances only when on-hand or condition quantities
         * change. Format: int64. minimum: 0. quality_control_quantity (Required): integer. On-hand
         * units awaiting inspection. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. quarantined_quantity (Required): integer. On-hand
         * units isolated for review. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. safety_stock_quantity (Required): integer. Buffer
         * withheld from allocation. Change it with PATCH
         * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. shortage_quantity (Required): integer. Derived: claims
         * exceeding sellable physical stock. Positive only after stock is lost, damaged, or
         * corrected down. Whole-number quantity; fractional quantities are not supported. Format:
         * int64. unavailable_on_hand_quantity (Required): integer. Derived: quality_control +
         * damaged + quarantined. Whole-number quantity; fractional quantities are not supported.
         * Format: int64. updated_at (Required): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". version (Required): integer. Changes on every quantity
         * or claim change at this level, including holds and commits. Read it immediately before a
         * PATCH. A level that a counted adjustment creates without a quantity change starts at
         * version 0. Format: int64. minimum: 0.
         */
        "object": {
            /**
             * Derived and never written: on_hand minus unavailable, held, committed, and safety
             * stock, never below 0. See shortage_quantity for the excess. Whole-number quantity;
             * fractional quantities are not supported. Format: int64.
             */
            "available_quantity": number;
            /**
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * minimum: 0.
             */
            "backordered_quantity": number;
            /**
             * Advances only when held or committed quantities change. Format: int64. minimum: 0.
             */
            "claim_version": number;
            /**
             * Units promised to accepted orders. Still physically present until fulfillment
             * consumes them. Whole-number quantity; fractional quantities are not supported.
             * Format: int64.
             */
            "committed_quantity": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "damaged_quantity": number;
            /**
             * Units claimed by an open reservation that has not been committed. Whole-number
             * quantity; fractional quantities are not supported. Format: int64.
             */
            "held_quantity": number;
            /**
             * Units recorded as inbound but not yet on hand. Does not count toward availability.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             */
            "incoming_quantity": number;
            /**
             * The inventory item this level belongs to. Present only when the list request asked
             * for expand=inventory_item. A stock-keeping unit that inventory quantities are
             * tracked against. Catalog variants reference an inventory item rather than carrying
             * their own counter.
             */
            "inventory_item"?: InventoryItem;
            /**
             * ID of the inventory item the stock is for. Example:
             * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
             */
            "inventory_item_id": string;
            /**
             * Unique identifier for this inventory level, prefixed `invl_`. Example:
             * "invl_01KEZF7C00H201XZXKRX5KMDDE".
             */
            "inventory_level_id": string;
            /**
             * ID of the Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             */
            "location_id": string;
            /**
             * Units physically present at the Location, in any condition. Whole-number quantity;
             * fractional quantities are not supported. Format: int64.
             */
            "on_hand_quantity": number;
            /**
             * Advances only when on-hand or condition quantities change. Format: int64. minimum:
             * 0.
             */
            "physical_version": number;
            /**
             * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "quality_control_quantity": number;
            /**
             * On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "quarantined_quantity": number;
            /**
             * Buffer withheld from allocation. Change it with PATCH
             * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "safety_stock_quantity": number;
            /**
             * Derived: claims exceeding sellable physical stock. Positive only after stock is
             * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are
             * not supported. Format: int64.
             */
            "shortage_quantity": number;
            /**
             * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
             * quantities are not supported. Format: int64.
             */
            "unavailable_on_hand_quantity": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. available_quantity (Optional): integer or null.
         * Derived and never written: on_hand minus unavailable, held, committed, and safety stock,
         * never below 0. See shortage_quantity for the excess. Whole-number quantity; fractional
         * quantities are not supported. available_quantity.anyOf[1] (Value): integer. Derived and
         * never written: on_hand minus unavailable, held, committed, and safety stock, never below
         * 0. See shortage_quantity for the excess. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. available_quantity.anyOf[2] (Value): null.
         * backordered_quantity (Optional): integer or null. Whole-number quantity; fractional
         * quantities are not supported. backordered_quantity.anyOf[1] (Value): integer.
         * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum:
         * 0. backordered_quantity.anyOf[2] (Value): null. claim_version (Optional): integer or
         * null. Advances only when held or committed quantities change. claim_version.anyOf[1]
         * (Value): integer. Advances only when held or committed quantities change. Format: int64.
         * minimum: 0. claim_version.anyOf[2] (Value): null. committed_quantity (Optional): integer
         * or null. Units promised to accepted orders. Still physically present until fulfillment
         * consumes them. Whole-number quantity; fractional quantities are not supported.
         * committed_quantity.anyOf[1] (Value): integer. Units promised to accepted orders. Still
         * physically present until fulfillment consumes them. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. committed_quantity.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. damaged_quantity (Optional): integer or null. On-hand
         * units known to be damaged. Not sellable. Whole-number quantity; fractional quantities
         * are not supported. damaged_quantity.anyOf[1] (Value): integer. On-hand units known to be
         * damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
         * Format: int64. damaged_quantity.anyOf[2] (Value): null. held_quantity (Optional):
         * integer or null. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. held_quantity.anyOf[1]
         * (Value): integer. Units claimed by an open reservation that has not been committed.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * held_quantity.anyOf[2] (Value): null. incoming_quantity (Optional): integer or null.
         * Units recorded as inbound but not yet on hand. Does not count toward availability.
         * Whole-number quantity; fractional quantities are not supported.
         * incoming_quantity.anyOf[1] (Value): integer. Units recorded as inbound but not yet on
         * hand. Does not count toward availability. Whole-number quantity; fractional quantities
         * are not supported. Format: int64. incoming_quantity.anyOf[2] (Value): null.
         * inventory_item (Optional): {@link InventoryItemPreviousAttributes} or null. The
         * inventory item this level belongs to. Present only when the list request asked for
         * expand=inventory_item. inventory_item.anyOf[1] (Value): {@link
         * InventoryItemPreviousAttributes}. inventory_item.anyOf[2] (Value): null.
         * inventory_item_id (Optional): string or null. ID of the inventory item the stock is for.
         * inventory_item_id.anyOf[1] (Value): string. ID of the inventory item the stock is for.
         * Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". inventory_item_id.anyOf[2] (Value): null.
         * inventory_level_id (Optional): string or null. Unique identifier for this inventory
         * level, prefixed `invl_`. inventory_level_id.anyOf[1] (Value): string. Unique identifier
         * for this inventory level, prefixed `invl_`. Example: "invl_01KEZF7C00H201XZXKRX5KMDDE".
         * inventory_level_id.anyOf[2] (Value): null. location_id (Optional): string or null. ID of
         * the Location that holds the stock. location_id.anyOf[1] (Value): string. ID of the
         * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * location_id.anyOf[2] (Value): null. on_hand_quantity (Optional): integer or null. Units
         * physically present at the Location, in any condition. Whole-number quantity; fractional
         * quantities are not supported. on_hand_quantity.anyOf[1] (Value): integer. Units
         * physically present at the Location, in any condition. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. on_hand_quantity.anyOf[2] (Value): null.
         * physical_version (Optional): integer or null. Advances only when on-hand or condition
         * quantities change. physical_version.anyOf[1] (Value): integer. Advances only when
         * on-hand or condition quantities change. Format: int64. minimum: 0.
         * physical_version.anyOf[2] (Value): null. quality_control_quantity (Optional): integer or
         * null. On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
         * quantities are not supported. quality_control_quantity.anyOf[1] (Value): integer.
         * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
         * quantities are not supported. Format: int64. quality_control_quantity.anyOf[2] (Value):
         * null. quarantined_quantity (Optional): integer or null. On-hand units isolated for
         * review. Not sellable. Whole-number quantity; fractional quantities are not supported.
         * quarantined_quantity.anyOf[1] (Value): integer. On-hand units isolated for review. Not
         * sellable. Whole-number quantity; fractional quantities are not supported. Format: int64.
         * quarantined_quantity.anyOf[2] (Value): null. safety_stock_quantity (Optional): integer
         * or null. Buffer withheld from allocation. Change it with PATCH
         * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities
         * are not supported. safety_stock_quantity.anyOf[1] (Value): integer. Buffer withheld from
         * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number
         * quantity; fractional quantities are not supported. Format: int64.
         * safety_stock_quantity.anyOf[2] (Value): null. shortage_quantity (Optional): integer or
         * null. Derived: claims exceeding sellable physical stock. Positive only after stock is
         * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are not
         * supported. shortage_quantity.anyOf[1] (Value): integer. Derived: claims exceeding
         * sellable physical stock. Positive only after stock is lost, damaged, or corrected down.
         * Whole-number quantity; fractional quantities are not supported. Format: int64.
         * shortage_quantity.anyOf[2] (Value): null. unavailable_on_hand_quantity (Optional):
         * integer or null. Derived: quality_control + damaged + quarantined. Whole-number
         * quantity; fractional quantities are not supported. unavailable_on_hand_quantity.anyOf[1]
         * (Value): integer. Derived: quality_control + damaged + quarantined. Whole-number
         * quantity; fractional quantities are not supported. Format: int64.
         * unavailable_on_hand_quantity.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Changes on every quantity or claim change at this level,
         * including holds and commits. Read it immediately before a PATCH. A level that a counted
         * adjustment creates without a quantity change starts at version 0. version.anyOf[1]
         * (Value): integer. Changes on every quantity or claim change at this level, including
         * holds and commits. Read it immediately before a PATCH. A level that a counted adjustment
         * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Derived and never written: on_hand minus unavailable, held, committed, and safety
             * stock, never below 0. See shortage_quantity for the excess. Whole-number quantity;
             * fractional quantities are not supported. anyOf[1] (Value): integer. Derived and
             * never written: on_hand minus unavailable, held, committed, and safety stock, never
             * below 0. See shortage_quantity for the excess. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "available_quantity"?: ((number) | (null));
            /**
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Whole-number quantity; fractional quantities are not supported. Format:
             * int64. minimum: 0. anyOf[2] (Value): null.
             */
            "backordered_quantity"?: ((number) | (null));
            /**
             * Advances only when held or committed quantities change. anyOf[1] (Value): integer.
             * Advances only when held or committed quantities change. Format: int64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "claim_version"?: ((number) | (null));
            /**
             * Units promised to accepted orders. Still physically present until fulfillment
             * consumes them. Whole-number quantity; fractional quantities are not supported.
             * anyOf[1] (Value): integer. Units promised to accepted orders. Still physically
             * present until fulfillment consumes them. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "committed_quantity"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units known to be
             * damaged. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "damaged_quantity"?: ((number) | (null));
            /**
             * Units claimed by an open reservation that has not been committed. Whole-number
             * quantity; fractional quantities are not supported. anyOf[1] (Value): integer. Units
             * claimed by an open reservation that has not been committed. Whole-number quantity;
             * fractional quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "held_quantity"?: ((number) | (null));
            /**
             * Units recorded as inbound but not yet on hand. Does not count toward availability.
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Units recorded as inbound but not yet on hand. Does not count toward
             * availability. Whole-number quantity; fractional quantities are not supported.
             * Format: int64. anyOf[2] (Value): null.
             */
            "incoming_quantity"?: ((number) | (null));
            /**
             * The inventory item this level belongs to. Present only when the list request asked
             * for expand=inventory_item. anyOf[1] (Value): {@link
             * InventoryItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_item"?: ((InventoryItemPreviousAttributes) | (null));
            /**
             * ID of the inventory item the stock is for. anyOf[1] (Value): string. ID of the
             * inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
             * anyOf[2] (Value): null.
             */
            "inventory_item_id"?: ((string) | (null));
            /**
             * Unique identifier for this inventory level, prefixed `invl_`. anyOf[1] (Value):
             * string. Unique identifier for this inventory level, prefixed `invl_`. Example:
             * "invl_01KEZF7C00H201XZXKRX5KMDDE". anyOf[2] (Value): null.
             */
            "inventory_level_id"?: ((string) | (null));
            /**
             * ID of the Location that holds the stock. anyOf[1] (Value): string. ID of the
             * Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2]
             * (Value): null.
             */
            "location_id"?: ((string) | (null));
            /**
             * Units physically present at the Location, in any condition. Whole-number quantity;
             * fractional quantities are not supported. anyOf[1] (Value): integer. Units physically
             * present at the Location, in any condition. Whole-number quantity; fractional
             * quantities are not supported. Format: int64. anyOf[2] (Value): null.
             */
            "on_hand_quantity"?: ((number) | (null));
            /**
             * Advances only when on-hand or condition quantities change. anyOf[1] (Value):
             * integer. Advances only when on-hand or condition quantities change. Format: int64.
             * minimum: 0. anyOf[2] (Value): null.
             */
            "physical_version"?: ((number) | (null));
            /**
             * On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units awaiting
             * inspection. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "quality_control_quantity"?: ((number) | (null));
            /**
             * On-hand units isolated for review. Not sellable. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. On-hand units isolated for
             * review. Not sellable. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "quarantined_quantity"?: ((number) | (null));
            /**
             * Buffer withheld from allocation. Change it with PATCH
             * /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. Buffer withheld from
             * allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * anyOf[2] (Value): null.
             */
            "safety_stock_quantity"?: ((number) | (null));
            /**
             * Derived: claims exceeding sellable physical stock. Positive only after stock is
             * lost, damaged, or corrected down. Whole-number quantity; fractional quantities are
             * not supported. anyOf[1] (Value): integer. Derived: claims exceeding sellable
             * physical stock. Positive only after stock is lost, damaged, or corrected down.
             * Whole-number quantity; fractional quantities are not supported. Format: int64.
             * anyOf[2] (Value): null.
             */
            "shortage_quantity"?: ((number) | (null));
            /**
             * Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional
             * quantities are not supported. anyOf[1] (Value): integer. Derived: quality_control +
             * damaged + quarantined. Whole-number quantity; fractional quantities are not
             * supported. Format: int64. anyOf[2] (Value): null.
             */
            "unavailable_on_hand_quantity"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. anyOf[1] (Value): integer.
             * Changes on every quantity or claim change at this level, including holds and
             * commits. Read it immediately before a PATCH. A level that a counted adjustment
             * creates without a quantity change starts at version 0. Format: int64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_level.updated". */
    "event_type"?: "inventory_level.updated";
});
export type InventoryLevelsGetParams = {
    /**
     * Include related objects in the response. Supported expansions: inventory_item. Include the
     * full inventory item with expand=inventory_item. Requires commerce.inventory.read. Limits: at
     * most 10 unique expand paths per request. [] enum: "inventory_item". Value enum:
     * "inventory_item". anyOf[1] (Value): Array of string. [] enum: "inventory_item". anyOf[1][]
     * (Value): string. Value enum: "inventory_item". anyOf[2] (Value): string. Value enum:
     * "inventory_item".
     */
    "expand"?: InputValue<("inventory_item") | readonly ("inventory_item")[]>;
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
export type InventoryLevelsListParams = {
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
     * Filter by inventory item. pattern: ^invi_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id"?: InputValue<string>;
    /**
     * Filter by inventory items linked to the product's non-deleted variants. An item shared by
     * several variants returns one level per Location. pattern:
     * ^prod_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id"?: InputValue<string>;
    /**
     * Filter by Location. pattern: ^loc_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: InputValue<string>;
    /**
     * Filter by the status of the inventory item the level belongs to. Only active items can be
     * routed or reserved. Values are trimmed and deduplicated in first-seen order; empty or
     * unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "active", "inactive", "archived". Value enum: "active", "inactive",
     * "archived". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "active", "inactive",
     * "archived". anyOf[1][] (Value): string. Value enum: "active", "inactive", "archived".
     * anyOf[2] (Value): string. Value enum: "active", "inactive", "archived".
     */
    "inventory_item_status"?: InputValue<("active" | "inactive" | "archived") | readonly ("active" | "inactive" | "archived")[]>;
    /**
     * True selects levels with available quantity; false selects levels with zero available
     * quantity. Omit for all levels.
     */
    "has_available_quantity"?: InputValue<boolean>;
    /**
     * True selects levels with unavailable physical stock; false selects levels with none. Omit
     * for all levels.
     */
    "has_unavailable_condition"?: InputValue<boolean>;
    /** True selects levels with a shortage; false selects levels with none. Omit for all levels. */
    "has_shortage"?: InputValue<boolean>;
    /**
     * Search inventory item ID, name, SKU, or barcode. Case-insensitive substring match.
     * maxLength: 255.
     */
    "query"?: InputValue<string>;
    /** Inclusive lower bound on available_quantity. Format: int64. minimum: 0. */
    "min_available_quantity"?: InputValue<number>;
    /** Inclusive upper bound on available_quantity. Format: int64. minimum: 0. */
    "max_available_quantity"?: InputValue<number>;
    /** Inclusive lower bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_before"?: InputValue<string | globalThis.Date>;
    /**
     * Include related objects in the response. Supported expansions: inventory_item. The expansion
     * resolves with one batched lookup per page. Expansion requires commerce.inventory.read.
     * Limits: at most 10 unique expand paths per request. [] enum: "inventory_item". Value enum:
     * "inventory_item". anyOf[1] (Value): Array of string. [] enum: "inventory_item". anyOf[1][]
     * (Value): string. Value enum: "inventory_item". anyOf[2] (Value): string. Value enum:
     * "inventory_item".
     */
    "expand"?: InputValue<("inventory_item") | readonly ("inventory_item")[]>;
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
export type InventoryLevelsUpdateParams = (InputValue<UpdateInventoryLevelRequestInput>)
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
/** An immutable record of a single quantity change, including the level state it produced. */
export type InventoryMovement = {
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "backordered_quantity_delta": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "committed_quantity_delta": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The credential that recorded this movement. `null` when Flint recorded it on its own, such
     * as an expired hold or a fulfillment handoff. anyOf[1] (Value): {@link ResourceReference}. A
     * reference to another resource by `resource_type` and `resource_id`. anyOf[2] (Value): null.
     */
    "created_by": ((ResourceReference) | (null));
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "damaged_quantity_delta": number;
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_actor_id"?: string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "held_quantity_delta": number;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key": string | null;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "incoming_quantity_delta": number;
    /**
     * The inventory item this movement is about. Present only when the list request asked for
     * expand=inventory_item. A stock-keeping unit that inventory quantities are tracked against.
     * Catalog variants reference an inventory item rather than carrying their own counter.
     */
    "inventory_item"?: InventoryItem;
    /** ID of the inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". */
    "inventory_item_id": string;
    /**
     * Claim version of the inventory level after this movement. Advances when held or committed
     * quantities change. Format: int64. minimum: 0.
     */
    "inventory_level_claim_version": number;
    /**
     * ID of the inventory level this movement changed. Example: "invl_01KEZF7C00H201XZXKRX5KMDDE".
     */
    "inventory_level_id": string;
    /**
     * Physical version of the inventory level after this movement. Advances when on-hand or
     * condition quantities change. Format: int64. minimum: 0.
     */
    "inventory_level_physical_version": number;
    /** Version of the inventory level after this movement. Format: int64. minimum: 1. */
    "inventory_level_version": number;
    /**
     * Unique identifier for this inventory movement, prefixed `invm_`. Example:
     * "invm_01KEZF7C00DYPFT9PS0NZY805Z".
     */
    "inventory_movement_id": string;
    /** ID of the Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "location_id": string;
    /** Note recorded with the command that wrote this movement. Absent when it had none. */
    "note"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "on_hand_quantity_delta": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quality_control_quantity_delta": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quarantined_quantity_delta": number;
    /**
     * The adjustment's reason. Present only on adjustment movements; other movement types already
     * describe what happened. Value enum: "received", "returned", "sold", "theft", "loss",
     * "condition_changed", "counted", "correction".
     */
    "reason"?: "received"
        | "returned"
        | "sold"
        | "theft"
        | "loss"
        | "condition_changed"
        | "counted"
        | "correction"
        | (string & {});
    /**
     * The inventory level as it stood after this movement. The quantity state of one inventory
     * item at one Location.
     */
    "resulting_inventory_level": InventoryLevel;
    /**
     * ID of the Return disposition whose receipt wrote this movement. Absent on other movements.
     * Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "return_disposition_id"?: string;
    /**
     * ID of the Return whose receipt wrote this movement. Absent on other movements. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "safety_stock_quantity_delta": number;
    /** Format: int64. minimum: 0. */
    "source_observation_sequence"?: number;
    /**
     * The GET-able resource whose write recorded this movement. A reference to another resource by
     * `resource_type` and `resource_id`.
     */
    "source_reference": ResourceReference;
    /**
     * System the change came from, such as a point-of-sale or warehouse system. `null` when the
     * request named no source system. anyOf[1] (Value): {@link InventorySourceSystem}. The system
     * an inventory event came from, such as manual entry, a point of sale, a warehouse system, or
     * Flint, with your source identifier when it applies. anyOf[2] (Value): null.
     */
    "source_system": ((InventorySourceSystem) | (null));
    /**
     * What caused this movement. Value enum: "adjustment", "count_applied",
     * "reservation_consumed", "reservation_committed", "reservation_commitment_released",
     * "reservation_expired", "reservation_held", "reservation_hold_released",
     * "reservation_reallocated_in", "reservation_reallocated_out", "return_received",
     * "safety_stock_change", "transfer_departed", "transfer_received", "transfer_returned",
     * "transfer_lost".
     */
    "type": "adjustment"
        | "count_applied"
        | "reservation_consumed"
        | "reservation_committed"
        | "reservation_commitment_released"
        | "reservation_expired"
        | "reservation_held"
        | "reservation_hold_released"
        | "reservation_reallocated_in"
        | "reservation_reallocated_out"
        | "return_received"
        | "safety_stock_change"
        | "transfer_departed"
        | "transfer_received"
        | "transfer_returned"
        | "transfer_lost"
        | (string & {});
};
