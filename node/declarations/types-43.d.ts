import type { Address } from './types-0.js';
import type { MetadataMap, MerchantWebhookEnvelope } from './types-48.js';
import type { ResponseMeta } from './types-68.js';
import type { InputValue } from '../runtime.js';
import type { CreateLocationRequestInput, CreateLoyaltyAccountRequestInput } from './types-12.js';
import type { InventoryAllocationPoliciesDeleteParams } from './types-33.js';
import type { DisputesAcceptParams } from './types-27.js';
import type { UpdateLocationRequestInput, UpdateLoyaltyAccountRequestInput } from './types-82.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type {
    LoyaltySpendEarningRule,
    LoyaltySpendEarningRuleCreateRequest,
    LoyaltySpendEarningRuleCreateRequestInput
} from './types-44.js';
import type {
    LoyaltySpendEarningRulePreviousAttributes,
    LoyaltySpendEarningRuleUpdateRequest,
    LoyaltySpendEarningRuleUpdateRequestInput
} from './types-45.js';
import type {
    PromotionSchedule,
    PromotionSchedulePreviousAttributes,
    PromotionRuleGroup,
    PromotionRuleGroupRequest,
    PromotionRuleGroupRequestInput,
    PromotionRuleGroupPreviousAttributes
} from './types-64.js';
/**
 * A physical or logical place a merchant operates from. Every Location can hold stock.
 * inventory_allocation_enabled controls whether it accepts inventory allocation.
 */
