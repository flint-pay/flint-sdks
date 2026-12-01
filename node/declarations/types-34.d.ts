import type { InputValue } from '../runtime.js';
import type { UpdateInventoryItemRequestInput, UpdateInventoryLevelRequestInput } from './types-79.js';
import type { InventoryItem, InventoryItemPreviousAttributes } from './types-33.js';
import type { ResponseMeta } from './types-65.js';
import type { MerchantWebhookEnvelope } from './types-45.js';
import type { PartnerWebhookEnvelope } from './types-52.js';
import type {
    InventorySourceSystem,
    InventorySourceSystemRequest,
    InventorySourceSystemRequestInput,
    InventoryRoutingSource,
    InventoryReservationOwnerPreviousAttributes,
    InventoryRoutingSourcePreviousAttributes,
    InventoryReservationOwnerOrder
} from './types-35.js';
import type { ResourceReference } from './types-64.js';
import type { CreateInventoryReceiptRequestInput } from './types-11.js';
import type { DisputesAcceptParams } from './types-27.js';
import type { InventoryActionRequired, InventoryActionRequiredPreviousAttributes } from './types-32.js';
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
/** A page of `InventoryMovement` objects. */
export type InventoryMovementListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * InventoryMovement}. An immutable record of a single quantity change, including the level
     * state it produced.
     */
    "data": Array<InventoryMovement>;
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
/** A response containing `InventoryMovement` data. */
export type InventoryMovementResponse = {
    /**
     * Resource, collection, or operation result returned by this request. An immutable record of a
     * single quantity change, including the level state it produced.
     */
    "data": InventoryMovement;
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
export type InventoryMovementsGetParams = InventoryLevelsGetParams;
export type InventoryMovementsListParams = {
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
     * Filter by Location. pattern: ^loc_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: InputValue<string>;
    /**
     * Filter by movement type. Values are trimmed and deduplicated in first-seen order; empty or
     * unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "adjustment", "count_applied", "reservation_consumed",
     * "reservation_committed", "reservation_commitment_released", "reservation_expired",
     * "reservation_held", "reservation_hold_released", "reservation_reallocated_in",
     * "reservation_reallocated_out", "return_received", "safety_stock_change",
     * "transfer_departed", "transfer_received", "transfer_returned", "transfer_lost". Value enum:
     * "adjustment", "count_applied", "reservation_consumed", "reservation_committed",
     * "reservation_commitment_released", "reservation_expired", "reservation_held",
     * "reservation_hold_released", "reservation_reallocated_in", "reservation_reallocated_out",
     * "return_received", "safety_stock_change", "transfer_departed", "transfer_received",
     * "transfer_returned", "transfer_lost". anyOf[1] (Value): Array of string. minItems: 1. []
     * enum: "adjustment", "count_applied", "reservation_consumed", "reservation_committed",
     * "reservation_commitment_released", "reservation_expired", "reservation_held",
     * "reservation_hold_released", "reservation_reallocated_in", "reservation_reallocated_out",
     * "return_received", "safety_stock_change", "transfer_departed", "transfer_received",
     * "transfer_returned", "transfer_lost". anyOf[1][] (Value): string. Value enum: "adjustment",
     * "count_applied", "reservation_consumed", "reservation_committed",
     * "reservation_commitment_released", "reservation_expired", "reservation_held",
     * "reservation_hold_released", "reservation_reallocated_in", "reservation_reallocated_out",
     * "return_received", "safety_stock_change", "transfer_departed", "transfer_received",
     * "transfer_returned", "transfer_lost". anyOf[2] (Value): string. Value enum: "adjustment",
     * "count_applied", "reservation_consumed", "reservation_committed",
     * "reservation_commitment_released", "reservation_expired", "reservation_held",
     * "reservation_hold_released", "reservation_reallocated_in", "reservation_reallocated_out",
     * "return_received", "safety_stock_change", "transfer_departed", "transfer_received",
     * "transfer_returned", "transfer_lost".
     */
    "type"?: InputValue<("adjustment"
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
        | "transfer_lost")
        | readonly ("adjustment"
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
        | "transfer_lost")[]>;
    /**
     * Filter adjustment movements by the adjustment reason. Values are trimmed and deduplicated in
     * first-seen order; empty or unknown entries are rejected. Values within this filter are ORed;
     * separate filters are ANDed. [] enum: "received", "returned", "sold", "theft", "loss",
     * "condition_changed", "counted", "correction". Value enum: "received", "returned", "sold",
     * "theft", "loss", "condition_changed", "counted", "correction". anyOf[1] (Value): Array of
     * string. minItems: 1. [] enum: "received", "returned", "sold", "theft", "loss",
     * "condition_changed", "counted", "correction". anyOf[1][] (Value): string. Value enum:
     * "received", "returned", "sold", "theft", "loss", "condition_changed", "counted",
     * "correction". anyOf[2] (Value): string. Value enum: "received", "returned", "sold", "theft",
     * "loss", "condition_changed", "counted", "correction".
     */
    "reason"?: InputValue<("received" | "returned" | "sold" | "theft" | "loss" | "condition_changed" | "counted" | "correction")
        | readonly ("received" | "returned" | "sold" | "theft" | "loss" | "condition_changed" | "counted" | "correction")[]>;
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
    /**
     * Filter by the customer Return that produced the movement. pattern:
     * ^ret_[0-9A-HJKMNP-TV-Z]{26}$. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: InputValue<string>;
    /**
     * Filter by the Return disposition that produced the movement. pattern:
     * ^retdsp_[0-9A-HJKMNP-TV-Z]{26}$. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "return_disposition_id"?: InputValue<string>;
    /** Sort direction. Defaults to asc. Default: "asc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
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
     * Filter by source-system type. Values are trimmed and deduplicated in first-seen order; empty
     * or unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "manual", "pos", "wms", "erp", "flint", "other". Value enum: "manual",
     * "pos", "wms", "erp", "flint", "other". anyOf[1] (Value): Array of string. minItems: 1. []
     * enum: "manual", "pos", "wms", "erp", "flint", "other". anyOf[1][] (Value): string. Value
     * enum: "manual", "pos", "wms", "erp", "flint", "other". anyOf[2] (Value): string. Value enum:
     * "manual", "pos", "wms", "erp", "flint", "other".
     */
    "source_system_type"?: InputValue<("manual" | "pos" | "wms" | "erp" | "flint" | "other")
        | readonly ("manual" | "pos" | "wms" | "erp" | "flint" | "other")[]>;
    /** Filter by external source ID. Example: "warehouse-1842". */
    "external_source_id"?: InputValue<string>;
    /** Filter by external actor ID. Example: "warehouse-1842". */
    "external_actor_id"?: InputValue<string>;
    /** Inclusive lower bound on occurred_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "occurred_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on occurred_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "occurred_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /**
     * Filter by source_reference.resource_type. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "fulfillment", "inventory_adjustment", "inventory_count",
     * "inventory_level", "inventory_receipt", "inventory_reservation", "inventory_transfer". Value
     * enum: "fulfillment", "inventory_adjustment", "inventory_count", "inventory_level",
     * "inventory_receipt", "inventory_reservation", "inventory_transfer". anyOf[1] (Value): Array
     * of string. minItems: 1. [] enum: "fulfillment", "inventory_adjustment", "inventory_count",
     * "inventory_level", "inventory_receipt", "inventory_reservation", "inventory_transfer".
     * anyOf[1][] (Value): string. Value enum: "fulfillment", "inventory_adjustment",
     * "inventory_count", "inventory_level", "inventory_receipt", "inventory_reservation",
     * "inventory_transfer". anyOf[2] (Value): string. Value enum: "fulfillment",
     * "inventory_adjustment", "inventory_count", "inventory_level", "inventory_receipt",
     * "inventory_reservation", "inventory_transfer".
     */
    "source_reference_type"?: InputValue<("fulfillment"
        | "inventory_adjustment"
        | "inventory_count"
        | "inventory_level"
        | "inventory_receipt"
        | "inventory_reservation"
        | "inventory_transfer")
        | readonly ("fulfillment"
        | "inventory_adjustment"
        | "inventory_count"
        | "inventory_level"
        | "inventory_receipt"
        | "inventory_reservation"
        | "inventory_transfer")[]>;
    /**
     * Filter by source_reference.resource_id. pattern:
     * ^(ful|invadj|invc|invl|invr|invrea|invrec|invtr)_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "invadj_01KEZF7C00HFCAS32T4NVHX75M".
     */
    "source_reference_id"?: InputValue<string>;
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
 * How Flint handles inventory failures for one order source: the action after a post-payment
 * inventory failure and for a blocked subscription.
 */
export type InventoryOriginPolicy = {
    /**
     * What Flint does when it can't deduct stock for an order after the order is paid. Value enum:
     * "exception_state", "auto_refund".
     */
    "post_payment_inventory_failure_action"?: "exception_state" | "auto_refund" | (string & {});
    /**
     * What happens when a subscription renewal cannot get stock. inventory_blocked_open_invoice
     * creates an open invoice with collection_block_status inventory_blocked, external collection,
     * caller-managed delivery, and no due date. past_due moves the subscription to past due. Value
     * enum: "inventory_blocked_open_invoice", "past_due".
     */
    "subscription_inventory_block_action"?: "inventory_blocked_open_invoice" | "past_due" | (string & {});
};
/**
 * How Flint handles inventory failures for one order source: the action after a post-payment
 * inventory failure and for a blocked subscription.
 */
export type InventoryOriginPolicyRequestInput = {
    /**
     * What Flint does when it can't deduct stock for an order after the order is paid. Value enum:
     * "exception_state", "auto_refund".
     */
    "post_payment_inventory_failure_action"?: "exception_state" | "auto_refund";
    /**
     * What happens when a subscription renewal cannot get stock. inventory_blocked_open_invoice
     * creates an open invoice with collection_block_status inventory_blocked, external collection,
     * caller-managed delivery, and no due date. past_due moves the subscription to past due. Value
     * enum: "inventory_blocked_open_invoice", "past_due".
     */
    "subscription_inventory_block_action"?: "inventory_blocked_open_invoice" | "past_due";
};
/** Where and when an inventory event happened: the source system, external actor, and time. */
export type InventoryProvenanceRequest = ({
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_actor_id"?: string;
    /**
     * When the event occurred, at most 5 minutes in the future. Required when source_system.type
     * is pos, wms, erp, or other. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string;
    /**
     * System the change came from, such as a point-of-sale or warehouse system. The source system
     * you report for an inventory event, such as manual, pos, wms, erp, or other, with your
     * identifier when it applies.
     */
    "source_system"?: InventorySourceSystemRequest;
});
/** Where and when an inventory event happened: the source system, external actor, and time. */
export type InventoryProvenanceRequestInput = ({
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_actor_id"?: string;
    /**
     * When the event occurred, at most 5 minutes in the future. Required when source_system.type
     * is pos, wms, erp, or other. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string | globalThis.Date;
    /**
     * System the change came from, such as a point-of-sale or warehouse system. The source system
     * you report for an inventory event, such as manual, pos, wms, erp, or other, with your
     * identifier when it applies.
     */
    "source_system"?: InventorySourceSystemRequestInput;
});
/**
 * Returned units received into Inventory, from a Return disposition or against the reservation
 * line that consumed them. For supplier deliveries, use POST /v1/inventory-adjustments with
 * reason: received.
 */
export type InventoryReceipt = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_actor_id"?: string;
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
     * Unique identifier for this inventory receipt, prefixed `invrec_`. Example:
     * "invrec_01KEZF7C00JXXCYA06SH8RCM2N".
     */
    "inventory_receipt_id": string;
    /**
     * Received lines, each with the item, receiving Location, quantity, and disposition. []
     * (Value): {@link InventoryReceiptLine}. One line of an inventory receipt: a quantity of an
     * item received at a Location with its disposition.
     */
    "lines": Array<InventoryReceiptLine>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /**
     * ID of the Return disposition this receipt records. Absent when the receipt isn't linked to a
     * Return. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "return_disposition_id"?: string;
    /**
     * ID of the Return these units came back on. Absent when the receipt isn't linked to a Return.
     * Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: string;
    /**
     * System the change came from, such as a point-of-sale or warehouse system. `null` when the
     * request named no source system. anyOf[1] (Value): {@link InventorySourceSystem}. The system
     * an inventory event came from, such as manual entry, a point of sale, a warehouse system, or
     * Flint, with your source identifier when it applies. anyOf[2] (Value): null.
     */
    "source_system": ((InventorySourceSystem) | (null));
};
export type InventoryReceiptCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "external_actor_id"?: string;
            "idempotency_key"?: string | null;
            "inventory_receipt_id": string;
            "lines": Array<InventoryReceiptLine>;
            "occurred_at": string;
            "return_disposition_id"?: string;
            "return_id"?: string;
            "source_system": ((InventorySourceSystem) | (null));
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_receipt.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "external_actor_id"?: string;
            "idempotency_key"?: string | null;
            "inventory_receipt_id": string;
            "lines": Array<InventoryReceiptLine>;
            "occurred_at": string;
            "return_disposition_id"?: string;
            "return_id"?: string;
            "source_system": ((InventorySourceSystem) | (null));
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_receipt.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_receipt.created";
});
/**
 * The `inventory_receipt.created` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type InventoryReceiptCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.external_actor_id (Optional): string.
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * maxLength: 255. Example: "warehouse-1842". object.idempotency_key (Optional): string or
     * null. The Idempotency-Key of the request that created this resource. `null` when that
     * request sent no key, Flint created the resource, the reader isn't the caller that created it
     * (another app install, a buyer, or the merchant reading an app's or buyer's record), or the
     * caller that created an older record is unknown. Filter its list with `idempotency_key` to
     * find it. Recorded payloads, including replayed responses and webhook events, can return
     * `null`. To find a key that a replay returns as `null`, read the resource.
     * object.inventory_receipt_id (Required): string. Unique identifier for this inventory
     * receipt, prefixed `invrec_`. Example: "invrec_01KEZF7C00JXXCYA06SH8RCM2N". object.lines
     * (Required): Array of {@link InventoryReceiptLine}. Received lines, each with the item,
     * receiving Location, quantity, and disposition. object.lines[] (Value): {@link
     * InventoryReceiptLine}. One line of an inventory receipt: a quantity of an item received at a
     * Location with its disposition. object.occurred_at (Required): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.return_disposition_id (Optional):
     * string. ID of the Return disposition this receipt records. Absent when the receipt isn't
     * linked to a Return. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW". object.return_id
     * (Optional): string. ID of the Return these units came back on. Absent when the receipt isn't
     * linked to a Return. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". object.source_system
     * (Required): {@link InventorySourceSystem} or null. System the change came from, such as a
     * point-of-sale or warehouse system. `null` when the request named no source system.
     * object.source_system.anyOf[1] (Value): {@link InventorySourceSystem}. The system an
     * inventory event came from, such as manual entry, a point of sale, a warehouse system, or
     * Flint, with your source identifier when it applies. object.source_system.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". external_actor_id (Optional): string. Your identifier for the
         * actor who recorded the event. Don't put secrets in this field. maxLength: 255. Example:
         * "warehouse-1842". idempotency_key (Optional): string or null. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_receipt_id (Required): string.
         * Unique identifier for this inventory receipt, prefixed `invrec_`. Example:
         * "invrec_01KEZF7C00JXXCYA06SH8RCM2N". lines (Required): Array of {@link
         * InventoryReceiptLine}. Received lines, each with the item, receiving Location, quantity,
         * and disposition. lines[] (Value): {@link InventoryReceiptLine}. One line of an inventory
         * receipt: a quantity of an item received at a Location with its disposition. occurred_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". return_disposition_id (Optional): string. ID of the Return
         * disposition this receipt records. Absent when the receipt isn't linked to a Return.
         * Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW". return_id (Optional): string. ID of the
         * Return these units came back on. Absent when the receipt isn't linked to a Return.
         * Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". source_system (Required): {@link
         * InventorySourceSystem} or null. System the change came from, such as a point-of-sale or
         * warehouse system. `null` when the request named no source system. source_system.anyOf[1]
         * (Value): {@link InventorySourceSystem}. The system an inventory event came from, such as
         * manual entry, a point of sale, a warehouse system, or Flint, with your source identifier
         * when it applies. source_system.anyOf[2] (Value): null.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Your identifier for the actor who recorded the event. Don't put secrets in this
             * field. maxLength: 255. Example: "warehouse-1842".
             */
            "external_actor_id"?: string;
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
             * Unique identifier for this inventory receipt, prefixed `invrec_`. Example:
             * "invrec_01KEZF7C00JXXCYA06SH8RCM2N".
             */
            "inventory_receipt_id": string;
            /**
             * Received lines, each with the item, receiving Location, quantity, and disposition.
             * [] (Value): {@link InventoryReceiptLine}. One line of an inventory receipt: a
             * quantity of an item received at a Location with its disposition.
             */
            "lines": Array<InventoryReceiptLine>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "occurred_at": string;
            /**
             * ID of the Return disposition this receipt records. Absent when the receipt isn't
             * linked to a Return. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
             */
            "return_disposition_id"?: string;
            /**
             * ID of the Return these units came back on. Absent when the receipt isn't linked to a
             * Return. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
             */
            "return_id"?: string;
            /**
             * System the change came from, such as a point-of-sale or warehouse system. `null`
             * when the request named no source system. anyOf[1] (Value): {@link
             * InventorySourceSystem}. The system an inventory event came from, such as manual
             * entry, a point of sale, a warehouse system, or Flint, with your source identifier
             * when it applies. anyOf[2] (Value): null.
             */
            "source_system": ((InventorySourceSystem) | (null));
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_receipt.created". */
    "event_type"?: "inventory_receipt.created";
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
 * The `inventory_receipt.created` webhook payload for the `merchant` event source. Fields shared
 * by merchant webhook payloads.
 */
export type InventoryReceiptCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.external_actor_id (Optional): string.
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * maxLength: 255. Example: "warehouse-1842". object.idempotency_key (Optional): string or
     * null. The Idempotency-Key of the request that created this resource. `null` when that
     * request sent no key, Flint created the resource, the reader isn't the caller that created it
     * (another app install, a buyer, or the merchant reading an app's or buyer's record), or the
     * caller that created an older record is unknown. Filter its list with `idempotency_key` to
     * find it. Recorded payloads, including replayed responses and webhook events, can return
     * `null`. To find a key that a replay returns as `null`, read the resource.
     * object.inventory_receipt_id (Required): string. Unique identifier for this inventory
     * receipt, prefixed `invrec_`. Example: "invrec_01KEZF7C00JXXCYA06SH8RCM2N". object.lines
     * (Required): Array of {@link InventoryReceiptLine}. Received lines, each with the item,
     * receiving Location, quantity, and disposition. object.lines[] (Value): {@link
     * InventoryReceiptLine}. One line of an inventory receipt: a quantity of an item received at a
     * Location with its disposition. object.occurred_at (Required): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.return_disposition_id (Optional):
     * string. ID of the Return disposition this receipt records. Absent when the receipt isn't
     * linked to a Return. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW". object.return_id
     * (Optional): string. ID of the Return these units came back on. Absent when the receipt isn't
     * linked to a Return. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". object.source_system
     * (Required): {@link InventorySourceSystem} or null. System the change came from, such as a
     * point-of-sale or warehouse system. `null` when the request named no source system.
     * object.source_system.anyOf[1] (Value): {@link InventorySourceSystem}. The system an
     * inventory event came from, such as manual entry, a point of sale, a warehouse system, or
     * Flint, with your source identifier when it applies. object.source_system.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". external_actor_id (Optional): string. Your identifier for the
         * actor who recorded the event. Don't put secrets in this field. maxLength: 255. Example:
         * "warehouse-1842". idempotency_key (Optional): string or null. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_receipt_id (Required): string.
         * Unique identifier for this inventory receipt, prefixed `invrec_`. Example:
         * "invrec_01KEZF7C00JXXCYA06SH8RCM2N". lines (Required): Array of {@link
         * InventoryReceiptLine}. Received lines, each with the item, receiving Location, quantity,
         * and disposition. lines[] (Value): {@link InventoryReceiptLine}. One line of an inventory
         * receipt: a quantity of an item received at a Location with its disposition. occurred_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". return_disposition_id (Optional): string. ID of the Return
         * disposition this receipt records. Absent when the receipt isn't linked to a Return.
         * Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW". return_id (Optional): string. ID of the
         * Return these units came back on. Absent when the receipt isn't linked to a Return.
         * Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". source_system (Required): {@link
         * InventorySourceSystem} or null. System the change came from, such as a point-of-sale or
         * warehouse system. `null` when the request named no source system. source_system.anyOf[1]
         * (Value): {@link InventorySourceSystem}. The system an inventory event came from, such as
         * manual entry, a point of sale, a warehouse system, or Flint, with your source identifier
         * when it applies. source_system.anyOf[2] (Value): null.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Your identifier for the actor who recorded the event. Don't put secrets in this
             * field. maxLength: 255. Example: "warehouse-1842".
             */
            "external_actor_id"?: string;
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
             * Unique identifier for this inventory receipt, prefixed `invrec_`. Example:
             * "invrec_01KEZF7C00JXXCYA06SH8RCM2N".
             */
            "inventory_receipt_id": string;
            /**
             * Received lines, each with the item, receiving Location, quantity, and disposition.
             * [] (Value): {@link InventoryReceiptLine}. One line of an inventory receipt: a
             * quantity of an item received at a Location with its disposition.
             */
            "lines": Array<InventoryReceiptLine>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "occurred_at": string;
            /**
             * ID of the Return disposition this receipt records. Absent when the receipt isn't
             * linked to a Return. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
             */
            "return_disposition_id"?: string;
            /**
             * ID of the Return these units came back on. Absent when the receipt isn't linked to a
             * Return. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
             */
            "return_id"?: string;
            /**
             * System the change came from, such as a point-of-sale or warehouse system. `null`
             * when the request named no source system. anyOf[1] (Value): {@link
             * InventorySourceSystem}. The system an inventory event came from, such as manual
             * entry, a point of sale, a warehouse system, or Flint, with your source identifier
             * when it applies. anyOf[2] (Value): null.
             */
            "source_system": ((InventorySourceSystem) | (null));
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_receipt.created". */
    "event_type"?: "inventory_receipt.created";
});
/**
 * One line of an inventory receipt: a quantity of an item received at a Location with its
 * disposition.
 */