export type Location = {
    /**
     * Published postal address. `null` when the Location has no address on record. anyOf[1]
     * (Value): {@link Address}. A postal address. Every address has country. Addresses Flint
     * checked as complete (customer and saved addresses, merchant, location, invoice, order
     * delivery destination, tax identity, fulfillment recipient and pickup addresses) always have
     * line1 and city, and US ones always have state and postal_code. Delivery quote destinations,
     * buyer locations and postal-code tax locations hold only what was provided, such as
     * postal_code and country. anyOf[2] (Value): null.
     */
    "address": ((Address) | (null));
    /**
     * Latitude and longitude of the Location. Omitted when none was sent. A latitude and longitude
     * for a merchant location.
     */
    "coordinate"?: LocationCoordinate;
    /**
     * Where `coordinate` came from. Omitted when the Location has no coordinate. Value enum:
     * "merchant_supplied", "geocoded".
     */
    "coordinate_source"?: "merchant_supplied" | "geocoded" | (string & {});
    /** Time the Location was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Read-only version that advances only on geography changes and is pinned by tax and delivery
     * dependencies. It is not a request fence. Format: uint64. minimum: 0.
     */
    "geography_version": number;
    /**
     * Whether this Location accepts inventory allocation. Always present, including false when
     * allocation is not configured.
     */
    "inventory_allocation_enabled": boolean;
    /** Stable Location ID. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "location_id": string;
    /**
     * Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys starting with
     * flint_ are reserved for Flint and are not returned. Writes follow the limits on
     * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /** Merchant-facing Location name. minLength: 1. maxLength: 255. */
    "name": string;
    /** Current Location lifecycle status. Value enum: "active", "inactive", "archived". */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** IANA timezone for local schedules. */
    "timezone": string;
    /** Time the Location last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Optimistic-concurrency version that advances on every Location change. Format: uint64.
     * minimum: 1.
     */
    "version": number;
};
/** A latitude and longitude for a merchant location. */
export type LocationCoordinate = {
    /** Latitude between -90 and 90. Responses always include this field, including 0. */
    "latitude": number;
    /** Longitude between -180 and 180. Responses always include this field, including 0. */
    "longitude": number;
};
/** A latitude and longitude for a merchant location. */
export type LocationCoordinateRequestInput = LocationCoordinate;
/** A page of `Location` objects. */
export type LocationListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * Location}. A physical or logical place a merchant operates from. Every Location can hold
     * stock. inventory_allocation_enabled controls whether it accepts inventory allocation.
     */
    "data": Array<Location>;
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
/** A response containing `Location` data. */
export type LocationResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A physical or logical
     * place a merchant operates from. Every Location can hold stock. inventory_allocation_enabled
     * controls whether it accepts inventory allocation.
     */
    "data": Location;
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
export type LocationsCreateParams = (InputValue<CreateLocationRequestInput>)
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
export type LocationsDeleteParams = InventoryAllocationPoliciesDeleteParams;
export type LocationsGetParams = DisputesAcceptParams;
export type LocationsListParams = {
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
     * Filter by whether the Location accepts inventory allocation. false includes Locations
     * without an inventory allocation configuration.
     */
    "inventory_allocation_enabled"?: InputValue<boolean>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /** Search Location ID, external reference ID, or name. maxLength: 255. */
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
export type LocationsUpdateParams = (InputValue<UpdateLocationRequestInput>)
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
/** The request body for: Look up email preferences. */
export type LookupEmailPreferencesRequest = {
    /**
     * Email address to look up. Matched after trimming surrounding whitespace and ignoring case,
     * the way Flint matches unsubscribes. minLength: 1. maxLength: 320.
     */
    "email": string;
};
/** The request body for: Look up email preferences. */
export type LookupEmailPreferencesRequestInput = LookupEmailPreferencesRequest;
/** The request body for: Look up a gift card code. */
export type LookupGiftCardRequest = {
    /** The gift card's code. Case, spaces and hyphens are ignored. minLength: 1. */
    "code": string;
    /** When true, find the merchant's card even if it cannot be spent. Defaults to false. */
    "include_inactive"?: boolean;
};
/** The request body for: Look up a gift card code. */
export type LookupGiftCardRequestInput = LookupGiftCardRequest;
/** The full key to look up. */
export type LookupLicenseKeyRequest = {
    /**
     * The full bearer key. Generated keys ignore case, spaces and hyphens and use the last 25
     * characters after normalization. Pool keys match exactly after surrounding whitespace is
     * trimmed. minLength: 1.
     */
    "key": string;
};
/** The full key to look up. */
export type LookupLicenseKeyRequestInput = LookupLicenseKeyRequest;
/** Look up a ticket using its bearer admission credential. */
export type LookupTicketRequest = {
    /**
     * The 16-character Crockford base32 admission code. Spaces, hyphens and ASCII lowercase are
     * normalized. minLength: 16.
     */
    "admission_code": string;
};
/** Look up a ticket using its bearer admission credential. */
export type LookupTicketRequestInput = LookupTicketRequest;
/** A customer's membership and points in a loyalty program. */
export type LoyaltyAccount = {
    /**
     * Why the account was archived. Null when the account is still open. Value enum: "merchant",
     * "customer_request", "customer_deleted", null.
     */
    "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
    /**
     * Spendable points. Subtract reserved_points from points_balance and use zero if the result is
     * negative. Format: int64. minimum: 0.
     */
    "available_points": number;
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /** When this account joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "enrolled_at": string;
    /**
     * When the latest earn or redemption posted. Null when neither has posted. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "last_activity_at": string | null;
    /**
     * The sum of earns and earn reversals, or zero if the sum is negative. Format: int64. minimum:
     * 0.
     */
    "lifetime_points": number;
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
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /**
     * The total points in the account, including reserved points. An earn reversal can leave a
     * negative balance. Format: int64.
     */
    "points_balance": number;
    /** Points held for payment in progress. Format: int64. minimum: 0. */
    "reserved_points": number;
    /** The account's enrollment status. Value enum: "active", "inactive", "archived". */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
export type LoyaltyAccountArchivedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            "available_points": number;
            "created_at": string;
            "customer_id": string;
            "enrolled_at": string;
            "last_activity_at": string | null;
            "lifetime_points": number;
            "loyalty_account_id": string;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "points_balance": number;
            "reserved_points": number;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "archived_reason"?: (("merchant" | "customer_request" | "customer_deleted" | null | (string & {})) | (null));
            "available_points"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "enrolled_at"?: ((string) | (null));
            "last_activity_at"?: ((string) | (null));
            "lifetime_points"?: ((number) | (null));
            "loyalty_account_id"?: ((string) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "points_balance"?: ((number) | (null));
            "reserved_points"?: ((number) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "loyalty_account.archived";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            "available_points": number;
            "created_at": string;
            "customer_id": string;
            "enrolled_at": string;
            "last_activity_at": string | null;
            "lifetime_points": number;
            "loyalty_account_id": string;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "points_balance": number;
            "reserved_points": number;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "archived_reason"?: (("merchant" | "customer_request" | "customer_deleted" | null | (string & {})) | (null));
            "available_points"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "enrolled_at"?: ((string) | (null));
            "last_activity_at"?: ((string) | (null));
            "lifetime_points"?: ((number) | (null));
            "loyalty_account_id"?: ((string) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "points_balance"?: ((number) | (null));
            "reserved_points"?: ((number) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "loyalty_account.archived";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_account.archived";
});
/**
 * The `loyalty_account.archived` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type LoyaltyAccountArchivedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.archived_reason (Required): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. object.available_points (Required): integer. Spendable points.
     * Subtract reserved_points from points_balance and use zero if the result is negative. Format:
     * int64. minimum: 0. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id (Required): string.
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.enrolled_at (Required): string. When this account
     * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.last_activity_at (Required): string or null. When the latest earn or redemption
     * posted. Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.lifetime_points (Required): integer. The sum of earns and earn reversals, or zero if
     * the sum is negative. Format: int64. minimum: 0. object.loyalty_account_id (Required):
     * string. The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". object.loyalty_program_id (Required): string. The Flint ID
     * of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.points_balance (Required): integer. The total points in the account, including
     * reserved points. An earn reversal can leave a negative balance. Format: int64.
     * object.reserved_points (Required): integer. Points held for payment in progress. Format:
     * int64. minimum: 0. object.status (Required): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". object.updated_at (Required): string. When the
     * account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Persisted version of this resource's owned state. Expanded resources
     * and external observations can change independently. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.archived_reason (Optional): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. previous_attributes.archived_reason.anyOf[1] (Value): string. Why
     * the account was archived. Null when the account is still open. Value enum: "merchant",
     * "customer_request", "customer_deleted", null. previous_attributes.archived_reason.anyOf[2]
     * (Value): null. previous_attributes.available_points (Optional): integer or null. Spendable
     * points. Subtract reserved_points from points_balance and use zero if the result is negative.
     * previous_attributes.available_points.anyOf[1] (Value): integer. Spendable points. Subtract
     * reserved_points from points_balance and use zero if the result is negative. Format: int64.
     * minimum: 0. previous_attributes.available_points.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer_id (Optional): string or null. The Flint ID of
     * the customer. previous_attributes.customer_id.anyOf[1] (Value): string. The Flint ID of the
     * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.enrolled_at (Optional): string or null. When this account joined the
     * program. previous_attributes.enrolled_at.anyOf[1] (Value): string. When this account joined
     * the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.enrolled_at.anyOf[2] (Value): null. previous_attributes.last_activity_at
     * (Optional): string or null. When the latest earn or redemption posted. Null when neither has
     * posted. previous_attributes.last_activity_at.anyOf[1] (Value): string. When the latest earn
     * or redemption posted. Null when neither has posted. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.last_activity_at.anyOf[2] (Value): null.
     * previous_attributes.lifetime_points (Optional): integer or null. The sum of earns and earn
     * reversals, or zero if the sum is negative. previous_attributes.lifetime_points.anyOf[1]
     * (Value): integer. The sum of earns and earn reversals, or zero if the sum is negative.
     * Format: int64. minimum: 0. previous_attributes.lifetime_points.anyOf[2] (Value): null.
     * previous_attributes.loyalty_account_id (Optional): string or null. The Flint ID of the
     * account. previous_attributes.loyalty_account_id.anyOf[1] (Value): string. The Flint ID of
     * the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". previous_attributes.loyalty_account_id.anyOf[2] (Value):
     * null. previous_attributes.loyalty_program_id (Optional): string or null. The Flint ID of the
     * program. previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The Flint ID of
     * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". previous_attributes.loyalty_program_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.points_balance
     * (Optional): integer or null. The total points in the account, including reserved points. An
     * earn reversal can leave a negative balance. previous_attributes.points_balance.anyOf[1]
     * (Value): integer. The total points in the account, including reserved points. An earn
     * reversal can leave a negative balance. Format: int64.
     * previous_attributes.points_balance.anyOf[2] (Value): null.
     * previous_attributes.reserved_points (Optional): integer or null. Points held for payment in
     * progress. previous_attributes.reserved_points.anyOf[1] (Value): integer. Points held for
     * payment in progress. Format: int64. minimum: 0. previous_attributes.reserved_points.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. The account's
     * enrollment status. Value enum: "active", "inactive", "archived".
     * previous_attributes.status.anyOf[1] (Value): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the account last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the account last changed.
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
         * archived_reason (Required): string or null. Why the account was archived. Null when the
         * account is still open. Value enum: "merchant", "customer_request", "customer_deleted",
         * null. available_points (Required): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". customer_id (Required): string. The Flint ID of the
         * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". enrolled_at (Required): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". last_activity_at
         * (Required): string or null. When the latest earn or redemption posted. Null when neither
         * has posted. Format: date-time. Example: "2026-08-02T16:00:00Z". lifetime_points
         * (Required): integer. The sum of earns and earn reversals, or zero if the sum is
         * negative. Format: int64. minimum: 0. loyalty_account_id (Required): string. The Flint ID
         * of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". loyalty_program_id (Required): string. The Flint ID of
         * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata (Required): {@link MetadataMap}. Stored
         * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
         * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved
         * for Flint and are not returned. Writes follow the limits on MetadataInput and
         * MetadataPatchInput; maps written before those limits may not satisfy them.
         * points_balance (Required): integer. The total points in the account, including reserved
         * points. An earn reversal can leave a negative balance. Format: int64. reserved_points
         * (Required): integer. Points held for payment in progress. Format: int64. minimum: 0.
         * status (Required): string. The account's enrollment status. Value enum: "active",
         * "inactive", "archived". updated_at (Required): string. When the account last changed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required): integer.
         * Persisted version of this resource's owned state. Expanded resources and external
         * observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null.
             */
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. Format: int64. minimum: 0.
             */
            "available_points": number;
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
             * When this account joined the program. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "enrolled_at": string;
            /**
             * When the latest earn or redemption posted. Null when neither has posted. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "last_activity_at": string | null;
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. Format: int64.
             * minimum: 0.
             */
            "lifetime_points": number;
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
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. Format: int64.
             */
            "points_balance": number;
            /** Points held for payment in progress. Format: int64. minimum: 0. */
            "reserved_points": number;
            /** The account's enrollment status. Value enum: "active", "inactive", "archived". */
            "status": "active" | "inactive" | "archived" | (string & {});
            /**
             * When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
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
         * state, including synthetic test events. archived_reason (Optional): string or null. Why
         * the account was archived. Null when the account is still open. Value enum: "merchant",
         * "customer_request", "customer_deleted", null. archived_reason.anyOf[1] (Value): string.
         * Why the account was archived. Null when the account is still open. Value enum:
         * "merchant", "customer_request", "customer_deleted", null. archived_reason.anyOf[2]
         * (Value): null. available_points (Optional): integer or null. Spendable points. Subtract
         * reserved_points from points_balance and use zero if the result is negative.
         * available_points.anyOf[1] (Value): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * available_points.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * resource was created. created_at.anyOf[1] (Value): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. customer_id (Optional): string or null. The Flint ID of the customer.
         * customer_id.anyOf[1] (Value): string. The Flint ID of the customer. pattern:
         * ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. enrolled_at (Optional): string or null. When this
         * account joined the program. enrolled_at.anyOf[1] (Value): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * enrolled_at.anyOf[2] (Value): null. last_activity_at (Optional): string or null. When
         * the latest earn or redemption posted. Null when neither has posted.
         * last_activity_at.anyOf[1] (Value): string. When the latest earn or redemption posted.
         * Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * last_activity_at.anyOf[2] (Value): null. lifetime_points (Optional): integer or null.
         * The sum of earns and earn reversals, or zero if the sum is negative.
         * lifetime_points.anyOf[1] (Value): integer. The sum of earns and earn reversals, or zero
         * if the sum is negative. Format: int64. minimum: 0. lifetime_points.anyOf[2] (Value):
         * null. loyalty_account_id (Optional): string or null. The Flint ID of the account.
         * loyalty_account_id.anyOf[1] (Value): string. The Flint ID of the account. pattern:
         * ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
         * loyalty_account_id.anyOf[2] (Value): null. loyalty_program_id (Optional): string or
         * null. The Flint ID of the program. loyalty_program_id.anyOf[1] (Value): string. The
         * Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_program_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. points_balance (Optional): integer or
         * null. The total points in the account, including reserved points. An earn reversal can
         * leave a negative balance. points_balance.anyOf[1] (Value): integer. The total points in
         * the account, including reserved points. An earn reversal can leave a negative balance.
         * Format: int64. points_balance.anyOf[2] (Value): null. reserved_points (Optional):
         * integer or null. Points held for payment in progress. reserved_points.anyOf[1] (Value):
         * integer. Points held for payment in progress. Format: int64. minimum: 0.
         * reserved_points.anyOf[2] (Value): null. status (Optional): string or null. The account's
         * enrollment status. Value enum: "active", "inactive", "archived". status.anyOf[1]
         * (Value): string. The account's enrollment status. Value enum: "active", "inactive",
         * "archived". status.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the account last changed. updated_at.anyOf[1] (Value): string. When the account last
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
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null. anyOf[1] (Value): string.
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null. anyOf[2] (Value): null.
             */
            "archived_reason"?: (("merchant" | "customer_request" | "customer_deleted" | null | (string & {})) | (null));
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. anyOf[1] (Value): integer. Spendable points. Subtract
             * reserved_points from points_balance and use zero if the result is negative. Format:
             * int64. minimum: 0. anyOf[2] (Value): null.
             */
            "available_points"?: ((number) | (null));
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The Flint ID of the customer. anyOf[1] (Value): string. The Flint ID of the
             * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When this account joined the program. anyOf[1] (Value): string. When this account
             * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "enrolled_at"?: ((string) | (null));
            /**
             * When the latest earn or redemption posted. Null when neither has posted. anyOf[1]
             * (Value): string. When the latest earn or redemption posted. Null when neither has
             * posted. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "last_activity_at"?: ((string) | (null));
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. anyOf[1]
             * (Value): integer. The sum of earns and earn reversals, or zero if the sum is
             * negative. Format: int64. minimum: 0. anyOf[2] (Value): null.
             */
            "lifetime_points"?: ((number) | (null));
            /**
             * The Flint ID of the account. anyOf[1] (Value): string. The Flint ID of the account.
             * pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". anyOf[2] (Value): null.
             */
            "loyalty_account_id"?: ((string) | (null));
            /**
             * The Flint ID of the program. anyOf[1] (Value): string. The Flint ID of the program.
             * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. anyOf[1] (Value): integer. The total points in the
             * account, including reserved points. An earn reversal can leave a negative balance.
             * Format: int64. anyOf[2] (Value): null.
             */
            "points_balance"?: ((number) | (null));
            /**
             * Points held for payment in progress. anyOf[1] (Value): integer. Points held for
             * payment in progress. Format: int64. minimum: 0. anyOf[2] (Value): null.
             */
            "reserved_points"?: ((number) | (null));
            /**
             * The account's enrollment status. Value enum: "active", "inactive", "archived".
             * anyOf[1] (Value): string. The account's enrollment status. Value enum: "active",
             * "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * When the account last changed. anyOf[1] (Value): string. When the account last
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
    /** Value enum: "loyalty_account.archived". */
    "event_type"?: "loyalty_account.archived";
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
 * The `loyalty_account.archived` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LoyaltyAccountArchivedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.archived_reason (Required): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. object.available_points (Required): integer. Spendable points.
     * Subtract reserved_points from points_balance and use zero if the result is negative. Format:
     * int64. minimum: 0. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id (Required): string.
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.enrolled_at (Required): string. When this account
     * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.last_activity_at (Required): string or null. When the latest earn or redemption
     * posted. Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.lifetime_points (Required): integer. The sum of earns and earn reversals, or zero if
     * the sum is negative. Format: int64. minimum: 0. object.loyalty_account_id (Required):
     * string. The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". object.loyalty_program_id (Required): string. The Flint ID
     * of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.points_balance (Required): integer. The total points in the account, including
     * reserved points. An earn reversal can leave a negative balance. Format: int64.
     * object.reserved_points (Required): integer. Points held for payment in progress. Format:
     * int64. minimum: 0. object.status (Required): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". object.updated_at (Required): string. When the
     * account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Persisted version of this resource's owned state. Expanded resources
     * and external observations can change independently. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.archived_reason (Optional): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. previous_attributes.archived_reason.anyOf[1] (Value): string. Why
     * the account was archived. Null when the account is still open. Value enum: "merchant",
     * "customer_request", "customer_deleted", null. previous_attributes.archived_reason.anyOf[2]
     * (Value): null. previous_attributes.available_points (Optional): integer or null. Spendable
     * points. Subtract reserved_points from points_balance and use zero if the result is negative.
     * previous_attributes.available_points.anyOf[1] (Value): integer. Spendable points. Subtract
     * reserved_points from points_balance and use zero if the result is negative. Format: int64.
     * minimum: 0. previous_attributes.available_points.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer_id (Optional): string or null. The Flint ID of
     * the customer. previous_attributes.customer_id.anyOf[1] (Value): string. The Flint ID of the
     * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.enrolled_at (Optional): string or null. When this account joined the
     * program. previous_attributes.enrolled_at.anyOf[1] (Value): string. When this account joined
     * the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.enrolled_at.anyOf[2] (Value): null. previous_attributes.last_activity_at
     * (Optional): string or null. When the latest earn or redemption posted. Null when neither has
     * posted. previous_attributes.last_activity_at.anyOf[1] (Value): string. When the latest earn
     * or redemption posted. Null when neither has posted. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.last_activity_at.anyOf[2] (Value): null.
     * previous_attributes.lifetime_points (Optional): integer or null. The sum of earns and earn
     * reversals, or zero if the sum is negative. previous_attributes.lifetime_points.anyOf[1]
     * (Value): integer. The sum of earns and earn reversals, or zero if the sum is negative.
     * Format: int64. minimum: 0. previous_attributes.lifetime_points.anyOf[2] (Value): null.
     * previous_attributes.loyalty_account_id (Optional): string or null. The Flint ID of the
     * account. previous_attributes.loyalty_account_id.anyOf[1] (Value): string. The Flint ID of
     * the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". previous_attributes.loyalty_account_id.anyOf[2] (Value):
     * null. previous_attributes.loyalty_program_id (Optional): string or null. The Flint ID of the
     * program. previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The Flint ID of
     * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". previous_attributes.loyalty_program_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.points_balance
     * (Optional): integer or null. The total points in the account, including reserved points. An
     * earn reversal can leave a negative balance. previous_attributes.points_balance.anyOf[1]
     * (Value): integer. The total points in the account, including reserved points. An earn
     * reversal can leave a negative balance. Format: int64.
     * previous_attributes.points_balance.anyOf[2] (Value): null.
     * previous_attributes.reserved_points (Optional): integer or null. Points held for payment in
     * progress. previous_attributes.reserved_points.anyOf[1] (Value): integer. Points held for
     * payment in progress. Format: int64. minimum: 0. previous_attributes.reserved_points.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. The account's
     * enrollment status. Value enum: "active", "inactive", "archived".
     * previous_attributes.status.anyOf[1] (Value): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the account last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the account last changed.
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
         * archived_reason (Required): string or null. Why the account was archived. Null when the
         * account is still open. Value enum: "merchant", "customer_request", "customer_deleted",
         * null. available_points (Required): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". customer_id (Required): string. The Flint ID of the
         * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". enrolled_at (Required): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". last_activity_at
         * (Required): string or null. When the latest earn or redemption posted. Null when neither
         * has posted. Format: date-time. Example: "2026-08-02T16:00:00Z". lifetime_points
         * (Required): integer. The sum of earns and earn reversals, or zero if the sum is
         * negative. Format: int64. minimum: 0. loyalty_account_id (Required): string. The Flint ID
         * of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". loyalty_program_id (Required): string. The Flint ID of
         * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata (Required): {@link MetadataMap}. Stored
         * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
         * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved
         * for Flint and are not returned. Writes follow the limits on MetadataInput and
         * MetadataPatchInput; maps written before those limits may not satisfy them.
         * points_balance (Required): integer. The total points in the account, including reserved
         * points. An earn reversal can leave a negative balance. Format: int64. reserved_points
         * (Required): integer. Points held for payment in progress. Format: int64. minimum: 0.
         * status (Required): string. The account's enrollment status. Value enum: "active",
         * "inactive", "archived". updated_at (Required): string. When the account last changed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required): integer.
         * Persisted version of this resource's owned state. Expanded resources and external
         * observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null.
             */
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. Format: int64. minimum: 0.
             */
            "available_points": number;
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
             * When this account joined the program. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "enrolled_at": string;
            /**
             * When the latest earn or redemption posted. Null when neither has posted. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "last_activity_at": string | null;
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. Format: int64.
             * minimum: 0.
             */
            "lifetime_points": number;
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
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. Format: int64.
             */
            "points_balance": number;
            /** Points held for payment in progress. Format: int64. minimum: 0. */
            "reserved_points": number;
            /** The account's enrollment status. Value enum: "active", "inactive", "archived". */
            "status": "active" | "inactive" | "archived" | (string & {});
            /**
             * When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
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
         * state, including synthetic test events. archived_reason (Optional): string or null. Why
         * the account was archived. Null when the account is still open. Value enum: "merchant",
         * "customer_request", "customer_deleted", null. archived_reason.anyOf[1] (Value): string.
         * Why the account was archived. Null when the account is still open. Value enum:
         * "merchant", "customer_request", "customer_deleted", null. archived_reason.anyOf[2]
         * (Value): null. available_points (Optional): integer or null. Spendable points. Subtract
         * reserved_points from points_balance and use zero if the result is negative.
         * available_points.anyOf[1] (Value): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * available_points.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * resource was created. created_at.anyOf[1] (Value): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. customer_id (Optional): string or null. The Flint ID of the customer.
         * customer_id.anyOf[1] (Value): string. The Flint ID of the customer. pattern:
         * ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. enrolled_at (Optional): string or null. When this
         * account joined the program. enrolled_at.anyOf[1] (Value): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * enrolled_at.anyOf[2] (Value): null. last_activity_at (Optional): string or null. When
         * the latest earn or redemption posted. Null when neither has posted.
         * last_activity_at.anyOf[1] (Value): string. When the latest earn or redemption posted.
         * Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * last_activity_at.anyOf[2] (Value): null. lifetime_points (Optional): integer or null.
         * The sum of earns and earn reversals, or zero if the sum is negative.
         * lifetime_points.anyOf[1] (Value): integer. The sum of earns and earn reversals, or zero
         * if the sum is negative. Format: int64. minimum: 0. lifetime_points.anyOf[2] (Value):
         * null. loyalty_account_id (Optional): string or null. The Flint ID of the account.
         * loyalty_account_id.anyOf[1] (Value): string. The Flint ID of the account. pattern:
         * ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
         * loyalty_account_id.anyOf[2] (Value): null. loyalty_program_id (Optional): string or
         * null. The Flint ID of the program. loyalty_program_id.anyOf[1] (Value): string. The
         * Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_program_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. points_balance (Optional): integer or
         * null. The total points in the account, including reserved points. An earn reversal can
         * leave a negative balance. points_balance.anyOf[1] (Value): integer. The total points in
         * the account, including reserved points. An earn reversal can leave a negative balance.
         * Format: int64. points_balance.anyOf[2] (Value): null. reserved_points (Optional):
         * integer or null. Points held for payment in progress. reserved_points.anyOf[1] (Value):
         * integer. Points held for payment in progress. Format: int64. minimum: 0.
         * reserved_points.anyOf[2] (Value): null. status (Optional): string or null. The account's
         * enrollment status. Value enum: "active", "inactive", "archived". status.anyOf[1]
         * (Value): string. The account's enrollment status. Value enum: "active", "inactive",
         * "archived". status.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the account last changed. updated_at.anyOf[1] (Value): string. When the account last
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
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null. anyOf[1] (Value): string.
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null. anyOf[2] (Value): null.
             */
            "archived_reason"?: (("merchant" | "customer_request" | "customer_deleted" | null | (string & {})) | (null));
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. anyOf[1] (Value): integer. Spendable points. Subtract
             * reserved_points from points_balance and use zero if the result is negative. Format:
             * int64. minimum: 0. anyOf[2] (Value): null.
             */
            "available_points"?: ((number) | (null));
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The Flint ID of the customer. anyOf[1] (Value): string. The Flint ID of the
             * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When this account joined the program. anyOf[1] (Value): string. When this account
             * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "enrolled_at"?: ((string) | (null));
            /**
             * When the latest earn or redemption posted. Null when neither has posted. anyOf[1]
             * (Value): string. When the latest earn or redemption posted. Null when neither has
             * posted. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "last_activity_at"?: ((string) | (null));
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. anyOf[1]
             * (Value): integer. The sum of earns and earn reversals, or zero if the sum is
             * negative. Format: int64. minimum: 0. anyOf[2] (Value): null.
             */
            "lifetime_points"?: ((number) | (null));
            /**
             * The Flint ID of the account. anyOf[1] (Value): string. The Flint ID of the account.
             * pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". anyOf[2] (Value): null.
             */
            "loyalty_account_id"?: ((string) | (null));
            /**
             * The Flint ID of the program. anyOf[1] (Value): string. The Flint ID of the program.
             * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. anyOf[1] (Value): integer. The total points in the
             * account, including reserved points. An earn reversal can leave a negative balance.
             * Format: int64. anyOf[2] (Value): null.
             */
            "points_balance"?: ((number) | (null));
            /**
             * Points held for payment in progress. anyOf[1] (Value): integer. Points held for
             * payment in progress. Format: int64. minimum: 0. anyOf[2] (Value): null.
             */
            "reserved_points"?: ((number) | (null));
            /**
             * The account's enrollment status. Value enum: "active", "inactive", "archived".
             * anyOf[1] (Value): string. The account's enrollment status. Value enum: "active",
             * "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * When the account last changed. anyOf[1] (Value): string. When the account last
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
    /** Value enum: "loyalty_account.archived". */
    "event_type"?: "loyalty_account.archived";
});
export type LoyaltyAccountCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            "available_points": number;
            "created_at": string;
            "customer_id": string;
            "enrolled_at": string;
            "last_activity_at": string | null;
            "lifetime_points": number;
            "loyalty_account_id": string;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "points_balance": number;
            "reserved_points": number;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "loyalty_account.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            "available_points": number;
            "created_at": string;
            "customer_id": string;
            "enrolled_at": string;
            "last_activity_at": string | null;
            "lifetime_points": number;
            "loyalty_account_id": string;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "points_balance": number;
            "reserved_points": number;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "loyalty_account.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_account.created";
});
/**
 * The `loyalty_account.created` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LoyaltyAccountCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.archived_reason (Required): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. object.available_points (Required): integer. Spendable points.
     * Subtract reserved_points from points_balance and use zero if the result is negative. Format:
     * int64. minimum: 0. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id (Required): string.
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.enrolled_at (Required): string. When this account
     * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.last_activity_at (Required): string or null. When the latest earn or redemption
     * posted. Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.lifetime_points (Required): integer. The sum of earns and earn reversals, or zero if
     * the sum is negative. Format: int64. minimum: 0. object.loyalty_account_id (Required):
     * string. The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". object.loyalty_program_id (Required): string. The Flint ID
     * of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.points_balance (Required): integer. The total points in the account, including
     * reserved points. An earn reversal can leave a negative balance. Format: int64.
     * object.reserved_points (Required): integer. Points held for payment in progress. Format:
     * int64. minimum: 0. object.status (Required): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". object.updated_at (Required): string. When the
     * account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Persisted version of this resource's owned state. Expanded resources
     * and external observations can change independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * archived_reason (Required): string or null. Why the account was archived. Null when the
         * account is still open. Value enum: "merchant", "customer_request", "customer_deleted",
         * null. available_points (Required): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". customer_id (Required): string. The Flint ID of the
         * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". enrolled_at (Required): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". last_activity_at
         * (Required): string or null. When the latest earn or redemption posted. Null when neither
         * has posted. Format: date-time. Example: "2026-08-02T16:00:00Z". lifetime_points
         * (Required): integer. The sum of earns and earn reversals, or zero if the sum is
         * negative. Format: int64. minimum: 0. loyalty_account_id (Required): string. The Flint ID
         * of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". loyalty_program_id (Required): string. The Flint ID of
         * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata (Required): {@link MetadataMap}. Stored
         * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
         * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved
         * for Flint and are not returned. Writes follow the limits on MetadataInput and
         * MetadataPatchInput; maps written before those limits may not satisfy them.
         * points_balance (Required): integer. The total points in the account, including reserved
         * points. An earn reversal can leave a negative balance. Format: int64. reserved_points
         * (Required): integer. Points held for payment in progress. Format: int64. minimum: 0.
         * status (Required): string. The account's enrollment status. Value enum: "active",
         * "inactive", "archived". updated_at (Required): string. When the account last changed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required): integer.
         * Persisted version of this resource's owned state. Expanded resources and external
         * observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null.
             */
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. Format: int64. minimum: 0.
             */
            "available_points": number;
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
             * When this account joined the program. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "enrolled_at": string;
            /**
             * When the latest earn or redemption posted. Null when neither has posted. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "last_activity_at": string | null;
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. Format: int64.
             * minimum: 0.
             */
            "lifetime_points": number;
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
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. Format: int64.
             */
            "points_balance": number;
            /** Points held for payment in progress. Format: int64. minimum: 0. */
            "reserved_points": number;
            /** The account's enrollment status. Value enum: "active", "inactive", "archived". */
            "status": "active" | "inactive" | "archived" | (string & {});
            /**
             * When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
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
    /** Value enum: "loyalty_account.created". */
    "event_type"?: "loyalty_account.created";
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
 * The `loyalty_account.created` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LoyaltyAccountCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.archived_reason (Required): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. object.available_points (Required): integer. Spendable points.
     * Subtract reserved_points from points_balance and use zero if the result is negative. Format:
     * int64. minimum: 0. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id (Required): string.
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.enrolled_at (Required): string. When this account
     * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.last_activity_at (Required): string or null. When the latest earn or redemption
     * posted. Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.lifetime_points (Required): integer. The sum of earns and earn reversals, or zero if
     * the sum is negative. Format: int64. minimum: 0. object.loyalty_account_id (Required):
     * string. The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". object.loyalty_program_id (Required): string. The Flint ID
     * of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.points_balance (Required): integer. The total points in the account, including
     * reserved points. An earn reversal can leave a negative balance. Format: int64.
     * object.reserved_points (Required): integer. Points held for payment in progress. Format:
     * int64. minimum: 0. object.status (Required): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". object.updated_at (Required): string. When the
     * account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Persisted version of this resource's owned state. Expanded resources
     * and external observations can change independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * archived_reason (Required): string or null. Why the account was archived. Null when the
         * account is still open. Value enum: "merchant", "customer_request", "customer_deleted",
         * null. available_points (Required): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". customer_id (Required): string. The Flint ID of the
         * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". enrolled_at (Required): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". last_activity_at
         * (Required): string or null. When the latest earn or redemption posted. Null when neither
         * has posted. Format: date-time. Example: "2026-08-02T16:00:00Z". lifetime_points
         * (Required): integer. The sum of earns and earn reversals, or zero if the sum is
         * negative. Format: int64. minimum: 0. loyalty_account_id (Required): string. The Flint ID
         * of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". loyalty_program_id (Required): string. The Flint ID of
         * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata (Required): {@link MetadataMap}. Stored
         * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
         * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved
         * for Flint and are not returned. Writes follow the limits on MetadataInput and
         * MetadataPatchInput; maps written before those limits may not satisfy them.
         * points_balance (Required): integer. The total points in the account, including reserved
         * points. An earn reversal can leave a negative balance. Format: int64. reserved_points
         * (Required): integer. Points held for payment in progress. Format: int64. minimum: 0.
         * status (Required): string. The account's enrollment status. Value enum: "active",
         * "inactive", "archived". updated_at (Required): string. When the account last changed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required): integer.
         * Persisted version of this resource's owned state. Expanded resources and external
         * observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null.
             */
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. Format: int64. minimum: 0.
             */
            "available_points": number;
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
             * When this account joined the program. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "enrolled_at": string;
            /**
             * When the latest earn or redemption posted. Null when neither has posted. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "last_activity_at": string | null;
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. Format: int64.
             * minimum: 0.
             */
            "lifetime_points": number;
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
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. Format: int64.
             */
            "points_balance": number;
            /** Points held for payment in progress. Format: int64. minimum: 0. */
            "reserved_points": number;
            /** The account's enrollment status. Value enum: "active", "inactive", "archived". */
            "status": "active" | "inactive" | "archived" | (string & {});
            /**
             * When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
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
    /** Value enum: "loyalty_account.created". */
    "event_type"?: "loyalty_account.created";
});
/** A page of `LoyaltyAccount` objects. */
export type LoyaltyAccountListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * LoyaltyAccount}. A customer's membership and points in a loyalty program.
     */
    "data": Array<LoyaltyAccount>;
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
/** A response containing `LoyaltyAccount` data. */
export type LoyaltyAccountResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A customer's membership
     * and points in a loyalty program.
     */
    "data": LoyaltyAccount;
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
export type LoyaltyAccountUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            "available_points": number;
            "created_at": string;
            "customer_id": string;
            "enrolled_at": string;
            "last_activity_at": string | null;
            "lifetime_points": number;
            "loyalty_account_id": string;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "points_balance": number;
            "reserved_points": number;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "archived_reason"?: (("merchant" | "customer_request" | "customer_deleted" | null | (string & {})) | (null));
            "available_points"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "enrolled_at"?: ((string) | (null));
            "last_activity_at"?: ((string) | (null));
            "lifetime_points"?: ((number) | (null));
            "loyalty_account_id"?: ((string) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "points_balance"?: ((number) | (null));
            "reserved_points"?: ((number) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "loyalty_account.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            "available_points": number;
            "created_at": string;
            "customer_id": string;
            "enrolled_at": string;
            "last_activity_at": string | null;
            "lifetime_points": number;
            "loyalty_account_id": string;
            "loyalty_program_id": string;
            "metadata": MetadataMap;
            "points_balance": number;
            "reserved_points": number;
            "status": "active" | "inactive" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "archived_reason"?: (("merchant" | "customer_request" | "customer_deleted" | null | (string & {})) | (null));
            "available_points"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "enrolled_at"?: ((string) | (null));
            "last_activity_at"?: ((string) | (null));
            "lifetime_points"?: ((number) | (null));
            "loyalty_account_id"?: ((string) | (null));
            "loyalty_program_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "points_balance"?: ((number) | (null));
            "reserved_points"?: ((number) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "loyalty_account.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "loyalty_account.updated";
});
/**
 * The `loyalty_account.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LoyaltyAccountUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.archived_reason (Required): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. object.available_points (Required): integer. Spendable points.
     * Subtract reserved_points from points_balance and use zero if the result is negative. Format:
     * int64. minimum: 0. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id (Required): string.
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.enrolled_at (Required): string. When this account
     * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.last_activity_at (Required): string or null. When the latest earn or redemption
     * posted. Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.lifetime_points (Required): integer. The sum of earns and earn reversals, or zero if
     * the sum is negative. Format: int64. minimum: 0. object.loyalty_account_id (Required):
     * string. The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". object.loyalty_program_id (Required): string. The Flint ID
     * of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.points_balance (Required): integer. The total points in the account, including
     * reserved points. An earn reversal can leave a negative balance. Format: int64.
     * object.reserved_points (Required): integer. Points held for payment in progress. Format:
     * int64. minimum: 0. object.status (Required): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". object.updated_at (Required): string. When the
     * account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Persisted version of this resource's owned state. Expanded resources
     * and external observations can change independently. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.archived_reason (Optional): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. previous_attributes.archived_reason.anyOf[1] (Value): string. Why
     * the account was archived. Null when the account is still open. Value enum: "merchant",
     * "customer_request", "customer_deleted", null. previous_attributes.archived_reason.anyOf[2]
     * (Value): null. previous_attributes.available_points (Optional): integer or null. Spendable
     * points. Subtract reserved_points from points_balance and use zero if the result is negative.
     * previous_attributes.available_points.anyOf[1] (Value): integer. Spendable points. Subtract
     * reserved_points from points_balance and use zero if the result is negative. Format: int64.
     * minimum: 0. previous_attributes.available_points.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer_id (Optional): string or null. The Flint ID of
     * the customer. previous_attributes.customer_id.anyOf[1] (Value): string. The Flint ID of the
     * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.enrolled_at (Optional): string or null. When this account joined the
     * program. previous_attributes.enrolled_at.anyOf[1] (Value): string. When this account joined
     * the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.enrolled_at.anyOf[2] (Value): null. previous_attributes.last_activity_at
     * (Optional): string or null. When the latest earn or redemption posted. Null when neither has
     * posted. previous_attributes.last_activity_at.anyOf[1] (Value): string. When the latest earn
     * or redemption posted. Null when neither has posted. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.last_activity_at.anyOf[2] (Value): null.
     * previous_attributes.lifetime_points (Optional): integer or null. The sum of earns and earn
     * reversals, or zero if the sum is negative. previous_attributes.lifetime_points.anyOf[1]
     * (Value): integer. The sum of earns and earn reversals, or zero if the sum is negative.
     * Format: int64. minimum: 0. previous_attributes.lifetime_points.anyOf[2] (Value): null.
     * previous_attributes.loyalty_account_id (Optional): string or null. The Flint ID of the
     * account. previous_attributes.loyalty_account_id.anyOf[1] (Value): string. The Flint ID of
     * the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". previous_attributes.loyalty_account_id.anyOf[2] (Value):
     * null. previous_attributes.loyalty_program_id (Optional): string or null. The Flint ID of the
     * program. previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The Flint ID of
     * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". previous_attributes.loyalty_program_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.points_balance
     * (Optional): integer or null. The total points in the account, including reserved points. An
     * earn reversal can leave a negative balance. previous_attributes.points_balance.anyOf[1]
     * (Value): integer. The total points in the account, including reserved points. An earn
     * reversal can leave a negative balance. Format: int64.
     * previous_attributes.points_balance.anyOf[2] (Value): null.
     * previous_attributes.reserved_points (Optional): integer or null. Points held for payment in
     * progress. previous_attributes.reserved_points.anyOf[1] (Value): integer. Points held for
     * payment in progress. Format: int64. minimum: 0. previous_attributes.reserved_points.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. The account's
     * enrollment status. Value enum: "active", "inactive", "archived".
     * previous_attributes.status.anyOf[1] (Value): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the account last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the account last changed.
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
         * archived_reason (Required): string or null. Why the account was archived. Null when the
         * account is still open. Value enum: "merchant", "customer_request", "customer_deleted",
         * null. available_points (Required): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". customer_id (Required): string. The Flint ID of the
         * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". enrolled_at (Required): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". last_activity_at
         * (Required): string or null. When the latest earn or redemption posted. Null when neither
         * has posted. Format: date-time. Example: "2026-08-02T16:00:00Z". lifetime_points
         * (Required): integer. The sum of earns and earn reversals, or zero if the sum is
         * negative. Format: int64. minimum: 0. loyalty_account_id (Required): string. The Flint ID
         * of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". loyalty_program_id (Required): string. The Flint ID of
         * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata (Required): {@link MetadataMap}. Stored
         * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
         * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved
         * for Flint and are not returned. Writes follow the limits on MetadataInput and
         * MetadataPatchInput; maps written before those limits may not satisfy them.
         * points_balance (Required): integer. The total points in the account, including reserved
         * points. An earn reversal can leave a negative balance. Format: int64. reserved_points
         * (Required): integer. Points held for payment in progress. Format: int64. minimum: 0.
         * status (Required): string. The account's enrollment status. Value enum: "active",
         * "inactive", "archived". updated_at (Required): string. When the account last changed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required): integer.
         * Persisted version of this resource's owned state. Expanded resources and external
         * observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null.
             */
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. Format: int64. minimum: 0.
             */
            "available_points": number;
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
             * When this account joined the program. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "enrolled_at": string;
            /**
             * When the latest earn or redemption posted. Null when neither has posted. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "last_activity_at": string | null;
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. Format: int64.
             * minimum: 0.
             */
            "lifetime_points": number;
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
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. Format: int64.
             */
            "points_balance": number;
            /** Points held for payment in progress. Format: int64. minimum: 0. */
            "reserved_points": number;
            /** The account's enrollment status. Value enum: "active", "inactive", "archived". */
            "status": "active" | "inactive" | "archived" | (string & {});
            /**
             * When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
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
         * state, including synthetic test events. archived_reason (Optional): string or null. Why
         * the account was archived. Null when the account is still open. Value enum: "merchant",
         * "customer_request", "customer_deleted", null. archived_reason.anyOf[1] (Value): string.
         * Why the account was archived. Null when the account is still open. Value enum:
         * "merchant", "customer_request", "customer_deleted", null. archived_reason.anyOf[2]
         * (Value): null. available_points (Optional): integer or null. Spendable points. Subtract
         * reserved_points from points_balance and use zero if the result is negative.
         * available_points.anyOf[1] (Value): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * available_points.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * resource was created. created_at.anyOf[1] (Value): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. customer_id (Optional): string or null. The Flint ID of the customer.
         * customer_id.anyOf[1] (Value): string. The Flint ID of the customer. pattern:
         * ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. enrolled_at (Optional): string or null. When this
         * account joined the program. enrolled_at.anyOf[1] (Value): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * enrolled_at.anyOf[2] (Value): null. last_activity_at (Optional): string or null. When
         * the latest earn or redemption posted. Null when neither has posted.
         * last_activity_at.anyOf[1] (Value): string. When the latest earn or redemption posted.
         * Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * last_activity_at.anyOf[2] (Value): null. lifetime_points (Optional): integer or null.
         * The sum of earns and earn reversals, or zero if the sum is negative.
         * lifetime_points.anyOf[1] (Value): integer. The sum of earns and earn reversals, or zero
         * if the sum is negative. Format: int64. minimum: 0. lifetime_points.anyOf[2] (Value):
         * null. loyalty_account_id (Optional): string or null. The Flint ID of the account.
         * loyalty_account_id.anyOf[1] (Value): string. The Flint ID of the account. pattern:
         * ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
         * loyalty_account_id.anyOf[2] (Value): null. loyalty_program_id (Optional): string or
         * null. The Flint ID of the program. loyalty_program_id.anyOf[1] (Value): string. The
         * Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_program_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. points_balance (Optional): integer or
         * null. The total points in the account, including reserved points. An earn reversal can
         * leave a negative balance. points_balance.anyOf[1] (Value): integer. The total points in
         * the account, including reserved points. An earn reversal can leave a negative balance.
         * Format: int64. points_balance.anyOf[2] (Value): null. reserved_points (Optional):
         * integer or null. Points held for payment in progress. reserved_points.anyOf[1] (Value):
         * integer. Points held for payment in progress. Format: int64. minimum: 0.
         * reserved_points.anyOf[2] (Value): null. status (Optional): string or null. The account's
         * enrollment status. Value enum: "active", "inactive", "archived". status.anyOf[1]
         * (Value): string. The account's enrollment status. Value enum: "active", "inactive",
         * "archived". status.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the account last changed. updated_at.anyOf[1] (Value): string. When the account last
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
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null. anyOf[1] (Value): string.
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null. anyOf[2] (Value): null.
             */
            "archived_reason"?: (("merchant" | "customer_request" | "customer_deleted" | null | (string & {})) | (null));
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. anyOf[1] (Value): integer. Spendable points. Subtract
             * reserved_points from points_balance and use zero if the result is negative. Format:
             * int64. minimum: 0. anyOf[2] (Value): null.
             */
            "available_points"?: ((number) | (null));
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The Flint ID of the customer. anyOf[1] (Value): string. The Flint ID of the
             * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When this account joined the program. anyOf[1] (Value): string. When this account
             * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "enrolled_at"?: ((string) | (null));
            /**
             * When the latest earn or redemption posted. Null when neither has posted. anyOf[1]
             * (Value): string. When the latest earn or redemption posted. Null when neither has
             * posted. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "last_activity_at"?: ((string) | (null));
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. anyOf[1]
             * (Value): integer. The sum of earns and earn reversals, or zero if the sum is
             * negative. Format: int64. minimum: 0. anyOf[2] (Value): null.
             */
            "lifetime_points"?: ((number) | (null));
            /**
             * The Flint ID of the account. anyOf[1] (Value): string. The Flint ID of the account.
             * pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". anyOf[2] (Value): null.
             */
            "loyalty_account_id"?: ((string) | (null));
            /**
             * The Flint ID of the program. anyOf[1] (Value): string. The Flint ID of the program.
             * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. anyOf[1] (Value): integer. The total points in the
             * account, including reserved points. An earn reversal can leave a negative balance.
             * Format: int64. anyOf[2] (Value): null.
             */
            "points_balance"?: ((number) | (null));
            /**
             * Points held for payment in progress. anyOf[1] (Value): integer. Points held for
             * payment in progress. Format: int64. minimum: 0. anyOf[2] (Value): null.
             */
            "reserved_points"?: ((number) | (null));
            /**
             * The account's enrollment status. Value enum: "active", "inactive", "archived".
             * anyOf[1] (Value): string. The account's enrollment status. Value enum: "active",
             * "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * When the account last changed. anyOf[1] (Value): string. When the account last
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
    /** Value enum: "loyalty_account.updated". */
    "event_type"?: "loyalty_account.updated";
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
 * The `loyalty_account.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LoyaltyAccountUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.archived_reason (Required): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. object.available_points (Required): integer. Spendable points.
     * Subtract reserved_points from points_balance and use zero if the result is negative. Format:
     * int64. minimum: 0. object.created_at (Required): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id (Required): string.
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.enrolled_at (Required): string. When this account
     * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.last_activity_at (Required): string or null. When the latest earn or redemption
     * posted. Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.lifetime_points (Required): integer. The sum of earns and earn reversals, or zero if
     * the sum is negative. Format: int64. minimum: 0. object.loyalty_account_id (Required):
     * string. The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". object.loyalty_program_id (Required): string. The Flint ID
     * of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@link MetadataMap}. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.points_balance (Required): integer. The total points in the account, including
     * reserved points. An earn reversal can leave a negative balance. Format: int64.
     * object.reserved_points (Required): integer. Points held for payment in progress. Format:
     * int64. minimum: 0. object.status (Required): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". object.updated_at (Required): string. When the
     * account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Persisted version of this resource's owned state. Expanded resources
     * and external observations can change independently. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.archived_reason (Optional): string or null. Why the account was
     * archived. Null when the account is still open. Value enum: "merchant", "customer_request",
     * "customer_deleted", null. previous_attributes.archived_reason.anyOf[1] (Value): string. Why
     * the account was archived. Null when the account is still open. Value enum: "merchant",
     * "customer_request", "customer_deleted", null. previous_attributes.archived_reason.anyOf[2]
     * (Value): null. previous_attributes.available_points (Optional): integer or null. Spendable
     * points. Subtract reserved_points from points_balance and use zero if the result is negative.
     * previous_attributes.available_points.anyOf[1] (Value): integer. Spendable points. Subtract
     * reserved_points from points_balance and use zero if the result is negative. Format: int64.
     * minimum: 0. previous_attributes.available_points.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the resource was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer_id (Optional): string or null. The Flint ID of
     * the customer. previous_attributes.customer_id.anyOf[1] (Value): string. The Flint ID of the
     * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.enrolled_at (Optional): string or null. When this account joined the
     * program. previous_attributes.enrolled_at.anyOf[1] (Value): string. When this account joined
     * the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.enrolled_at.anyOf[2] (Value): null. previous_attributes.last_activity_at
     * (Optional): string or null. When the latest earn or redemption posted. Null when neither has
     * posted. previous_attributes.last_activity_at.anyOf[1] (Value): string. When the latest earn
     * or redemption posted. Null when neither has posted. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.last_activity_at.anyOf[2] (Value): null.
     * previous_attributes.lifetime_points (Optional): integer or null. The sum of earns and earn
     * reversals, or zero if the sum is negative. previous_attributes.lifetime_points.anyOf[1]
     * (Value): integer. The sum of earns and earn reversals, or zero if the sum is negative.
     * Format: int64. minimum: 0. previous_attributes.lifetime_points.anyOf[2] (Value): null.
     * previous_attributes.loyalty_account_id (Optional): string or null. The Flint ID of the
     * account. previous_attributes.loyalty_account_id.anyOf[1] (Value): string. The Flint ID of
     * the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". previous_attributes.loyalty_account_id.anyOf[2] (Value):
     * null. previous_attributes.loyalty_program_id (Optional): string or null. The Flint ID of the
     * program. previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The Flint ID of
     * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". previous_attributes.loyalty_program_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Stored
     * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.points_balance
     * (Optional): integer or null. The total points in the account, including reserved points. An
     * earn reversal can leave a negative balance. previous_attributes.points_balance.anyOf[1]
     * (Value): integer. The total points in the account, including reserved points. An earn
     * reversal can leave a negative balance. Format: int64.
     * previous_attributes.points_balance.anyOf[2] (Value): null.
     * previous_attributes.reserved_points (Optional): integer or null. Points held for payment in
     * progress. previous_attributes.reserved_points.anyOf[1] (Value): integer. Points held for
     * payment in progress. Format: int64. minimum: 0. previous_attributes.reserved_points.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. The account's
     * enrollment status. Value enum: "active", "inactive", "archived".
     * previous_attributes.status.anyOf[1] (Value): string. The account's enrollment status. Value
     * enum: "active", "inactive", "archived". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the account last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the account last changed.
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
         * archived_reason (Required): string or null. Why the account was archived. Null when the
         * account is still open. Value enum: "merchant", "customer_request", "customer_deleted",
         * null. available_points (Required): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * created_at (Required): string. When the resource was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". customer_id (Required): string. The Flint ID of the
         * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". enrolled_at (Required): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". last_activity_at
         * (Required): string or null. When the latest earn or redemption posted. Null when neither
         * has posted. Format: date-time. Example: "2026-08-02T16:00:00Z". lifetime_points
         * (Required): integer. The sum of earns and earn reversals, or zero if the sum is
         * negative. Format: int64. minimum: 0. loyalty_account_id (Required): string. The Flint ID
         * of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". loyalty_program_id (Required): string. The Flint ID of
         * the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". metadata (Required): {@link MetadataMap}. Stored
         * caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
         * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved
         * for Flint and are not returned. Writes follow the limits on MetadataInput and
         * MetadataPatchInput; maps written before those limits may not satisfy them.
         * points_balance (Required): integer. The total points in the account, including reserved
         * points. An earn reversal can leave a negative balance. Format: int64. reserved_points
         * (Required): integer. Points held for payment in progress. Format: int64. minimum: 0.
         * status (Required): string. The account's enrollment status. Value enum: "active",
         * "inactive", "archived". updated_at (Required): string. When the account last changed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required): integer.
         * Persisted version of this resource's owned state. Expanded resources and external
         * observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null.
             */
            "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. Format: int64. minimum: 0.
             */
            "available_points": number;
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
             * When this account joined the program. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "enrolled_at": string;
            /**
             * When the latest earn or redemption posted. Null when neither has posted. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "last_activity_at": string | null;
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. Format: int64.
             * minimum: 0.
             */
            "lifetime_points": number;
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
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. Format: int64.
             */
            "points_balance": number;
            /** Points held for payment in progress. Format: int64. minimum: 0. */
            "reserved_points": number;
            /** The account's enrollment status. Value enum: "active", "inactive", "archived". */
            "status": "active" | "inactive" | "archived" | (string & {});
            /**
             * When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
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
         * state, including synthetic test events. archived_reason (Optional): string or null. Why
         * the account was archived. Null when the account is still open. Value enum: "merchant",
         * "customer_request", "customer_deleted", null. archived_reason.anyOf[1] (Value): string.
         * Why the account was archived. Null when the account is still open. Value enum:
         * "merchant", "customer_request", "customer_deleted", null. archived_reason.anyOf[2]
         * (Value): null. available_points (Optional): integer or null. Spendable points. Subtract
         * reserved_points from points_balance and use zero if the result is negative.
         * available_points.anyOf[1] (Value): integer. Spendable points. Subtract reserved_points
         * from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
         * available_points.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * resource was created. created_at.anyOf[1] (Value): string. When the resource was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. customer_id (Optional): string or null. The Flint ID of the customer.
         * customer_id.anyOf[1] (Value): string. The Flint ID of the customer. pattern:
         * ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. enrolled_at (Optional): string or null. When this
         * account joined the program. enrolled_at.anyOf[1] (Value): string. When this account
         * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * enrolled_at.anyOf[2] (Value): null. last_activity_at (Optional): string or null. When
         * the latest earn or redemption posted. Null when neither has posted.
         * last_activity_at.anyOf[1] (Value): string. When the latest earn or redemption posted.
         * Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * last_activity_at.anyOf[2] (Value): null. lifetime_points (Optional): integer or null.
         * The sum of earns and earn reversals, or zero if the sum is negative.
         * lifetime_points.anyOf[1] (Value): integer. The sum of earns and earn reversals, or zero
         * if the sum is negative. Format: int64. minimum: 0. lifetime_points.anyOf[2] (Value):
         * null. loyalty_account_id (Optional): string or null. The Flint ID of the account.
         * loyalty_account_id.anyOf[1] (Value): string. The Flint ID of the account. pattern:
         * ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
         * loyalty_account_id.anyOf[2] (Value): null. loyalty_program_id (Optional): string or
         * null. The Flint ID of the program. loyalty_program_id.anyOf[1] (Value): string. The
         * Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
         * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". loyalty_program_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. points_balance (Optional): integer or
         * null. The total points in the account, including reserved points. An earn reversal can
         * leave a negative balance. points_balance.anyOf[1] (Value): integer. The total points in
         * the account, including reserved points. An earn reversal can leave a negative balance.
         * Format: int64. points_balance.anyOf[2] (Value): null. reserved_points (Optional):
         * integer or null. Points held for payment in progress. reserved_points.anyOf[1] (Value):
         * integer. Points held for payment in progress. Format: int64. minimum: 0.
         * reserved_points.anyOf[2] (Value): null. status (Optional): string or null. The account's
         * enrollment status. Value enum: "active", "inactive", "archived". status.anyOf[1]
         * (Value): string. The account's enrollment status. Value enum: "active", "inactive",
         * "archived". status.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the account last changed. updated_at.anyOf[1] (Value): string. When the account last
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
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null. anyOf[1] (Value): string.
             * Why the account was archived. Null when the account is still open. Value enum:
             * "merchant", "customer_request", "customer_deleted", null. anyOf[2] (Value): null.
             */
            "archived_reason"?: (("merchant" | "customer_request" | "customer_deleted" | null | (string & {})) | (null));
            /**
             * Spendable points. Subtract reserved_points from points_balance and use zero if the
             * result is negative. anyOf[1] (Value): integer. Spendable points. Subtract
             * reserved_points from points_balance and use zero if the result is negative. Format:
             * int64. minimum: 0. anyOf[2] (Value): null.
             */
            "available_points"?: ((number) | (null));
            /**
             * When the resource was created. anyOf[1] (Value): string. When the resource was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The Flint ID of the customer. anyOf[1] (Value): string. The Flint ID of the
             * customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When this account joined the program. anyOf[1] (Value): string. When this account
             * joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "enrolled_at"?: ((string) | (null));
            /**
             * When the latest earn or redemption posted. Null when neither has posted. anyOf[1]
             * (Value): string. When the latest earn or redemption posted. Null when neither has
             * posted. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "last_activity_at"?: ((string) | (null));
            /**
             * The sum of earns and earn reversals, or zero if the sum is negative. anyOf[1]
             * (Value): integer. The sum of earns and earn reversals, or zero if the sum is
             * negative. Format: int64. minimum: 0. anyOf[2] (Value): null.
             */
            "lifetime_points"?: ((number) | (null));
            /**
             * The Flint ID of the account. anyOf[1] (Value): string. The Flint ID of the account.
             * pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lya_01KEZF7C00RBTT7GJAWBT2GDH2". anyOf[2] (Value): null.
             */
            "loyalty_account_id"?: ((string) | (null));
            /**
             * The Flint ID of the program. anyOf[1] (Value): string. The Flint ID of the program.
             * pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
             * "lyp_01KEZF7C0083JRQXG1X4BTTXX3". anyOf[2] (Value): null.
             */
            "loyalty_program_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The total points in the account, including reserved points. An earn reversal can
             * leave a negative balance. anyOf[1] (Value): integer. The total points in the
             * account, including reserved points. An earn reversal can leave a negative balance.
             * Format: int64. anyOf[2] (Value): null.
             */
            "points_balance"?: ((number) | (null));
            /**
             * Points held for payment in progress. anyOf[1] (Value): integer. Points held for
             * payment in progress. Format: int64. minimum: 0. anyOf[2] (Value): null.
             */
            "reserved_points"?: ((number) | (null));
            /**
             * The account's enrollment status. Value enum: "active", "inactive", "archived".
             * anyOf[1] (Value): string. The account's enrollment status. Value enum: "active",
             * "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * When the account last changed. anyOf[1] (Value): string. When the account last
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
    /** Value enum: "loyalty_account.updated". */
    "event_type"?: "loyalty_account.updated";
});
export type LoyaltyAccountsCreateParams = (InputValue<CreateLoyaltyAccountRequestInput>)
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
export type LoyaltyAccountsDeleteParams = {
    /** Version last read by the caller. Format: uint64. minimum: 1. maximum: 9007199254740991. */
    "expected_version"?: InputValue<number>;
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
export type LoyaltyAccountsGetParams = DisputesAcceptParams;
export type LoyaltyAccountsListParams = {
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
     * Exact customer ID. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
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
export type LoyaltyAccountsUpdateParams = (UpdateLoyaltyAccountRequestInput)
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
/** An earning rule whose type determines what earns points. */
export type LoyaltyEarningRule = ((LoyaltySpendEarningRule)
    | (LoyaltyOrderEarningRule)
    | (LoyaltyItemEarningRule)
    | (LoyaltyEnrollmentEarningRule)
    | (Record<string, unknown>));
/** An earning rule whose type determines what earns points. */
export type LoyaltyEarningRuleCreateRequest = ((LoyaltySpendEarningRuleCreateRequest)
    | (LoyaltyOrderEarningRuleCreateRequest)
    | (LoyaltyItemEarningRuleCreateRequest)
    | (LoyaltyEnrollmentEarningRuleCreateRequest)
    | (Record<string, unknown>));
/** An earning rule whose type determines what earns points. */
export type LoyaltyEarningRuleCreateRequestInput = ((LoyaltySpendEarningRuleCreateRequestInput)
    | (LoyaltyOrderEarningRuleCreateRequestInput)
    | (LoyaltyItemEarningRuleCreateRequestInput)
    | (LoyaltyEnrollmentEarningRuleCreateRequestInput));
/** An earning rule whose type determines what earns points. */
export type LoyaltyEarningRulePreviousAttributes = (((LoyaltySpendEarningRulePreviousAttributes)
    | (LoyaltyOrderEarningRulePreviousAttributes)
    | (LoyaltyItemEarningRulePreviousAttributes)
    | (LoyaltyEnrollmentEarningRulePreviousAttributes)
    | (unknown)));
/** An earning rule whose type determines what earns points. */
export type LoyaltyEarningRuleUpdateRequest = ((LoyaltySpendEarningRuleUpdateRequest)
    | (LoyaltyOrderEarningRuleUpdateRequest)
    | (LoyaltyItemEarningRuleUpdateRequest)
    | (LoyaltyEnrollmentEarningRuleUpdateRequest)
    | (Record<string, unknown>));
/** An earning rule whose type determines what earns points. */
export type LoyaltyEarningRuleUpdateRequestInput = ((LoyaltySpendEarningRuleUpdateRequestInput)
    | (LoyaltyOrderEarningRuleUpdateRequestInput)
    | (LoyaltyItemEarningRuleUpdateRequestInput)
    | (LoyaltyEnrollmentEarningRuleUpdateRequestInput));
/** Replaced as a whole: send every schedule field you want to keep. minProperties: 1. */
export type LoyaltyEarningScheduleRequestInput = {
    /**
     * Time when the rule stops applying. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "ends_at"?: string | globalThis.Date;
    /**
     * Earliest time the rule applies. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "starts_at"?: string | globalThis.Date;
    /** IANA timezone used for display. minLength: 1. maxLength: 255. */
    "timezone"?: string;
};
/** The `enrollment` variant of `LoyaltyEarningRule`. */
export type LoyaltyEnrollmentEarningRule = {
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
    /** Selects how the rule earns points. Value enum: "enrollment". */
    "type": "enrollment" | (string & {});
};
/** The `enrollment` variant of `LoyaltyEarningRuleCreateInput`. */
export type LoyaltyEnrollmentEarningRuleCreateRequest = {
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
    /** Selects how the rule earns points. Value enum: "enrollment". */
    "type": "enrollment" | (string & {});
};
/** The `enrollment` variant of `LoyaltyEarningRuleCreateInput`. */
export type LoyaltyEnrollmentEarningRuleCreateRequestInput = {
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
    /** Selects how the rule earns points. Value enum: "enrollment". */
    "type": "enrollment";
};
export type LoyaltyEnrollmentEarningRulePreviousAttributes = {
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
     * Selects how the rule earns points. Value enum: "enrollment". anyOf[1] (Value): string.
     * Selects how the rule earns points. Value enum: "enrollment". anyOf[2] (Value): null.
     */
    "type"?: (("enrollment" | (string & {})) | (null));
};
/** The `enrollment` variant of `LoyaltyEarningRuleUpdateInput`. */
export type LoyaltyEnrollmentEarningRuleUpdateRequest = {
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
    /** Selects how the rule earns points. Value enum: "enrollment". */
    "type": "enrollment" | (string & {});
};
/** The `enrollment` variant of `LoyaltyEarningRuleUpdateInput`. */
export type LoyaltyEnrollmentEarningRuleUpdateRequestInput = {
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
    /** Selects how the rule earns points. Value enum: "enrollment". */
    "type": "enrollment";
};
/** The `item` variant of `LoyaltyEarningRule`. */
export type LoyaltyItemEarningRule = {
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
     * or line_item.categories. A rule group is an object with exactly one nonempty all (AND) or
     * any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid.
     * Omit the field for no rules, or send null where the field is clearable. Responses list rules
     * before nested groups. Under any, a nested group containing only one rule reads back as that
     * rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal
     * scope. These deterministic normalizations stabilize after one round trip.
     * matched_items.subtotal sums the line items matched by the line_item.* rules in the same all
     * group, including its nested groups.
     */
    "item_rules": PromotionRuleGroup;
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
    /** Selects how the rule earns points. Value enum: "item". */
    "type": "item" | (string & {});
};
/** The `item` variant of `LoyaltyEarningRuleCreateInput`. */
export type LoyaltyItemEarningRuleCreateRequest = {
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
     * or line_item.categories. A rule group is an object with exactly one nonempty all (AND) or
     * any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid.
     * Omit the field for no rules, or send null where the field is clearable. Responses list rules
     * before nested groups. Under any, a nested group containing only one rule reads back as that
     * rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal
     * scope. These deterministic normalizations stabilize after one round trip.
     * matched_items.subtotal sums the line items matched by the line_item.* rules in the same all
     * group, including its nested groups.
     */
    "item_rules": PromotionRuleGroupRequest;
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
    /** Selects how the rule earns points. Value enum: "item". */
    "type": "item" | (string & {});
};
/** The `item` variant of `LoyaltyEarningRuleCreateInput`. */
export type LoyaltyItemEarningRuleCreateRequestInput = {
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
     * or line_item.categories. A rule group is an object with exactly one nonempty all (AND) or
     * any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid.
     * Omit the field for no rules, or send null where the field is clearable. Responses list rules
     * before nested groups. Under any, a nested group containing only one rule reads back as that
     * rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal
     * scope. These deterministic normalizations stabilize after one round trip.
     * matched_items.subtotal sums the line items matched by the line_item.* rules in the same all
     * group, including its nested groups.
     */
    "item_rules": PromotionRuleGroupRequestInput;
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
    /** Selects how the rule earns points. Value enum: "item". */
    "type": "item";
};
export type LoyaltyItemEarningRulePreviousAttributes = {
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
     * or line_item.categories. anyOf[1] (Value): {@link PromotionRuleGroupPreviousAttributes}. A
     * rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
     * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no
     * rules, or send null where the field is clearable. Responses list rules before nested groups.
     * Under any, a nested group containing only one rule reads back as that rule. Under all,
     * nested groups keep their boundaries to preserve matched_items.subtotal scope. These
     * deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the
     * line items matched by the line_item.* rules in the same all group, including its nested
     * groups. anyOf[2] (Value): null.
     */
    "item_rules"?: ((PromotionRuleGroupPreviousAttributes) | (null) | (unknown));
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
     * Selects how the rule earns points. Value enum: "item". anyOf[1] (Value): string. Selects how
     * the rule earns points. Value enum: "item". anyOf[2] (Value): null.
     */
    "type"?: (("item" | (string & {})) | (null));
};
/** The `item` variant of `LoyaltyEarningRuleUpdateInput`. */
export type LoyaltyItemEarningRuleUpdateRequest = {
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
     * or line_item.categories. A rule group is an object with exactly one nonempty all (AND) or
     * any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid.
     * Omit the field for no rules, or send null where the field is clearable. Responses list rules
     * before nested groups. Under any, a nested group containing only one rule reads back as that
     * rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal
     * scope. These deterministic normalizations stabilize after one round trip.
     * matched_items.subtotal sums the line items matched by the line_item.* rules in the same all
     * group, including its nested groups.
     */
    "item_rules": PromotionRuleGroupRequest;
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
    /** Selects how the rule earns points. Value enum: "item". */
    "type": "item" | (string & {});
};
/** The `item` variant of `LoyaltyEarningRuleUpdateInput`. */
export type LoyaltyItemEarningRuleUpdateRequestInput = {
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
     * or line_item.categories. A rule group is an object with exactly one nonempty all (AND) or
     * any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid.
     * Omit the field for no rules, or send null where the field is clearable. Responses list rules
     * before nested groups. Under any, a nested group containing only one rule reads back as that
     * rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal
     * scope. These deterministic normalizations stabilize after one round trip.
     * matched_items.subtotal sums the line items matched by the line_item.* rules in the same all
     * group, including its nested groups.
     */
    "item_rules": PromotionRuleGroupRequestInput;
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
    /** Selects how the rule earns points. Value enum: "item". */
    "type": "item";
};
/** The `order` variant of `LoyaltyEarningRule`. */
export type LoyaltyOrderEarningRule = {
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
    /** Selects how the rule earns points. Value enum: "order". */
    "type": "order" | (string & {});
};
/** The `order` variant of `LoyaltyEarningRuleCreateInput`. */
export type LoyaltyOrderEarningRuleCreateRequest = {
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
    /** Selects how the rule earns points. Value enum: "order". */
    "type": "order" | (string & {});
};
/** The `order` variant of `LoyaltyEarningRuleCreateInput`. */
export type LoyaltyOrderEarningRuleCreateRequestInput = {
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
    /** Selects how the rule earns points. Value enum: "order". */
    "type": "order";
};
export type LoyaltyOrderEarningRulePreviousAttributes = {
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
     * Selects how the rule earns points. Value enum: "order". anyOf[1] (Value): string. Selects
     * how the rule earns points. Value enum: "order". anyOf[2] (Value): null.
     */
    "type"?: (("order" | (string & {})) | (null));
};
/** The `order` variant of `LoyaltyEarningRuleUpdateInput`. */
export type LoyaltyOrderEarningRuleUpdateRequest = {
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
    /** Selects how the rule earns points. Value enum: "order". */
    "type": "order" | (string & {});
};
/** The `order` variant of `LoyaltyEarningRuleUpdateInput`. */
export type LoyaltyOrderEarningRuleUpdateRequestInput = {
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
    /** Selects how the rule earns points. Value enum: "order". */
    "type": "order";
};
/** The singular and plural names buyers see for program points. */
export type LoyaltyPointsName = {
    /** What multiple points are called. minLength: 1. maxLength: 32. */
    "plural": string;
    /** What one point is called. minLength: 1. maxLength: 32. */
    "singular": string;
};
export type LoyaltyPointsNamePreviousAttributes = {
    /**
     * What multiple points are called. anyOf[1] (Value): string. What multiple points are called.
     * minLength: 1. maxLength: 32. anyOf[2] (Value): null.
     */
    "plural"?: ((string) | (null));
    /**
     * What one point is called. anyOf[1] (Value): string. What one point is called. minLength: 1.
     * maxLength: 32. anyOf[2] (Value): null.
     */
    "singular"?: ((string) | (null));
};
/** The two names buyers will see for one point and for multiple points. */
export type LoyaltyPointsNameRequestInput = {
    /**
     * What multiple points are called. Surrounding whitespace is trimmed before length validation.
     * A supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 32.
     */
    "plural": string;
    /**
     * What one point is called. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 32.
     */
    "singular": string;
};
/** The merchant environment's rules and settings for earning and redeeming points. */
export type LoyaltyProgram = {
    /** Automatically enrolls an eligible customer on their first paid order. */
    "automatic_enrollment_enabled": boolean;
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Controls new order earning decisions. Existing earned points can still be taken back after
     * refunds.
     */
    "earning_enabled": boolean;
    /**
     * Owned members of the program. The rules add together and are returned in ID order. The order
     * you send them in has no effect. maxItems: 20. [] (Value): {@link LoyaltyEarningRule}. An
     * earning rule whose type determines what earns points.
     */
    "earning_rules": Array<LoyaltyEarningRule>;
    /**
     * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     */
    "loyalty_program_id": string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /** Name of the program shown to buyers. minLength: 1. maxLength: 255. */
    "name": string;
    /**
     * The singular and plural names of the program's points. The singular and plural names buyers
     * see for program points.
     */
    "points_name": LoyaltyPointsName;
    /** Allows new reward applications while the program is active. */
    "redemption_enabled": boolean;
    /**
     * Whether the program is active, paused, or archived. Value enum: "active", "inactive",
     * "archived".
     */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