export type InventoryReceiptLine = {
    /**
     * sellable adds on-hand stock available for sale. quality_control, damaged, and quarantined
     * add on-hand stock to the matching condition bucket. lost records returned units that were
     * lost and changes no stock quantity. Value enum: "sellable", "quality_control", "damaged",
     * "quarantined", "lost".
     */
    "disposition": "sellable" | "quality_control" | "damaged" | "quarantined" | "lost" | (string & {});
    /** ID of the inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". */
    "inventory_item_id": string;
    /**
     * Movement this line wrote. Absent when the line wrote none. Example:
     * "invm_01KEZF7C00DYPFT9PS0NZY805Z".
     */
    "inventory_movement_id"?: string;
    /**
     * Unique identifier for this inventory receipt line, prefixed `invrecln_`. Example:
     * "invrecln_01KEZF7C00CN4N90YY8T10462F".
     */
    "inventory_receipt_line_id": string;
    /**
     * ID of the reservation whose consumed stock these units came from. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "inventory_reservation_id"?: string;
    /**
     * ID of the consumed reservation line these units came from. Example:
     * "invrln_01KEZF7C002JCDA729XDSNWGY5".
     */
    "inventory_reservation_line_id"?: string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity": number;
    /** ID of the Location that receives the units. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "receiving_location_id": string;
    /**
     * ID of the Return disposition this receipt records. Absent when the receipt isn't linked to a
     * Return. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "return_disposition_id"?: string;
    /**
     * Return that owns return_line_item_id. `null` when return_line_item_id is null. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id": string | null;
    /**
     * ID of the Return line item these units belong to. Absent when the line isn't linked to a
     * Return. Example: "retli_01KEZF7C00R813VR7ECXS062QG".
     */
    "return_line_item_id"?: string;
};
/**
 * One line of an inventory receipt you supply: a quantity of an item received at a Location with
 * its disposition.
 */
export type InventoryReceiptLineRequest = {
    /**
     * sellable adds on-hand stock available for sale. quality_control, damaged, and quarantined
     * add on-hand stock to the matching condition bucket. lost records returned units that were
     * lost and changes no stock quantity. Value enum: "sellable", "quality_control", "damaged",
     * "quarantined", "lost".
     */
    "disposition": "sellable" | "quality_control" | "damaged" | "quarantined" | "lost" | (string & {});
    /**
     * ID of the inventory item the stock is for. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id": string;
    /**
     * The reservation whose consumed stock is being returned. minLength: 1. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "inventory_reservation_id": string;
    /**
     * The consumed reservation line. Received quantity cannot exceed consumed quantity less prior
     * receipts. minLength: 1. Example: "invrln_01KEZF7C002JCDA729XDSNWGY5".
     */
    "inventory_reservation_line_id": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity": number;
    /**
     * ID of the Location that receives the units. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "receiving_location_id": string;
};
/**
 * One line of an inventory receipt you supply: a quantity of an item received at a Location with
 * its disposition.
 */
export type InventoryReceiptLineRequestInput = {
    /**
     * sellable adds on-hand stock available for sale. quality_control, damaged, and quarantined
     * add on-hand stock to the matching condition bucket. lost records returned units that were
     * lost and changes no stock quantity. Value enum: "sellable", "quality_control", "damaged",
     * "quarantined", "lost".
     */
    "disposition": "sellable" | "quality_control" | "damaged" | "quarantined" | "lost";
    /**
     * ID of the inventory item the stock is for. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id": string;
    /**
     * The reservation whose consumed stock is being returned. minLength: 1. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "inventory_reservation_id": string;
    /**
     * The consumed reservation line. Received quantity cannot exceed consumed quantity less prior
     * receipts. minLength: 1. Example: "invrln_01KEZF7C002JCDA729XDSNWGY5".
     */
    "inventory_reservation_line_id": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity": number;
    /**
     * ID of the Location that receives the units. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "receiving_location_id": string;
};
/** A page of `InventoryReceipt` objects. */
export type InventoryReceiptListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * InventoryReceipt}. Returned units received into Inventory, from a Return disposition or
     * against the reservation line that consumed them. For supplier deliveries, use POST
     * /v1/inventory-adjustments with reason: received.
     */
    "data": Array<InventoryReceipt>;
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
/** A response containing `InventoryReceipt` data. */
export type InventoryReceiptResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Returned units received
     * into Inventory, from a Return disposition or against the reservation line that consumed
     * them. For supplier deliveries, use POST /v1/inventory-adjustments with reason: received.
     */
    "data": InventoryReceipt;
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
 * Inventory receipt and the levels it changed. inventory_receipt is the primary resource and
 * expected_version target.
 */
export type InventoryReceiptResult = {
    /**
     * Post-commit state of every level this command touched, one entry per level. A replay returns
     * the levels the original command produced. Empty when no levels changed. [] (Value): {@link
     * InventoryLevel}. The quantity state of one inventory item at one Location.
     */
    "inventory_levels": Array<InventoryLevel>;
    /**
     * The recorded receipt. Returned units received into Inventory, from a Return disposition or
     * against the reservation line that consumed them. For supplier deliveries, use POST
     * /v1/inventory-adjustments with reason: received.
     */
    "inventory_receipt": InventoryReceipt;
};
/** A response containing `InventoryReceiptResult` data. */
export type InventoryReceiptResultResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Inventory receipt and
     * the levels it changed. inventory_receipt is the primary resource and expected_version
     * target.
     */
    "data": InventoryReceiptResult;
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
export type InventoryReceiptsCreateParams = (InputValue<CreateInventoryReceiptRequestInput>)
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
export type InventoryReceiptsGetParams = DisputesAcceptParams;
export type InventoryReceiptsListParams = {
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
     * Filter by receiving Location. pattern: ^loc_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "receiving_location_id"?: InputValue<string>;
    /**
     * Filter by source reservation. pattern: ^invr_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "inventory_reservation_id"?: InputValue<string>;
    /**
     * Filter by the customer Return that produced the receipt. pattern:
     * ^ret_[0-9A-HJKMNP-TV-Z]{26}$. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: InputValue<string>;
    /**
     * Filter by the Return disposition that produced the receipt. pattern:
     * ^retdsp_[0-9A-HJKMNP-TV-Z]{26}$. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "return_disposition_id"?: InputValue<string>;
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
    /**
     * Filter by source-system type. Values are trimmed and deduplicated in first-seen order; empty
     * or unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "manual", "pos", "wms", "erp", "flint", "other". Value enum: "manual",
     * "pos", "wms", "erp", "flint", "other". anyOf[1] (Value): Array of string. minItems: 1. []
     * enum: "manual", "pos", "wms", "erp", "flint", "other". anyOf[1][] (Value): string. Value
     * enum: "manual", "pos", "wms", "erp", "flint", "other". anyOf[2] (Value): string. Value enum:
     * "manual", "pos", "wms", "erp", "flint", "other".
     */
    "source_system_type"?: InputValue<("manual" | "pos" | "wms" | "erp" | "flint" | "other")
        | readonly ("manual" | "pos" | "wms" | "erp" | "flint" | "other")[]>;
    /** Filter by external source ID. Example: "warehouse-1842". */
    "external_source_id"?: InputValue<string>;
    /** Filter by external actor ID. Example: "warehouse-1842". */
    "external_actor_id"?: InputValue<string>;
    /** Inclusive lower bound on occurred_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "occurred_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on occurred_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "occurred_before"?: InputValue<string | globalThis.Date>;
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
/**
 * A claim on stock. Quantity moves from held to committed to consumed, and can be released or
 * reallocated.
 */
export type InventoryReservation = {
    /**
     * How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null.
     */
    "closed_reason"?: "consumed"
        | "released"
        | "expired"
        | "reallocated"
        | "adopted"
        | "mixed"
        | null
        | (string & {})
        | null;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Deadline for held or unconfirmed backordered quantity. While an order payment waits for a
     * buyer action, this is the earlier of the stock hold deadline and the payment attempt
     * deadline. Flint can keep stock held while the payment outcome is uncertain. `null` when no
     * line holds quantity or has unconfirmed backordered quantity. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string | null;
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
     * Present when the claim needs a merchant action before commerce can continue. Says that an
     * inventory reservation needs action, with the `reason` and the reservation lines affected.
     */
    "inventory_action_required"?: InventoryActionRequired;
    /**
     * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "inventory_reservation_id": string;
    /**
     * How Flint chooses the Locations that serve the reservation: one fixed Location, an
     * allocation policy, or a specific policy revision. Where an order, payment link, or
     * reservation routes inventory from: a fixed Location, an inventory allocation policy, or one
     * policy revision.
     */
    "inventory_routing_source": InventoryRoutingSource;
    /**
     * Allocations of the reserved stock, one for each item and Location. [] (Value): {@link
     * InventoryReservationLine}. One item's location allocation within a reservation.
     */
    "lines": Array<InventoryReservationLine>;
    /**
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order.
     */
    "owner": InventoryReservationOwner;
    /**
     * Set on a reservation whose claim Flint moved when it rerouted an order: the replacement
     * reservation that now holds the quantity named in this reservation's reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "replacement_inventory_reservation_id"?: string;
    /**
     * Set on a replacement reservation: the reservation whose claim Flint moved here when it
     * rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "source_inventory_reservation_id"?: string;
    /**
     * active while any held, committed, or backordered quantity remains; closed once none does.
     * Value enum: "active", "closed".
     */
    "status": "active" | "closed" | (string & {});
    /**
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". [] (Value): string. Value enum: "commit",
     * "consume", "release".
     */
    "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1.
     */
    "version": number;
};
export type InventoryReservationActionRequiredEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_reservation.action_required";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_reservation.action_required";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_reservation.action_required";
});
/**
 * The `inventory_reservation.action_required` webhook payload for the `installed_merchants` event
 * source. Fields shared by partner webhook payloads.
 */
export type InventoryReservationActionRequiredInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_reservation.action_required". */
    "event_type"?: "inventory_reservation.action_required";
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
 * The `inventory_reservation.action_required` webhook payload for the `merchant` event source.
 * Fields shared by merchant webhook payloads.
 */
export type InventoryReservationActionRequiredMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_reservation.action_required". */
    "event_type"?: "inventory_reservation.action_required";
});
export type InventoryReservationAtRiskEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_reservation.at_risk";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_reservation.at_risk";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_reservation.at_risk";
});
/**
 * The `inventory_reservation.at_risk` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type InventoryReservationAtRiskInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_reservation.at_risk". */
    "event_type"?: "inventory_reservation.at_risk";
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
 * The `inventory_reservation.at_risk` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type InventoryReservationAtRiskMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_reservation.at_risk". */
    "event_type"?: "inventory_reservation.at_risk";
});
export type InventoryReservationClosedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_reservation.closed";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_reservation.closed";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_reservation.closed";
});
/**
 * The `inventory_reservation.closed` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type InventoryReservationClosedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_reservation.closed". */
    "event_type"?: "inventory_reservation.closed";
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
 * The `inventory_reservation.closed` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type InventoryReservationClosedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_reservation.closed". */
    "event_type"?: "inventory_reservation.closed";
});
export type InventoryReservationCommittedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_reservation.committed";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_reservation.committed";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_reservation.committed";
});
/**
 * The `inventory_reservation.committed` webhook payload for the `installed_merchants` event
 * source. Fields shared by partner webhook payloads.
 */
export type InventoryReservationCommittedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_reservation.committed". */
    "event_type"?: "inventory_reservation.committed";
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
 * The `inventory_reservation.committed` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type InventoryReservationCommittedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_reservation.committed". */
    "event_type"?: "inventory_reservation.committed";
});
export type InventoryReservationConsumedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_reservation.consumed";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_reservation.consumed";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_reservation.consumed";
});
/**
 * The `inventory_reservation.consumed` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type InventoryReservationConsumedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_reservation.consumed". */
    "event_type"?: "inventory_reservation.consumed";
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
 * The `inventory_reservation.consumed` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type InventoryReservationConsumedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_reservation.consumed". */
    "event_type"?: "inventory_reservation.consumed";
});
export type InventoryReservationCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_reservation.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_reservation.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_reservation.created";
});
/**
 * The `inventory_reservation.created` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type InventoryReservationCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_reservation.created". */
    "event_type"?: "inventory_reservation.created";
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
 * The `inventory_reservation.created` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type InventoryReservationCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_reservation.created". */
    "event_type"?: "inventory_reservation.created";
});
export type InventoryReservationHoldExpiredEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "inventory_reservation.hold_expired";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            "created_at": string;
            "expires_at": string | null;
            "idempotency_key"?: string | null;
            "inventory_action_required"?: InventoryActionRequired;
            "inventory_reservation_id": string;
            "inventory_routing_source": InventoryRoutingSource;
            "lines": Array<InventoryReservationLine>;
            "owner": InventoryReservationOwner;
            "replacement_inventory_reservation_id"?: string;
            "source_inventory_reservation_id"?: string;
            "status": "active" | "closed" | (string & {});
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            "replacement_inventory_reservation_id"?: ((string) | (null));
            "source_inventory_reservation_id"?: ((string) | (null));
            "status"?: (("active" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "inventory_reservation.hold_expired";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "inventory_reservation.hold_expired";
});
/**
 * The `inventory_reservation.hold_expired` webhook payload for the `installed_merchants` event
 * source. Fields shared by partner webhook payloads.
 */
export type InventoryReservationHoldExpiredInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "inventory_reservation.hold_expired". */
    "event_type"?: "inventory_reservation.hold_expired";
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
 * The `inventory_reservation.hold_expired` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type InventoryReservationHoldExpiredMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_reason (Optional): string or null. How the reservation
     * ended. adopted when its remaining held stock moved to a delivery selection. mixed when more
     * than one terminal outcome applied. `null` when the reservation isn't closed. Value enum:
     * "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.expires_at (Required): string or null. Deadline for held or
     * unconfirmed backordered quantity. While an order payment waits for a buyer action, this is
     * the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
     * stock held while the payment outcome is uncertain. `null` when no line holds quantity or has
     * unconfirmed backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.idempotency_key (Optional): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.inventory_action_required (Optional): {@link
     * InventoryActionRequired}. Present when the claim needs a merchant action before commerce can
     * continue. Says that an inventory reservation needs action, with the `reason` and the
     * reservation lines affected. object.inventory_reservation_id (Required): string. Unique
     * identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.inventory_routing_source (Required): {@link
     * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
     * fixed Location, an allocation policy, or a specific policy revision. Where an order, payment
     * link, or reservation routes inventory from: a fixed Location, an inventory allocation
     * policy, or one policy revision. object.lines (Required): Array of {@link
     * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
     * Location. object.lines[] (Value): {@link InventoryReservationLine}. One item's location
     * allocation within a reservation. object.owner (Required): {@link InventoryReservationOwner}.
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order. object.replacement_inventory_reservation_id (Optional): string. Set on a reservation
     * whose claim Flint moved when it rerouted an order: the replacement reservation that now
     * holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". object.source_inventory_reservation_id (Optional):
     * string. Set on a replacement reservation: the reservation whose claim Flint moved here when
     * it rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". object.status (Required):
     * string. active while any held, committed, or backordered quantity remains; closed once none
     * does. Value enum: "active", "closed". object.supported_actions (Required): Array of string.
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". object.supported_actions[] (Value): string.
     * Value enum: "commit", "consume", "release". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. The reservation version. Send it as expected_version to reject a write if the
     * reservation changed. Format: uint64. minimum: 1. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.closed_reason (Optional): string or
     * null. How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the
     * reservation ended. adopted when its remaining held stock moved to a delivery selection.
     * mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
     * Value enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While an
     * order payment waits for a buyer action, this is the earlier of the stock hold deadline and
     * the payment attempt deadline. Flint can keep stock held while the payment outcome is
     * uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
     * previous_attributes.expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
     * backordered quantity. While an order payment waits for a buyer action, this is the earlier
     * of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while
     * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
     * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.idempotency_key
     * (Optional): string or null. The Idempotency-Key of the request that created this resource.
     * `null` when that request sent no key, Flint created the resource, the reader isn't the
     * caller that created it (another app install, a buyer, or the merchant reading an app's or
     * buyer's record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[2] (Value):
     * null. previous_attributes.inventory_action_required (Optional): {@link
     * InventoryActionRequiredPreviousAttributes} or null. Present when the claim needs a merchant
     * action before commerce can continue. previous_attributes.inventory_action_required.anyOf[1]
     * (Value): {@link InventoryActionRequiredPreviousAttributes}.
     * previous_attributes.inventory_action_required.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. Unique identifier
     * for this inventory reservation, prefixed `invr_`.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. Unique identifier for
     * this inventory reservation, prefixed `invr_`. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. How Flint chooses the Locations that
     * serve the reservation: one fixed Location, an allocation policy, or a specific policy
     * revision. previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.lines (Optional): Array of {@link
     * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock, one
     * for each item and Location. previous_attributes.lines.anyOf[1] (Value): Array of {@link
     * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for each
     * item and Location. previous_attributes.lines.anyOf[1][] (Value): {@link
     * InventoryReservationLinePreviousAttributes}. previous_attributes.lines.anyOf[2] (Value):
     * null. previous_attributes.owner (Optional): {@link
     * InventoryReservationOwnerPreviousAttributes} or null. Who holds the reservation: a `key` you
     * choose, or an order Flint holds the stock for. previous_attributes.owner.anyOf[1] (Value):
     * {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory reservation:
     * either a merchant claim identified by your `key`, or an order.
     * previous_attributes.owner.anyOf[2] (Value): null.
     * previous_attributes.replacement_inventory_reservation_id (Optional): string or null. Set on
     * a reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity.
     * previous_attributes.replacement_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * reservation whose claim Flint moved when it rerouted an order: the replacement reservation
     * that now holds the quantity named in this reservation's reallocated_quantity. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.replacement_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.source_inventory_reservation_id (Optional): string or null. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * previous_attributes.source_inventory_reservation_id.anyOf[1] (Value): string. Set on a
     * replacement reservation: the reservation whose claim Flint moved here when it rerouted an
     * order. This reservation holds the quantity that reservation reports as reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.source_inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[1] (Value): string. active while any held, committed, or
     * backordered quantity remains; closed once none does. Value enum: "active", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions that can change this reservation now. Empty for
     * a closed reservation and for one Flint holds for an order. Resending targets already applied
     * succeeds in any status. Computed when Flint produced this response or event, so replays and
     * webhooks keep their original value. [] enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions that can
     * change this reservation now. Empty for a closed reservation and for one Flint holds for an
     * order. Resending targets already applied succeeds in any status. Computed when Flint
     * produced this response or event, so replays and webhooks keep their original value. [] enum:
     * "commit", "consume", "release". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "commit", "consume", "release".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. The reservation version. Send it as expected_version to reject
     * a write if the reservation changed. previous_attributes.version.anyOf[1] (Value): integer.
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * closed_reason (Optional): string or null. How the reservation ended. adopted when its
         * remaining held stock moved to a delivery selection. mixed when more than one terminal
         * outcome applied. `null` when the reservation isn't closed. Value enum: "consumed",
         * "released", "expired", "reallocated", "adopted", "mixed", null. created_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at (Required): string or null. Deadline for held or unconfirmed backordered
         * quantity. While an order payment waits for a buyer action, this is the earlier of the
         * stock hold deadline and the payment attempt deadline. Flint can keep stock held while
         * the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
         * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. inventory_action_required (Optional):
         * {@link InventoryActionRequired}. Present when the claim needs a merchant action before
         * commerce can continue. Says that an inventory reservation needs action, with the
         * `reason` and the reservation lines affected. inventory_reservation_id (Required):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_routing_source (Required): {@link
         * InventoryRoutingSource}. How Flint chooses the Locations that serve the reservation: one
         * fixed Location, an allocation policy, or a specific policy revision. Where an order,
         * payment link, or reservation routes inventory from: a fixed Location, an inventory
         * allocation policy, or one policy revision. lines (Required): Array of {@link
         * InventoryReservationLine}. Allocations of the reserved stock, one for each item and
         * Location. lines[] (Value): {@link InventoryReservationLine}. One item's location
         * allocation within a reservation. owner (Required): {@link InventoryReservationOwner}.
         * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
         * Who holds an inventory reservation: either a merchant claim identified by your `key`, or
         * an order. replacement_inventory_reservation_id (Optional): string. Set on a reservation
         * whose claim Flint moved when it rerouted an order: the replacement reservation that now
         * holds the quantity named in this reservation's reallocated_quantity. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id (Optional): string.
         * Set on a replacement reservation: the reservation whose claim Flint moved here when it
         * rerouted an order. This reservation holds the quantity that reservation reports as
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". status (Required):
         * string. active while any held, committed, or backordered quantity remains; closed once
         * none does. Value enum: "active", "closed". supported_actions (Required): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release". supported_actions[]
         * (Value): string. Value enum: "commit", "consume", "release". updated_at (Required):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". version
         * (Required): integer. The reservation version. Send it as expected_version to reject a
         * write if the reservation changed. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null.
             */
            "closed_reason"?: "consumed"
                | "released"
                | "expired"
                | "reallocated"
                | "adopted"
                | "mixed"
                | null
                | (string & {})
                | null;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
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
             * Present when the claim needs a merchant action before commerce can continue. Says
             * that an inventory reservation needs action, with the `reason` and the reservation
             * lines affected.
             */
            "inventory_action_required"?: InventoryActionRequired;
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "inventory_reservation_id": string;
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. Where an order, payment link, or
             * reservation routes inventory from: a fixed Location, an inventory allocation policy,
             * or one policy revision.
             */
            "inventory_routing_source": InventoryRoutingSource;
            /**
             * Allocations of the reserved stock, one for each item and Location. [] (Value):
             * {@link InventoryReservationLine}. One item's location allocation within a
             * reservation.
             */
            "lines": Array<InventoryReservationLine>;
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. Who holds an inventory reservation: either a merchant claim identified by your
             * `key`, or an order.
             */
            "owner": InventoryReservationOwner;
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "replacement_inventory_reservation_id"?: string;
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
             */
            "source_inventory_reservation_id"?: string;
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed".
             */
            "status": "active" | "closed" | (string & {});
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". [] (Value):
             * string. Value enum: "commit", "consume", "release".
             */
            "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_reason (Optional): string or null. How
         * the reservation ended. adopted when its remaining held stock moved to a delivery
         * selection. mixed when more than one terminal outcome applied. `null` when the
         * reservation isn't closed. Value enum: "consumed", "released", "expired", "reallocated",
         * "adopted", "mixed", null. closed_reason.anyOf[1] (Value): string. How the reservation
         * ended. adopted when its remaining held stock moved to a delivery selection. mixed when
         * more than one terminal outcome applied. `null` when the reservation isn't closed. Value
         * enum: "consumed", "released", "expired", "reallocated", "adopted", "mixed", null.
         * closed_reason.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Deadline for held or unconfirmed backordered quantity. While
         * an order payment waits for a buyer action, this is the earlier of the stock hold
         * deadline and the payment attempt deadline. Flint can keep stock held while the payment
         * outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered
         * quantity. expires_at.anyOf[1] (Value): string. Deadline for held or unconfirmed
         * backordered quantity. While an order payment waits for a buyer action, this is the
         * earlier of the stock hold deadline and the payment attempt deadline. Flint can keep
         * stock held while the payment outcome is uncertain. `null` when no line holds quantity or
         * has unconfirmed backordered quantity. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null. idempotency_key (Optional):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
         * request that created this resource. `null` when that request sent no key, Flint created
         * the resource, the reader isn't the caller that created it (another app install, a buyer,
         * or the merchant reading an app's or buyer's record), or the caller that created an older
         * record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * inventory_action_required (Optional): {@link InventoryActionRequiredPreviousAttributes}
         * or null. Present when the claim needs a merchant action before commerce can continue.
         * inventory_action_required.anyOf[1] (Value): {@link
         * InventoryActionRequiredPreviousAttributes}. inventory_action_required.anyOf[2] (Value):
         * null. inventory_reservation_id (Optional): string or null. Unique identifier for this
         * inventory reservation, prefixed `invr_`. inventory_reservation_id.anyOf[1] (Value):
         * string. Unique identifier for this inventory reservation, prefixed `invr_`. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_id.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. How Flint chooses the Locations that serve the reservation: one fixed Location, an
         * allocation policy, or a specific policy revision. inventory_routing_source.anyOf[1]
         * (Value): {@link InventoryRoutingSourcePreviousAttributes}.
         * inventory_routing_source.anyOf[2] (Value): null. lines (Optional): Array of {@link
         * InventoryReservationLinePreviousAttributes} or null. Allocations of the reserved stock,
         * one for each item and Location. lines.anyOf[1] (Value): Array of {@link
         * InventoryReservationLinePreviousAttributes}. Allocations of the reserved stock, one for
         * each item and Location. lines.anyOf[1][] (Value): {@link
         * InventoryReservationLinePreviousAttributes}. lines.anyOf[2] (Value): null. owner
         * (Optional): {@link InventoryReservationOwnerPreviousAttributes} or null. Who holds the
         * reservation: a `key` you choose, or an order Flint holds the stock for. owner.anyOf[1]
         * (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who holds an inventory
         * reservation: either a merchant claim identified by your `key`, or an order.
         * owner.anyOf[2] (Value): null. replacement_inventory_reservation_id (Optional): string or
         * null. Set on a reservation whose claim Flint moved when it rerouted an order: the
         * replacement reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. replacement_inventory_reservation_id.anyOf[1] (Value): string. Set
         * on a reservation whose claim Flint moved when it rerouted an order: the replacement
         * reservation that now holds the quantity named in this reservation's
         * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * replacement_inventory_reservation_id.anyOf[2] (Value): null.
         * source_inventory_reservation_id (Optional): string or null. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * source_inventory_reservation_id.anyOf[1] (Value): string. Set on a replacement
         * reservation: the reservation whose claim Flint moved here when it rerouted an order.
         * This reservation holds the quantity that reservation reports as reallocated_quantity.
         * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". source_inventory_reservation_id.anyOf[2]
         * (Value): null. status (Optional): string or null. active while any held, committed, or
         * backordered quantity remains; closed once none does. Value enum: "active", "closed".
         * status.anyOf[1] (Value): string. active while any held, committed, or backordered
         * quantity remains; closed once none does. Value enum: "active", "closed". status.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Actions that can
         * change this reservation now. Empty for a closed reservation and for one Flint holds for
         * an order. Resending targets already applied succeeds in any status. Computed when Flint
         * produced this response or event, so replays and webhooks keep their original value. []
         * enum: "commit", "consume", "release". supported_actions.anyOf[1] (Value): Array of
         * string. Actions that can change this reservation now. Empty for a closed reservation and
         * for one Flint holds for an order. Resending targets already applied succeeds in any
         * status. Computed when Flint produced this response or event, so replays and webhooks
         * keep their original value. [] enum: "commit", "consume", "release".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "commit", "consume",
         * "release". supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. The reservation version. Send it as expected_version to
         * reject a write if the reservation changed. version.anyOf[1] (Value): integer. The
         * reservation version. Send it as expected_version to reject a write if the reservation
         * changed. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * How the reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[1] (Value): string. How the
             * reservation ended. adopted when its remaining held stock moved to a delivery
             * selection. mixed when more than one terminal outcome applied. `null` when the
             * reservation isn't closed. Value enum: "consumed", "released", "expired",
             * "reallocated", "adopted", "mixed", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("consumed" | "released" | "expired" | "reallocated" | "adopted" | "mixed" | null | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Deadline for held or unconfirmed backordered quantity. While an order payment waits
             * for a buyer action, this is the earlier of the stock hold deadline and the payment
             * attempt deadline. Flint can keep stock held while the payment outcome is uncertain.
             * `null` when no line holds quantity or has unconfirmed backordered quantity. anyOf[1]
             * (Value): string. Deadline for held or unconfirmed backordered quantity. While an
             * order payment waits for a buyer action, this is the earlier of the stock hold
             * deadline and the payment attempt deadline. Flint can keep stock held while the
             * payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed
             * backordered quantity. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expires_at"?: ((string) | (null));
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
             * Present when the claim needs a merchant action before commerce can continue.
             * anyOf[1] (Value): {@link InventoryActionRequiredPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_action_required"?: ((InventoryActionRequiredPreviousAttributes) | (null));
            /**
             * Unique identifier for this inventory reservation, prefixed `invr_`. anyOf[1]
             * (Value): string. Unique identifier for this inventory reservation, prefixed `invr_`.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * How Flint chooses the Locations that serve the reservation: one fixed Location, an
             * allocation policy, or a specific policy revision. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * Allocations of the reserved stock, one for each item and Location. anyOf[1] (Value):
             * Array of {@link InventoryReservationLinePreviousAttributes}. Allocations of the
             * reserved stock, one for each item and Location. anyOf[1][] (Value): {@link
             * InventoryReservationLinePreviousAttributes}. anyOf[2] (Value): null.
             */
            "lines"?: ((Array<InventoryReservationLinePreviousAttributes>) | (null));
            /**
             * Who holds the reservation: a `key` you choose, or an order Flint holds the stock
             * for. anyOf[1] (Value): {@link InventoryReservationOwnerPreviousAttributes}. Who
             * holds an inventory reservation: either a merchant claim identified by your `key`, or
             * an order. anyOf[2] (Value): null.
             */
            "owner"?: ((InventoryReservationOwnerPreviousAttributes) | (null) | (unknown));
            /**
             * Set on a reservation whose claim Flint moved when it rerouted an order: the
             * replacement reservation that now holds the quantity named in this reservation's
             * reallocated_quantity. anyOf[1] (Value): string. Set on a reservation whose claim
             * Flint moved when it rerouted an order: the replacement reservation that now holds
             * the quantity named in this reservation's reallocated_quantity. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "replacement_inventory_reservation_id"?: ((string) | (null));
            /**
             * Set on a replacement reservation: the reservation whose claim Flint moved here when
             * it rerouted an order. This reservation holds the quantity that reservation reports
             * as reallocated_quantity. anyOf[1] (Value): string. Set on a replacement reservation:
             * the reservation whose claim Flint moved here when it rerouted an order. This
             * reservation holds the quantity that reservation reports as reallocated_quantity.
             * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "source_inventory_reservation_id"?: ((string) | (null));
            /**
             * active while any held, committed, or backordered quantity remains; closed once none
             * does. Value enum: "active", "closed". anyOf[1] (Value): string. active while any
             * held, committed, or backordered quantity remains; closed once none does. Value enum:
             * "active", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "closed" | (string & {})) | (null));
            /**
             * Actions that can change this reservation now. Empty for a closed reservation and for
             * one Flint holds for an order. Resending targets already applied succeeds in any
             * status. Computed when Flint produced this response or event, so replays and webhooks
             * keep their original value. [] enum: "commit", "consume", "release". anyOf[1]
             * (Value): Array of string. Actions that can change this reservation now. Empty for a
             * closed reservation and for one Flint holds for an order. Resending targets already
             * applied succeeds in any status. Computed when Flint produced this response or event,
             * so replays and webhooks keep their original value. [] enum: "commit", "consume",
             * "release". anyOf[1][] (Value): string. Value enum: "commit", "consume", "release".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"commit" | "consume" | "release" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The reservation version. Send it as expected_version to reject a write if the
             * reservation changed. anyOf[1] (Value): integer. The reservation version. Send it as
             * expected_version to reject a write if the reservation changed. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "inventory_reservation.hold_expired". */
    "event_type"?: "inventory_reservation.hold_expired";
});
/** One item's location allocation within a reservation. */
export type InventoryReservationLine = {
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "allocated_quantity": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "at_risk_committed_quantity": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "at_risk_held_quantity": number;
    /**
     * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "backordered_quantity": number;
    /**
     * ID of the bundle component this line covers. Absent when the line isn't for a bundle
     * component. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id"?: string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "committed_quantity": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "consumed_quantity": number;
    /**
     * Key of the demand this line serves. Matches the `demand_key` you sent, or the inventory item
     * ID when you sent none.
     */
    "demand_key": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "held_quantity": number;
    /** ID of the inventory item to reserve. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". */
    "inventory_item_id": string;
    /**
     * Unique identifier for this inventory reservation line, prefixed `invrln_`. Example:
     * "invrln_01KEZF7C002JCDA729XDSNWGY5".
     */
    "inventory_reservation_line_id": string;
    /**
     * ID of the Location the stock is allocated from. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * Order that owns this record or its referenced line item and charge. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the order line item this line covers. Absent unless an order holds the reservation.
     * Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id"?: string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "reallocated_quantity": number;
    /**
     * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "released_from_backordered_quantity": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "released_from_committed_quantity": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "released_from_held_quantity": number;
};
export type InventoryReservationLinePreviousAttributes = {
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "allocated_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "at_risk_committed_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "at_risk_held_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     * anyOf[2] (Value): null.
     */
    "backordered_quantity"?: ((number) | (null));
    /**
     * ID of the bundle component this line covers. Absent when the line isn't for a bundle
     * component. anyOf[1] (Value): string. ID of the bundle component this line covers. Absent
     * when the line isn't for a bundle component. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * anyOf[2] (Value): null.
     */
    "bundle_component_id"?: ((string) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "committed_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "consumed_quantity"?: ((number) | (null));
    /**
     * Key of the demand this line serves. Matches the `demand_key` you sent, or the inventory item
     * ID when you sent none. anyOf[1] (Value): string. Key of the demand this line serves. Matches
     * the `demand_key` you sent, or the inventory item ID when you sent none. anyOf[2] (Value):
     * null.
     */
    "demand_key"?: ((string) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "held_quantity"?: ((number) | (null));
    /**
     * ID of the inventory item to reserve. anyOf[1] (Value): string. ID of the inventory item to
     * reserve. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". anyOf[2] (Value): null.
     */
    "inventory_item_id"?: ((string) | (null));
    /**
     * Unique identifier for this inventory reservation line, prefixed `invrln_`. anyOf[1] (Value):
     * string. Unique identifier for this inventory reservation line, prefixed `invrln_`. Example:
     * "invrln_01KEZF7C002JCDA729XDSNWGY5". anyOf[2] (Value): null.
     */
    "inventory_reservation_line_id"?: ((string) | (null));
    /**
     * ID of the Location the stock is allocated from. anyOf[1] (Value): string. ID of the Location
     * the stock is allocated from. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2] (Value):
     * null.
     */
    "location_id"?: ((string) | (null));
    /**
     * Order that owns this record or its referenced line item and charge. anyOf[1] (Value):
     * string. Order that owns this record or its referenced line item and charge. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the order line item this line covers. Absent unless an order holds the reservation.
     * anyOf[1] (Value): string. ID of the order line item this line covers. Absent unless an order
     * holds the reservation. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
     */
    "order_line_item_id"?: ((string) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "reallocated_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     * anyOf[2] (Value): null.
     */
    "released_from_backordered_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "released_from_committed_quantity"?: ((number) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "released_from_held_quantity"?: ((number) | (null));
};
/** A page of `InventoryReservation` objects. */
export type InventoryReservationListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * InventoryReservation}. A claim on stock. Quantity moves from held to committed to consumed,
     * and can be released or reallocated.
     */
    "data": Array<InventoryReservation>;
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
 * Who holds an inventory reservation: either a merchant claim identified by your `key`, or an
 * order.
 */
export type InventoryReservationOwner = ((InventoryReservationOwnerMerchant) | (InventoryReservationOwnerOrder) | (Record<string, unknown>));
/** The `merchant` variant of `InventoryReservationOwner`. */
export type InventoryReservationOwnerMerchant = {
    /** Your identifier for the claim that holds the stock. */
    "key": string;
    /** Who holds the reservation. Value enum: "merchant". */
    "type": "merchant" | (string & {});
};
