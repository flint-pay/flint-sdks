import type { BuyerTicket } from './types-4.js';
import type { ResponseMeta } from './types-68.js';
import type { MoneyValue, MoneyValueInput, Order } from './types-49.js';
import type { TipPaymentIntentAllocation } from './types-81.js';
import type { TipValueSettlementAllocation } from './types-82.js';
import type { ContextSummary } from './types-8.js';
import type { DeliveryWindowRequest, DeliveryWindowRequestInput } from './types-26.js';
import type { AcceptFulfillmentRequestInput, ApplyInventoryCountRequestInput } from './types-0.js';
import type { InventoryProvenanceRequest, InventoryProvenanceRequestInput } from './types-35.js';
import type { OrderEdit } from './types-50.js';
import type { PayOrderResponse } from './types-55.js';
import type { GetReturnDispositionResponse, GetReturnResponse, GetReturnResolutionResponse, GiftCard } from './types-30.js';
import type {
    ReadinessAction,
    ReadinessRequirements,
    ReadinessActionPreviousAttributes,
    ReadinessRequirementsPreviousAttributes
} from './types-65.js';
import type { PlatformFeeRequest, PlatformFeeRequestInput } from './types-61.js';
import type { SplitReversalRequest } from './types-75.js';
import type { GiftCardTransaction } from './types-32.js';
/** Event details captured when the ticket's order was placed. */
export type BuyerTicketEvent = {
    /** Where the event takes place. */
    "location"?: string;
    /** Event name when the order was placed. */
    "name": string;
    /**
     * When the event starts. RFC 3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "starts_at"?: string;
    /** IANA time zone Flint shows the event in. */
    "timezone"?: string;
};
/** A page of `BuyerTicket` objects. */
export type BuyerTicketListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerTicket}. One of the buyer's event tickets, with the admission code its QR code holds.
     */
    "data": Array<BuyerTicket>;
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
 * A tip on a buyer's order, with its requested, effective, settled, and refunded amounts and how
 * it was allocated to payments.
 */
export type BuyerTip = {
    /**
     * Fixed tip amount, when the tip is set as an amount. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValue;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Optional description that stays on the tip for your reporting. */
    "description"?: string;
    /**
     * The tip amount the order collects. For a percent tip, the resolved amount. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "effective_amount_money": MoneyValue;
    /** Optional name that stays on the tip for your reporting. */
    "name"?: string;
    /** ID of the tip, prefixed `tip_`. Example: "tip_01KEZF7C00JRPYP11RTMB97MYH". */
    "order_tip_id": string;
    /**
     * How much of the tip each payment intent paid, one entry per payment intent. Flint adds an
     * entry when it records that payment's tip on the order. [] (Value): {@link
     * TipPaymentIntentAllocation}. The part of a tip paid through one payment intent.
     */
    "payment_intent_allocations": Array<TipPaymentIntentAllocation>;
    /**
     * Tip percentage in percentage points, such as `18` for 18%, when the tip is set as a percent.
     * multipleOf: 0.0001.
     */
    "percent"?: number;
    /**
     * How much of the tip has been refunded. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "refunded_money": MoneyValue;
    /**
     * How much of the tip has been paid. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "settled_amount_money": MoneyValue;
    /**
     * Whether the tip is awaiting payment, paid in full, refunded in part or in full, or canceled
     * before collection. Value enum: "requested", "paid", "partially_refunded", "refunded",
     * "canceled".
     */
    "status": "requested" | "paid" | "partially_refunded" | "refunded" | "canceled" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * How much of the tip gift cards paid, one entry per gift card redemption that included tip
     * money. Empty when no gift card paid any of the tip. [] (Value): {@link
     * TipValueSettlementAllocation}. The part of a tip paid through one value settlement.
     */
    "value_settlement_allocations": Array<TipValueSettlementAllocation>;
};
/** The request body for: List authorized CLI contexts. */
export type CLIContextsRequest = ({
    /**
     * The public client ID, always `flint-cli`. The client has no secret: a client_secret field or
     * an Authorization header returns invalid_client. Example: "flint-cli". Value enum:
     * "flint-cli".
     */
    "client_id": "flint-cli" | (string & {});
    /**
     * The session's current refresh token. This request reads the session and doesn't rotate the
     * token. An unknown, expired, or revoked token returns invalid_grant.
     */
    "refresh_token": string;
});
/** The request body for: List authorized CLI contexts. */
export type CLIContextsRequestInput = ({
    /**
     * The public client ID, always `flint-cli`. The client has no secret: a client_secret field or
     * an Authorization header returns invalid_client. Example: "flint-cli". Value enum:
     * "flint-cli".
     */
    "client_id": "flint-cli";
    /**
     * The session's current refresh token. This request reads the session and doesn't rotate the
     * token. An unknown, expired, or revoked token returns invalid_grant.
     */
    "refresh_token": string;
})
    & ({
    "client_secret"?: never;
});
/** The response for: List authorized CLI contexts. */
export type CLIContextsResponse = {
    /**
     * The contexts the user can use in this session, each a merchant and environment they
     * approved. Contexts that were removed or that the user can no longer access are left out. At
     * most 100. maxItems: 100. [] (Value): {@link ContextSummary}. A context the CLI is authorized
     * to use: a sandbox or live account, with its ID, merchant ID, and name.
     */
    "contexts": Array<ContextSummary>;
    /**
     * ID of the CLI session that holds these contexts. Token responses for the session carry the
     * same ID. Example:
     * "session_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa".
     */
    "oauth_session_id": string;
};
/** The request body for: Start CLI browser login. */
export type CLIDeviceRequest = ({
    /**
     * The public client ID, always `flint-cli`. The client has no secret: a client_secret field or
     * an Authorization header returns invalid_client. Example: "flint-cli". Value enum:
     * "flint-cli".
     */
    "client_id": "flint-cli" | (string & {});
    /**
     * Optional compatibility field for the computer name sent by released Flint CLI versions.
     * Accepted and ignored.
     */
    "device_name"?: string;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id"?: string;
    /** Environment used for this resource or request. Value enum: "test", "live". */
    "mode"?: "test" | "live" | (string & {});
    /**
     * Optional compatibility field for the operating system sent by released Flint CLI versions.
     * Accepted and ignored.
     */
    "platform"?: string;
    /** ID of the sandbox this resource belongs to. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0". */
    "sandbox_id"?: string;
    /**
     * Required space-separated public API scope names. Only requested scopes approved in the
     * browser are granted. Request the scopes the CLI needs from x-flint-cli-allowed-scopes.
     * Unsupported scopes return invalid_scope. minLength: 1.
     */
    "scope": string;
    /**
     * Creates a session with selectable merchant and environment contexts. Defaults to contexts
     * when omitted. Default: "contexts". Value enum: "contexts".
     */
    "session_mode"?: "contexts" | (string & {});
});
/** The request body for: Start CLI browser login. */
export type CLIDeviceRequestInput = ({
    /**
     * The public client ID, always `flint-cli`. The client has no secret: a client_secret field or
     * an Authorization header returns invalid_client. Example: "flint-cli". Value enum:
     * "flint-cli".
     */
    "client_id": "flint-cli";
    /**
     * Optional compatibility field for the computer name sent by released Flint CLI versions.
     * Accepted and ignored.
     */
    "device_name"?: string;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id"?: string;
    /** Environment used for this resource or request. Value enum: "test", "live". */
    "mode"?: "test" | "live";
    /**
     * Optional compatibility field for the operating system sent by released Flint CLI versions.
     * Accepted and ignored.
     */
    "platform"?: string;
    /** ID of the sandbox this resource belongs to. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0". */
    "sandbox_id"?: string;
    /**
     * Required space-separated public API scope names. Only requested scopes approved in the
     * browser are granted. Request the scopes the CLI needs from x-flint-cli-allowed-scopes.
     * Unsupported scopes return invalid_scope. minLength: 1.
     */
    "scope": string;
    /**
     * Creates a session with selectable merchant and environment contexts. Defaults to contexts
     * when omitted. Default: "contexts". Value enum: "contexts".
     */
    "session_mode"?: "contexts";
})
    & ({
    "client_secret"?: never;
});
/** The response for: Review CLI session consent; Start CLI browser login. */
export type CLIDeviceResponse = {
    /**
     * Secret code the CLI sends to the token endpoint with the device_code grant to collect the
     * tokens once the user approves. It stops working after expires_in seconds. minLength: 1.
     * maxLength: 4096.
     */
    "device_code": string;
    /**
     * Seconds until device_code and user_code expire. Flint issues 600, which is 10 minutes.
     * minimum: 1. maximum: 1800.
     */
    "expires_in": number;
    /**
     * Minimum seconds between the CLI's polls of the token endpoint. Flint issues 5. Polling
     * faster returns slow_down and adds five seconds to the interval. minimum: 1. maximum: 60.
     */
    "interval": number;
    /**
     * Short code, such as `ABCD-EFGH`, that the user checks against the browser approval page. It
     * stops working after expires_in seconds. minLength: 4. maxLength: 32. pattern: ^[!-~]+$.
     */
    "user_code": string;
    /** The page where the user enters user_code and approves or denies the login. */
    "verification_uri": string;
    /**
     * The verification_uri with user_code already filled in, for opening directly or showing as a
     * QR code.
     */
    "verification_uri_complete": string;
};
/** Non-secret metadata for the calling credential, selected by auth_type. */
export type CLILoginAuthContext = ({
    /**
     * Access level; scoped tokens always have restricted access. Value enum: "full", "read_only",
     * "restricted".
     */
    "access": "full" | "read_only" | "restricted" | (string & {});
    /** Credential type that selects this object's fields. Value enum: "cli_login". */
    "auth_type": "cli_login" | (string & {});
    /**
     * ID of the selected CLI context. Example:
     * "ctx_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb".
     */
    "context_id": string;
    /** Merchant the credential acts for. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /** Whether the credential acts in test or live mode. Value enum: "test", "live". */
    "mode": "test" | "live" | (string & {});
    /** Name of the key, CLI context, or workload identity. */
    "name": string;
    /**
     * ID of the authorization grant backing the CLI login or assistant connection. Example:
     * "clg_01KEZF7C00F8Q8XM1TZ6Y1GB31".
     */
    "oauth_grant_id": string;
    /**
     * Stable ID of the CLI session or assistant connection. It matches oauth_session_id in the
     * token response. Example:
     * "session_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa".
     */
    "oauth_session_id": string;
    /**
     * Sandbox the credential is bound to, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "sandbox_id"?: string;
    /**
     * Current granted API scopes, resolved at request time for full and read_only keys. []
     * (Value): string.
     */
    "scopes": Array<string>;
    /** User the session acts for. Example: "usr_01KEZF7C00YC8757ZYP9727JM0". */
    "user_id": string;
})
    & ({
    /** Value enum: "restricted". */
    "access"?: unknown;
});
/** The request body for: Review CLI session consent. */
export type CLIReauthorizeRequest = ({
    /**
     * The public client ID, always `flint-cli`. The client has no secret: a client_secret field or
     * an Authorization header returns invalid_client. Example: "flint-cli". Value enum:
     * "flint-cli".
     */
    "client_id": "flint-cli" | (string & {});
    /**
     * ID of one of the session's contexts, from the `id` of an entry in the contexts list. An ID
     * that isn't in the session returns invalid_context. Required with scope_mode. minLength: 1.
     * Example: "ctx_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb".
     */
    "context_id"?: string;
    /**
     * Optional compatibility field for the computer name sent by released Flint CLI versions.
     * Accepted and ignored.
     */
    "device_name"?: string;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id"?: string;
    /** Environment used for this resource or request. Value enum: "test", "live". */
    "mode"?: "test" | "live" | (string & {});
    /**
     * Optional compatibility field for the operating system sent by released Flint CLI versions.
     * Accepted and ignored.
     */
    "platform"?: string;
    /**
     * The session's current refresh token. This request reads the session and doesn't rotate the
     * token. An unknown, expired, or revoked token returns invalid_grant.
     */
    "refresh_token": string;
    /** ID of the sandbox this resource belongs to. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0". */
    "sandbox_id"?: string;
    /**
     * Required space-separated public API scope names. Only requested scopes approved in the
     * browser are granted. Request the scopes the CLI needs from x-flint-cli-allowed-scopes.
     * Unsupported scopes return invalid_scope. minLength: 1.
     */
    "scope": string;
    /**
     * Set to `additive` to ask for more scopes in the one context named by context_id. The
     * approved scopes are added to the scopes the context already has, and the session's other
     * contexts are kept. Set to `preserve` to review every context starting from its current
     * permissions; scopes can be retained only in the same active context. Requires context_id.
     * Value enum: "additive", "preserve".
     */
    "scope_mode"?: "additive" | "preserve" | (string & {});
    /**
     * Required, and must be `contexts`. Unless scope_mode is `additive`, the contexts the user
     * approves become the session's contexts: any other context is removed and its tokens stop
     * working. Value enum: "contexts".
     */
    "session_mode": "contexts" | (string & {});
});
/** The request body for: Review CLI session consent. */
export type CLIReauthorizeRequestInput = ({
    /**
     * The public client ID, always `flint-cli`. The client has no secret: a client_secret field or
     * an Authorization header returns invalid_client. Example: "flint-cli". Value enum:
     * "flint-cli".
     */
    "client_id": "flint-cli";
    /**
     * ID of one of the session's contexts, from the `id` of an entry in the contexts list. An ID
     * that isn't in the session returns invalid_context. Required with scope_mode. minLength: 1.
     * Example: "ctx_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb".
     */
    "context_id"?: string;
    /**
     * Optional compatibility field for the computer name sent by released Flint CLI versions.
     * Accepted and ignored.
     */
    "device_name"?: string;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id"?: string;
    /** Environment used for this resource or request. Value enum: "test", "live". */
    "mode"?: "test" | "live";
    /**
     * Optional compatibility field for the operating system sent by released Flint CLI versions.
     * Accepted and ignored.
     */
    "platform"?: string;
    /**
     * The session's current refresh token. This request reads the session and doesn't rotate the
     * token. An unknown, expired, or revoked token returns invalid_grant.
     */
    "refresh_token": string;
    /** ID of the sandbox this resource belongs to. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0". */
    "sandbox_id"?: string;
    /**
     * Required space-separated public API scope names. Only requested scopes approved in the
     * browser are granted. Request the scopes the CLI needs from x-flint-cli-allowed-scopes.
     * Unsupported scopes return invalid_scope. minLength: 1.
     */
    "scope": string;
    /**
     * Set to `additive` to ask for more scopes in the one context named by context_id. The
     * approved scopes are added to the scopes the context already has, and the session's other
     * contexts are kept. Set to `preserve` to review every context starting from its current
     * permissions; scopes can be retained only in the same active context. Requires context_id.
     * Value enum: "additive", "preserve".
     */
    "scope_mode"?: "additive" | "preserve";
    /**
     * Required, and must be `contexts`. Unless scope_mode is `additive`, the contexts the user
     * approves become the session's contexts: any other context is removed and its tokens stop
     * working. Value enum: "contexts".
     */
    "session_mode": "contexts";
})
    & ({
    "client_secret"?: never;
});
/**
 * The rate result you supply for one delivery method and choice group when creating a delivery
 * quote with caller-supplied pricing.
 */
export type CallerSuppliedDeliveryMethodResultRequest = {
    /**
     * Choice group the outcome is for. minLength: 1. Example: "dcgrp_01KEZF7C00KYKJQ897HWM86AT8".
     */
    "delivery_choice_group_id": string;
    /**
     * Revision of the delivery method the outcome is for. minLength: 1. Example:
     * "dmetr_01KEZF7C001ZF9D92DY1G51GV9".
     */
    "delivery_method_revision_id": string;
    /**
     * Rate your integration supplies for this method and choice group. Your outcome for a
     * caller-priced delivery method, selected by `type`: available with a price and windows,
     * unavailable with a reason, or cannot calculate.
     */
    "outcome": CallerSuppliedDeliveryOutcomeRequest;
};
/**
 * The rate result you supply for one delivery method and choice group when creating a delivery
 * quote with caller-supplied pricing.
 */
export type CallerSuppliedDeliveryMethodResultRequestInput = {
    /**
     * Choice group the outcome is for. minLength: 1. Example: "dcgrp_01KEZF7C00KYKJQ897HWM86AT8".
     */
    "delivery_choice_group_id": string;
    /**
     * Revision of the delivery method the outcome is for. minLength: 1. Example:
     * "dmetr_01KEZF7C001ZF9D92DY1G51GV9".
     */
    "delivery_method_revision_id": string;
    /**
     * Rate your integration supplies for this method and choice group. Your outcome for a
     * caller-priced delivery method, selected by `type`: available with a price and windows,
     * unavailable with a reason, or cannot calculate.
     */
    "outcome": CallerSuppliedDeliveryOutcomeRequestInput;
};
/**
 * Your outcome for a caller-priced delivery method, selected by `type`: available with a price and
 * windows, unavailable with a reason, or cannot calculate.
 */
export type CallerSuppliedDeliveryOutcomeRequest = ({
    /**
     * Price of the delivery. Send it with type `available`. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValue;
    /**
     * Last moment this rate can be offered in the quote. It must be later than the evaluation time
     * plus the method's minimum_option_lifetime_seconds and no later than the quote's expires_at.
     * Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at"?: string;
    /**
     * Why Flint could not calculate the method and the action that can make calculation succeed. -
     * `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after
     * the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it
     * matches the documented response schema, then retry. - `pricing_failure`: Fix the method
     * pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method
     * schedule, timezone, or requested window, then retry. - `geography_failure`: Fix the
     * destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix
     * inventory routing or origin assignment, then retry. - `address_verification_failed`: Correct
     * the address fields rejected by verification, then retry. - `address_could_not_be_verified`:
     * Confirm or correct the address, or retry when address verification is available. Value enum:
     * "dependency_failure", "timeout", "malformed_response", "pricing_failure",
     * "schedule_failure", "geography_failure", "routing_failure", "address_verification_failed",
     * "address_could_not_be_verified".
     */
    "failure_category"?: "dependency_failure"
        | "timeout"
        | "malformed_response"
        | "pricing_failure"
        | "schedule_failure"
        | "geography_failure"
        | "routing_failure"
        | "address_verification_failed"
        | "address_could_not_be_verified"
        | (string & {});
    /**
     * Your private reference for this rate, up to 500 characters, with no leading or trailing
     * spaces. Flint stores it with the buyer's selection and never shows it to buyers. minLength:
     * 1. maxLength: 500.
     */
    "merchant_reference"?: string;
    /**
     * Delivery windows the buyer can choose from. Send either `offered_windows` or both
     * `window_start_at` and `window_end_at` with type `available`. [] (Value): {@link
     * DeliveryWindowRequest}. A delivery window you supply in a caller-supplied delivery outcome,
     * with its time range, price, and the last moment a buyer can choose it.
     */
    "offered_windows"?: Array<DeliveryWindowRequest>;
    /** Whether trying again later can succeed. Send it with type `cannot_calculate`. */
    "retryable"?: boolean;
    /**
     * Last moment a delivery selection can lock this rate for payment. It must be at or after
     * expires_at. Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "selection_guarantee_expires_at"?: string;
    /** Buyer-visible service level of the rate. Send it with type `available`. minLength: 1. */
    "service_level"?: string;
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "available", "unavailable", "cannot_calculate".
     */
    "type": "available" | "unavailable" | "cannot_calculate" | (string & {});
    /**
     * Why the method is unavailable and the action that can make it eligible. -
     * `destination_not_served`: Use a destination covered by this method or choose another method.
     * - `pickup_unavailable`: Choose an available pickup method or location. -
     * `no_window_available`: Choose another offered window or a method with availability for the
     * requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the
     * relevant buyer facts or method eligibility rule. - `pricing_unavailable`: Add or activate a
     * matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The
     * origin or pickup location cannot supply the requested inventory. Reduce the quantity,
     * replenish inventory, or choose another origin or method. Value enum:
     * "destination_not_served", "pickup_unavailable", "no_window_available",
     * "eligibility_no_match", "pricing_unavailable", "inventory_unavailable".
     */
    "unavailable_reason"?: "destination_not_served"
        | "pickup_unavailable"
        | "no_window_available"
        | "eligibility_no_match"
        | "pricing_unavailable"
        | "inventory_unavailable"
        | (string & {});
    /**
     * End of the delivery window for this rate. When present, send it with window_start_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_end_at"?: string;
    /**
     * Start of the delivery window for this rate. When present, send it with window_end_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_start_at"?: string;
})
    & ((Exclude<CallerSuppliedDeliveryOutcomeRequestAvailable & object, readonly unknown[]>)
    | (Exclude<CallerSuppliedDeliveryOutcomeRequestUnavailable & object, readonly unknown[]>)
    | (Exclude<CallerSuppliedDeliveryOutcomeRequestCannotCalculate & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** The `available` variant of `CallerSuppliedDeliveryOutcomeRequest`. */
export type CallerSuppliedDeliveryOutcomeRequestAvailable = ({
    /**
     * Price of the delivery. Send it with type `available`. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Last moment this rate can be offered in the quote. It must be later than the evaluation time
     * plus the method's minimum_option_lifetime_seconds and no later than the quote's expires_at.
     * Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string;
    /**
     * Your private reference for this rate, up to 500 characters, with no leading or trailing
     * spaces. Flint stores it with the buyer's selection and never shows it to buyers. minLength:
     * 1. maxLength: 500.
     */
    "merchant_reference"?: string;
    /**
     * Delivery windows the buyer can choose from. Send either `offered_windows` or both
     * `window_start_at` and `window_end_at` with type `available`. [] (Value): {@link
     * DeliveryWindowRequest}. A delivery window you supply in a caller-supplied delivery outcome,
     * with its time range, price, and the last moment a buyer can choose it.
     */
    "offered_windows"?: Array<DeliveryWindowRequest>;
    /**
     * Last moment a delivery selection can lock this rate for payment. It must be at or after
     * expires_at. Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "selection_guarantee_expires_at": string;
    /** Buyer-visible service level of the rate. Send it with type `available`. minLength: 1. */
    "service_level"?: string;
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "available".
     */
    "type": "available" | (string & {});
    /**
     * End of the delivery window for this rate. When present, send it with window_start_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_end_at"?: string;
    /**
     * Start of the delivery window for this rate. When present, send it with window_end_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_start_at"?: string;
})
    & (({
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "available".
     */
    "type": "available" | (string & {});
    /**
     * Price of the delivery. Send it with type `available`. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Last moment this rate can be offered in the quote. It must be later than the evaluation time
     * plus the method's minimum_option_lifetime_seconds and no later than the quote's expires_at.
     * Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string;
    /**
     * Last moment a delivery selection can lock this rate for payment. It must be at or after
     * expires_at. Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "selection_guarantee_expires_at": string;
})
    & (({
    /**
     * Start of the delivery window for this rate. When present, send it with window_end_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_start_at": string;
    /**
     * End of the delivery window for this rate. When present, send it with window_start_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_end_at": string;
})
    | ({
    /**
     * Delivery windows the buyer can choose from. Send either `offered_windows` or both
     * `window_start_at` and `window_end_at` with type `available`. minItems: 1.
     */
    "offered_windows": unknown;
})
    | (Record<string, unknown>)));
/** The `available` variant of `CallerSuppliedDeliveryOutcomeRequest`. */
export type CallerSuppliedDeliveryOutcomeRequestAvailableInput = ({
    /**
     * Price of the delivery. Send it with type `available`. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValueInput;
    /**
     * Last moment this rate can be offered in the quote. It must be later than the evaluation time
     * plus the method's minimum_option_lifetime_seconds and no later than the quote's expires_at.
     * Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string | globalThis.Date;
    /**
     * Your private reference for this rate, up to 500 characters, with no leading or trailing
     * spaces. Flint stores it with the buyer's selection and never shows it to buyers. minLength:
     * 1. maxLength: 500.
     */
    "merchant_reference"?: string;
    /**
     * Delivery windows the buyer can choose from. Send either `offered_windows` or both
     * `window_start_at` and `window_end_at` with type `available`. [] (Value): {@link
     * DeliveryWindowRequestInput}. A delivery window you supply in a caller-supplied delivery
     * outcome, with its time range, price, and the last moment a buyer can choose it.
     */
    "offered_windows"?: Array<DeliveryWindowRequestInput>;
    /**
     * Last moment a delivery selection can lock this rate for payment. It must be at or after
     * expires_at. Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "selection_guarantee_expires_at": string | globalThis.Date;
    /** Buyer-visible service level of the rate. Send it with type `available`. minLength: 1. */
    "service_level"?: string;
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "available".
     */
    "type": "available";
    /**
     * End of the delivery window for this rate. When present, send it with window_start_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_end_at"?: string | globalThis.Date;
    /**
     * Start of the delivery window for this rate. When present, send it with window_end_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_start_at"?: string | globalThis.Date;
})
    & (({
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "available".
     */
    "type": "available";
    /**
     * Price of the delivery. Send it with type `available`. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValueInput;
    /**
     * Last moment this rate can be offered in the quote. It must be later than the evaluation time
     * plus the method's minimum_option_lifetime_seconds and no later than the quote's expires_at.
     * Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string | globalThis.Date;
    /**
     * Last moment a delivery selection can lock this rate for payment. It must be at or after
     * expires_at. Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "selection_guarantee_expires_at": string | globalThis.Date;
})
    & (({
    /**
     * Start of the delivery window for this rate. When present, send it with window_end_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_start_at": string | globalThis.Date;
    /**
     * End of the delivery window for this rate. When present, send it with window_start_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_end_at": string | globalThis.Date;
})
    | ({
    /**
     * Delivery windows the buyer can choose from. Send either `offered_windows` or both
     * `window_start_at` and `window_end_at` with type `available`. minItems: 1.
     */
    "offered_windows": unknown;
}))
    & (({
    "unavailable_reason"?: never;
})
    & ({
    "failure_category"?: never;
})
    & ({
    "retryable"?: never;
})));
/** The `cannot_calculate` variant of `CallerSuppliedDeliveryOutcomeRequest`. */
export type CallerSuppliedDeliveryOutcomeRequestCannotCalculate = ({
    /**
     * Why Flint could not calculate the method and the action that can make calculation succeed. -
     * `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after
     * the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it
     * matches the documented response schema, then retry. - `pricing_failure`: Fix the method
     * pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method
     * schedule, timezone, or requested window, then retry. - `geography_failure`: Fix the
     * destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix
     * inventory routing or origin assignment, then retry. - `address_verification_failed`: Correct
     * the address fields rejected by verification, then retry. - `address_could_not_be_verified`:
     * Confirm or correct the address, or retry when address verification is available. Value enum:
     * "dependency_failure", "timeout", "malformed_response", "pricing_failure",
     * "schedule_failure", "geography_failure", "routing_failure", "address_verification_failed",
     * "address_could_not_be_verified".
     */
    "failure_category": "dependency_failure"
        | "timeout"
        | "malformed_response"
        | "pricing_failure"
        | "schedule_failure"
        | "geography_failure"
        | "routing_failure"
        | "address_verification_failed"
        | "address_could_not_be_verified"
        | (string & {});
    /**
     * Your private reference for this rate, up to 500 characters, with no leading or trailing
     * spaces. Flint stores it with the buyer's selection and never shows it to buyers. minLength:
     * 1. maxLength: 500.
     */
    "merchant_reference"?: string;
    /** Whether trying again later can succeed. Send it with type `cannot_calculate`. */
    "retryable": boolean;
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "cannot_calculate".
     */
    "type": "cannot_calculate" | (string & {});
})
    & (({
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "cannot_calculate".
     */
    "type": "cannot_calculate" | (string & {});
    /**
     * Why Flint could not calculate the method and the action that can make calculation succeed. -
     * `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after
     * the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it
     * matches the documented response schema, then retry. - `pricing_failure`: Fix the method
     * pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method
     * schedule, timezone, or requested window, then retry. - `geography_failure`: Fix the
     * destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix
     * inventory routing or origin assignment, then retry. - `address_verification_failed`: Correct
     * the address fields rejected by verification, then retry. - `address_could_not_be_verified`:
     * Confirm or correct the address, or retry when address verification is available. Value enum:
     * "dependency_failure", "timeout", "malformed_response", "pricing_failure",
     * "schedule_failure", "geography_failure", "routing_failure", "address_verification_failed",
     * "address_could_not_be_verified".
     */
    "failure_category": "dependency_failure"
        | "timeout"
        | "malformed_response"
        | "pricing_failure"
        | "schedule_failure"
        | "geography_failure"
        | "routing_failure"
        | "address_verification_failed"
        | "address_could_not_be_verified"
        | (string & {});
    /** Whether trying again later can succeed. Send it with type `cannot_calculate`. */
    "retryable": boolean;
}));
/** The `cannot_calculate` variant of `CallerSuppliedDeliveryOutcomeRequest`. */
export type CallerSuppliedDeliveryOutcomeRequestCannotCalculateInput = ({
    /**
     * Why Flint could not calculate the method and the action that can make calculation succeed. -
     * `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after
     * the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it
     * matches the documented response schema, then retry. - `pricing_failure`: Fix the method
     * pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method
     * schedule, timezone, or requested window, then retry. - `geography_failure`: Fix the
     * destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix
     * inventory routing or origin assignment, then retry. - `address_verification_failed`: Correct
     * the address fields rejected by verification, then retry. - `address_could_not_be_verified`:
     * Confirm or correct the address, or retry when address verification is available. Value enum:
     * "dependency_failure", "timeout", "malformed_response", "pricing_failure",
     * "schedule_failure", "geography_failure", "routing_failure", "address_verification_failed",
     * "address_could_not_be_verified".
     */
    "failure_category": "dependency_failure"
        | "timeout"
        | "malformed_response"
        | "pricing_failure"
        | "schedule_failure"
        | "geography_failure"
        | "routing_failure"
        | "address_verification_failed"
        | "address_could_not_be_verified";
    /**
     * Your private reference for this rate, up to 500 characters, with no leading or trailing
     * spaces. Flint stores it with the buyer's selection and never shows it to buyers. minLength:
     * 1. maxLength: 500.
     */
    "merchant_reference"?: string;
    /** Whether trying again later can succeed. Send it with type `cannot_calculate`. */
    "retryable": boolean;
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "cannot_calculate".
     */
    "type": "cannot_calculate";
})
    & (({
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "cannot_calculate".
     */
    "type": "cannot_calculate";
    /**
     * Why Flint could not calculate the method and the action that can make calculation succeed. -
     * `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after
     * the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it
     * matches the documented response schema, then retry. - `pricing_failure`: Fix the method
     * pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method
     * schedule, timezone, or requested window, then retry. - `geography_failure`: Fix the
     * destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix
     * inventory routing or origin assignment, then retry. - `address_verification_failed`: Correct
     * the address fields rejected by verification, then retry. - `address_could_not_be_verified`:
     * Confirm or correct the address, or retry when address verification is available. Value enum:
     * "dependency_failure", "timeout", "malformed_response", "pricing_failure",
     * "schedule_failure", "geography_failure", "routing_failure", "address_verification_failed",
     * "address_could_not_be_verified".
     */
    "failure_category": "dependency_failure"
        | "timeout"
        | "malformed_response"
        | "pricing_failure"
        | "schedule_failure"
        | "geography_failure"
        | "routing_failure"
        | "address_verification_failed"
        | "address_could_not_be_verified";
    /** Whether trying again later can succeed. Send it with type `cannot_calculate`. */
    "retryable": boolean;
})
    & (({
    "amount_money"?: never;
})
    & ({
    "expires_at"?: never;
})
    & ({
    "selection_guarantee_expires_at"?: never;
})
    & ({
    "window_start_at"?: never;
})
    & ({
    "window_end_at"?: never;
})
    & ({
    "offered_windows"?: never;
})
    & ({
    "service_level"?: never;
})
    & ({
    "unavailable_reason"?: never;
})));
/**
 * Your outcome for a caller-priced delivery method, selected by `type`: available with a price and
 * windows, unavailable with a reason, or cannot calculate.
 */
export type CallerSuppliedDeliveryOutcomeRequestInput = ({
    /**
     * Price of the delivery. Send it with type `available`. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValueInput;
    /**
     * Last moment this rate can be offered in the quote. It must be later than the evaluation time
     * plus the method's minimum_option_lifetime_seconds and no later than the quote's expires_at.
     * Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at"?: string | globalThis.Date;
    /**
     * Why Flint could not calculate the method and the action that can make calculation succeed. -
     * `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after
     * the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it
     * matches the documented response schema, then retry. - `pricing_failure`: Fix the method
     * pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method
     * schedule, timezone, or requested window, then retry. - `geography_failure`: Fix the
     * destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix
     * inventory routing or origin assignment, then retry. - `address_verification_failed`: Correct
     * the address fields rejected by verification, then retry. - `address_could_not_be_verified`:
     * Confirm or correct the address, or retry when address verification is available. Value enum:
     * "dependency_failure", "timeout", "malformed_response", "pricing_failure",
     * "schedule_failure", "geography_failure", "routing_failure", "address_verification_failed",
     * "address_could_not_be_verified".
     */
    "failure_category"?: "dependency_failure"
        | "timeout"
        | "malformed_response"
        | "pricing_failure"
        | "schedule_failure"
        | "geography_failure"
        | "routing_failure"
        | "address_verification_failed"
        | "address_could_not_be_verified";
    /**
     * Your private reference for this rate, up to 500 characters, with no leading or trailing
     * spaces. Flint stores it with the buyer's selection and never shows it to buyers. minLength:
     * 1. maxLength: 500.
     */
    "merchant_reference"?: string;
    /**
     * Delivery windows the buyer can choose from. Send either `offered_windows` or both
     * `window_start_at` and `window_end_at` with type `available`. [] (Value): {@link
     * DeliveryWindowRequestInput}. A delivery window you supply in a caller-supplied delivery
     * outcome, with its time range, price, and the last moment a buyer can choose it.
     */
    "offered_windows"?: Array<DeliveryWindowRequestInput>;
    /** Whether trying again later can succeed. Send it with type `cannot_calculate`. */
    "retryable"?: boolean;
    /**
     * Last moment a delivery selection can lock this rate for payment. It must be at or after
     * expires_at. Send it with type available. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "selection_guarantee_expires_at"?: string | globalThis.Date;
    /** Buyer-visible service level of the rate. Send it with type `available`. minLength: 1. */
    "service_level"?: string;
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "available", "unavailable", "cannot_calculate".
     */
    "type": "available" | "unavailable" | "cannot_calculate";
    /**
     * Why the method is unavailable and the action that can make it eligible. -
     * `destination_not_served`: Use a destination covered by this method or choose another method.
     * - `pickup_unavailable`: Choose an available pickup method or location. -
     * `no_window_available`: Choose another offered window or a method with availability for the
     * requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the
     * relevant buyer facts or method eligibility rule. - `pricing_unavailable`: Add or activate a
     * matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The
     * origin or pickup location cannot supply the requested inventory. Reduce the quantity,
     * replenish inventory, or choose another origin or method. Value enum:
     * "destination_not_served", "pickup_unavailable", "no_window_available",
     * "eligibility_no_match", "pricing_unavailable", "inventory_unavailable".
     */
    "unavailable_reason"?: "destination_not_served"
        | "pickup_unavailable"
        | "no_window_available"
        | "eligibility_no_match"
        | "pricing_unavailable"
        | "inventory_unavailable";
    /**
     * End of the delivery window for this rate. When present, send it with window_start_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_end_at"?: string | globalThis.Date;
    /**
     * Start of the delivery window for this rate. When present, send it with window_end_at,
     * including when offered_windows is supplied. Send it only with type available. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "window_start_at"?: string | globalThis.Date;
})
    & ((Exclude<CallerSuppliedDeliveryOutcomeRequestAvailableInput & object, readonly unknown[]>)
    | (Exclude<CallerSuppliedDeliveryOutcomeRequestUnavailableInput & object, readonly unknown[]>)
    | (Exclude<CallerSuppliedDeliveryOutcomeRequestCannotCalculateInput & object, readonly unknown[]>));
/** The `unavailable` variant of `CallerSuppliedDeliveryOutcomeRequest`. */
export type CallerSuppliedDeliveryOutcomeRequestUnavailable = ({
    /**
     * Your private reference for this rate, up to 500 characters, with no leading or trailing
     * spaces. Flint stores it with the buyer's selection and never shows it to buyers. minLength:
     * 1. maxLength: 500.
     */
    "merchant_reference"?: string;
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "unavailable".
     */
    "type": "unavailable" | (string & {});
    /**
     * Why the method is unavailable and the action that can make it eligible. -
     * `destination_not_served`: Use a destination covered by this method or choose another method.
     * - `pickup_unavailable`: Choose an available pickup method or location. -
     * `no_window_available`: Choose another offered window or a method with availability for the
     * requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the
     * relevant buyer facts or method eligibility rule. - `pricing_unavailable`: Add or activate a
     * matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The
     * origin or pickup location cannot supply the requested inventory. Reduce the quantity,
     * replenish inventory, or choose another origin or method. Value enum:
     * "destination_not_served", "pickup_unavailable", "no_window_available",
     * "eligibility_no_match", "pricing_unavailable", "inventory_unavailable".
     */
    "unavailable_reason": "destination_not_served"
        | "pickup_unavailable"
        | "no_window_available"
        | "eligibility_no_match"
        | "pricing_unavailable"
        | "inventory_unavailable"
        | (string & {});
})
    & (({
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "unavailable".
     */
    "type": "unavailable" | (string & {});
    /**
     * Why the method is unavailable and the action that can make it eligible. -
     * `destination_not_served`: Use a destination covered by this method or choose another method.
     * - `pickup_unavailable`: Choose an available pickup method or location. -
     * `no_window_available`: Choose another offered window or a method with availability for the
     * requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the
     * relevant buyer facts or method eligibility rule. - `pricing_unavailable`: Add or activate a
     * matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The
     * origin or pickup location cannot supply the requested inventory. Reduce the quantity,
     * replenish inventory, or choose another origin or method. Value enum:
     * "destination_not_served", "pickup_unavailable", "no_window_available",
     * "eligibility_no_match", "pricing_unavailable", "inventory_unavailable".
     */
    "unavailable_reason": "destination_not_served"
        | "pickup_unavailable"
        | "no_window_available"
        | "eligibility_no_match"
        | "pricing_unavailable"
        | "inventory_unavailable"
        | (string & {});
}));
/** The `unavailable` variant of `CallerSuppliedDeliveryOutcomeRequest`. */
export type CallerSuppliedDeliveryOutcomeRequestUnavailableInput = ({
    /**
     * Your private reference for this rate, up to 500 characters, with no leading or trailing
     * spaces. Flint stores it with the buyer's selection and never shows it to buyers. minLength:
     * 1. maxLength: 500.
     */
    "merchant_reference"?: string;
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "unavailable".
     */
    "type": "unavailable";
    /**
     * Why the method is unavailable and the action that can make it eligible. -
     * `destination_not_served`: Use a destination covered by this method or choose another method.
     * - `pickup_unavailable`: Choose an available pickup method or location. -
     * `no_window_available`: Choose another offered window or a method with availability for the
     * requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the
     * relevant buyer facts or method eligibility rule. - `pricing_unavailable`: Add or activate a
     * matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The
     * origin or pickup location cannot supply the requested inventory. Reduce the quantity,
     * replenish inventory, or choose another origin or method. Value enum:
     * "destination_not_served", "pickup_unavailable", "no_window_available",
     * "eligibility_no_match", "pricing_unavailable", "inventory_unavailable".
     */
    "unavailable_reason": "destination_not_served"
        | "pickup_unavailable"
        | "no_window_available"
        | "eligibility_no_match"
        | "pricing_unavailable"
        | "inventory_unavailable";
})
    & (({
    /**
     * Whether the method has a rate, is unavailable, or could not be priced. Value enum:
     * "unavailable".
     */
    "type": "unavailable";
    /**
     * Why the method is unavailable and the action that can make it eligible. -
     * `destination_not_served`: Use a destination covered by this method or choose another method.
     * - `pickup_unavailable`: Choose an available pickup method or location. -
     * `no_window_available`: Choose another offered window or a method with availability for the
     * requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the
     * relevant buyer facts or method eligibility rule. - `pricing_unavailable`: Add or activate a
     * matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The
     * origin or pickup location cannot supply the requested inventory. Reduce the quantity,
     * replenish inventory, or choose another origin or method. Value enum:
     * "destination_not_served", "pickup_unavailable", "no_window_available",
     * "eligibility_no_match", "pricing_unavailable", "inventory_unavailable".
     */
    "unavailable_reason": "destination_not_served"
        | "pickup_unavailable"
        | "no_window_available"
        | "eligibility_no_match"
        | "pricing_unavailable"
        | "inventory_unavailable";
})
    & (({
    "amount_money"?: never;
})
    & ({
    "expires_at"?: never;
})
    & ({
    "selection_guarantee_expires_at"?: never;
})
    & ({
    "window_start_at"?: never;
})
    & ({
    "window_end_at"?: never;
})
    & ({
    "offered_windows"?: never;
})
    & ({
    "service_level"?: never;
})
    & ({
    "failure_category"?: never;
})
    & ({
    "retryable"?: never;
})));
/** Cancels fulfillment work that has not completed. */
export type CancelFulfillmentRequestInput = AcceptFulfillmentRequestInput;
/** The request body for: Cancel a gift card notification. */
export type CancelGiftCardNotificationRequestInput = {};
/** Closes an open physical count without changing stock. */
export type CancelInventoryCountRequestInput = ApplyInventoryCountRequestInput;
/** Cancels requested quantity that hasn't departed. */
export type CancelInventoryTransferRequest = {
    /** Transfer version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Transfer lines this action changes, each with a cumulative target. 1 to 100 lines. minItems:
     * 1. maxItems: 100. [] (Value): object. [].inventory_transfer_line_id (Required): string.
     * Transfer line this action changes. minLength: 1. Example:
     * "invtrln_01KEZF7C00CK297J6QVV5J0PFV". [].target_canceled_quantity (Required): integer.
     * Cumulative quantity that should be canceled before departure. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "lines": Array<{
        /**
         * Transfer line this action changes. minLength: 1. Example:
         * "invtrln_01KEZF7C00CK297J6QVV5J0PFV".
         */
        "inventory_transfer_line_id": string;
        /**
         * Cumulative quantity that should be canceled before departure. Whole-number quantity;
         * fractional quantities are not supported. Format: int64. minimum: 0.
         */
        "target_canceled_quantity": number;
    }>;
    /**
     * When and where the stock moved. Optional; when omitted, the movements record the time Flint
     * received the command as occurred_at and a null source_system. Where and when an inventory
     * event happened: the source system, external actor, and time.
     */
    "provenance"?: InventoryProvenanceRequest;
};
/** Cancels requested quantity that hasn't departed. */
export type CancelInventoryTransferRequestInput = {
    /** Transfer version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Transfer lines this action changes, each with a cumulative target. 1 to 100 lines. minItems:
     * 1. maxItems: 100. [] (Value): object. [].inventory_transfer_line_id (Required): string.
     * Transfer line this action changes. minLength: 1. Example:
     * "invtrln_01KEZF7C00CK297J6QVV5J0PFV". [].target_canceled_quantity (Required): integer.
     * Cumulative quantity that should be canceled before departure. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "lines": Array<{
        /**
         * Transfer line this action changes. minLength: 1. Example:
         * "invtrln_01KEZF7C00CK297J6QVV5J0PFV".
         */
        "inventory_transfer_line_id": string;
        /**
         * Cumulative quantity that should be canceled before departure. Whole-number quantity;
         * fractional quantities are not supported. Format: int64. minimum: 0.
         */
        "target_canceled_quantity": number;
    }>;
    /**
     * When and where the stock moved. Optional; when omitted, the movements record the time Flint
     * received the command as occurred_at and a null source_system. Where and when an inventory
     * event happened: the source system, external actor, and time.
     */
    "provenance"?: InventoryProvenanceRequestInput;
};
/** Cancellation timing and the optional reason and comment recorded with the request. */
export type CancelMeSubscriptionRequest = {
    /**
     * When true, ends the subscription now. Otherwise, schedules cancellation at trial_end_at
     * while trialing, current_period_end_at while active, or next_retry_at while past_due, instead
     * of that charge. An active subscription with an expired renewal delivery hold ends now. A
     * scheduled, incomplete, or paused subscription, or a past_due subscription without
     * next_retry_at, requires cancel_immediately: true; otherwise returns 409 ACTION_NOT_ALLOWED
     * with reason period_end_unavailable. A buyer may cancel immediately when the store allows
     * buyer_chooses or no scheduled cancellation time is available. Under end_of_period, a trial
     * continues until trial_end_at.
     */
    "cancel_immediately"?: boolean;
    /**
     * Free text about the cancellation, up to 500 characters after surrounding spaces are trimmed.
     * Recorded in cancellation_details.comment, which only merchant credentials read. minLength:
     * 1. maxLength: 500.
     */
    "cancellation_comment"?: string;
    /**
     * Optional. Why the subscription is being canceled. A buyer can choose a reason from
     * customer_account.buyer_capabilities.cancellation_reasons and must omit this field if the
     * list is empty. Merchant credentials can send any listed code. Recorded in
     * cancellation_details.reason_code. Value enum: "too_expensive", "missing_features",
     * "switched_service", "unused", "customer_service", "too_complex", "low_quality", "other".
     */
    "cancellation_reason_code"?: "too_expensive"
        | "missing_features"
        | "switched_service"
        | "unused"
        | "customer_service"
        | "too_complex"
        | "low_quality"
        | "other"
        | (string & {});
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
};
/** Cancellation timing and the optional reason and comment recorded with the request. */
export type CancelMeSubscriptionRequestInput = {
    /**
     * When true, ends the subscription now. Otherwise, schedules cancellation at trial_end_at
     * while trialing, current_period_end_at while active, or next_retry_at while past_due, instead
     * of that charge. An active subscription with an expired renewal delivery hold ends now. A
     * scheduled, incomplete, or paused subscription, or a past_due subscription without
     * next_retry_at, requires cancel_immediately: true; otherwise returns 409 ACTION_NOT_ALLOWED
     * with reason period_end_unavailable. A buyer may cancel immediately when the store allows
     * buyer_chooses or no scheduled cancellation time is available. Under end_of_period, a trial
     * continues until trial_end_at.
     */
    "cancel_immediately"?: boolean;
    /**
     * Free text about the cancellation, up to 500 characters after surrounding spaces are trimmed.
     * Recorded in cancellation_details.comment, which only merchant credentials read. minLength:
     * 1. maxLength: 500.
     */
    "cancellation_comment"?: string;
    /**
     * Optional. Why the subscription is being canceled. A buyer can choose a reason from
     * customer_account.buyer_capabilities.cancellation_reasons and must omit this field if the
     * list is empty. Merchant credentials can send any listed code. Recorded in
     * cancellation_details.reason_code. Value enum: "too_expensive", "missing_features",
     * "switched_service", "unused", "customer_service", "too_complex", "low_quality", "other".
     */
    "cancellation_reason_code"?: "too_expensive"
        | "missing_features"
        | "switched_service"
        | "unused"
        | "customer_service"
        | "too_complex"
        | "low_quality"
        | "other";
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
};
/** Cancel a pending order edit. */
export type CancelOrderEditRequestInput = {
    /**
     * The order edit version to cancel. A mismatch returns VERSION_CONFLICT before changes.
     * Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
};
/** A response containing `CancelOrderEditResult` data. */
export type CancelOrderEditResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The canceled edit and
     * current order.
     */
    "data": CancelOrderEditResult;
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
/** The canceled edit and current order. */
export type CancelOrderEditResult = {
    /**
     * The order after releasing the edit's holds. A customer's purchase and its payment and
     * fulfillment progress.
     */
    "order": Order;
    /**
     * The edit after cancellation. Nested child of an order with frozen item changes, balance and
     * refund amounts. A pending edit changes the order only when its balance payment succeeds.
     * Refund completion is tracked on the refunds.
     */
    "order_edit": OrderEdit;
};
/** The request body for: Cancel order payment attempt. */
export type CancelOrderPaymentAttemptRequest = {
    /**
     * Optional merchant-supplied cancellation reason. Value enum: "requested_by_customer",
     * "duplicate", "fraudulent", "abandoned".
     */
    "cancellation_reason"?: "requested_by_customer" | "duplicate" | "fraudulent" | "abandoned" | (string & {});
};
/** The request body for: Cancel order payment attempt. */
export type CancelOrderPaymentAttemptRequestInput = {
    /**
     * Optional merchant-supplied cancellation reason. Value enum: "requested_by_customer",
     * "duplicate", "fraudulent", "abandoned".
     */
    "cancellation_reason"?: "requested_by_customer" | "duplicate" | "fraudulent" | "abandoned";
};
export type CancelOrderPaymentAttemptResponse = PayOrderResponse;
/** The request body for: Cancel payment intent. */
export type CancelPaymentIntentRequest = {
    /**
     * Optional merchant-supplied cancellation reason. Value enum: "requested_by_customer",
     * "duplicate", "fraudulent", "abandoned".
     */
    "cancellation_reason"?: "requested_by_customer" | "duplicate" | "fraudulent" | "abandoned" | (string & {});
    /**
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
};
/** The request body for: Cancel payment intent. */
export type CancelPaymentIntentRequestInput = {
    /**
     * Optional merchant-supplied cancellation reason. Value enum: "requested_by_customer",
     * "duplicate", "fraudulent", "abandoned".
     */
    "cancellation_reason"?: "requested_by_customer" | "duplicate" | "fraudulent" | "abandoned";
    /**
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
};
/** The request body for: Cancel a payout. */
export type CancelPayoutRequest = {};
/** The request body for: Cancel a payout. */
export type CancelPayoutRequestInput = {};
/** The request body for: Cancel return disposition. */
export type CancelReturnDispositionRequest = {
    /**
     * Optional. The disposition's current version; a stale value returns 409 VERSION_CONFLICT.
     * Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why it is being canceled. Value enum: "created_in_error", "changed_disposition",
     * "duplicate", "other".
     */
    "reason": "created_in_error" | "changed_disposition" | "duplicate" | "other" | (string & {});
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
/** The request body for: Cancel return disposition. */
export type CancelReturnDispositionRequestInput = {
    /**
     * Optional. The disposition's current version; a stale value returns 409 VERSION_CONFLICT.
     * Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why it is being canceled. Value enum: "created_in_error", "changed_disposition",
     * "duplicate", "other".
     */
    "reason": "created_in_error" | "changed_disposition" | "duplicate" | "other";
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
export type CancelReturnDispositionResponse = GetReturnDispositionResponse;
/** The request body for: Cancel return line item. */
export type CancelReturnLineItemRequest = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * How many of the canceled units the buyer no longer has to send back, as a whole number;
     * fractional quantities are not supported. Lowers return_required_quantity. Omit it to lower
     * it only as far as the canceled quantity requires. Format: int64.
     */
    "handback_quantity"?: number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity": number;
    /**
     * Why it is being canceled. Value enum: "buyer_request", "merchant_request", "expired",
     * "created_in_error", "other".
     */
    "reason": "buyer_request" | "merchant_request" | "expired" | "created_in_error" | "other" | (string & {});
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
/** The request body for: Cancel return line item. */
export type CancelReturnLineItemRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * How many of the canceled units the buyer no longer has to send back, as a whole number;
     * fractional quantities are not supported. Lowers return_required_quantity. Omit it to lower
     * it only as far as the canceled quantity requires. Format: int64.
     */
    "handback_quantity"?: number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity": number;
    /**
     * Why it is being canceled. Value enum: "buyer_request", "merchant_request", "expired",
     * "created_in_error", "other".
     */
    "reason": "buyer_request" | "merchant_request" | "expired" | "created_in_error" | "other";
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
export type CancelReturnLineItemResponse = GetReturnResponse;
/** The request body for: Cancel return. */
export type CancelReturnRequest = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why it is being canceled. Value enum: "buyer_request", "merchant_request", "duplicate",
     * "expired", "created_in_error", "other".
     */
    "reason": "buyer_request"
        | "merchant_request"
        | "duplicate"
        | "expired"
        | "created_in_error"
        | "other"
        | (string & {});
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
/** The request body for: Cancel return. */
export type CancelReturnRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why it is being canceled. Value enum: "buyer_request", "merchant_request", "duplicate",
     * "expired", "created_in_error", "other".
     */
    "reason": "buyer_request" | "merchant_request" | "duplicate" | "expired" | "created_in_error" | "other";
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
/** The request body for: Cancel return resolution. */
export type CancelReturnResolutionRequestInput = CancelReturnRequestInput;
export type CancelReturnResolutionResponse = GetReturnResolutionResponse;
export type CancelReturnResponse = GetReturnResponse;
/** Cancellation timing and the optional reason and comment recorded with the request. */
export type CancelSubscriptionRequest = {
    /**
     * When true, ends the subscription now. Otherwise, schedules cancellation at trial_end_at
     * while trialing, current_period_end_at while active, or next_retry_at while past_due, instead
     * of that charge. An active subscription with an expired renewal delivery hold ends now. A
     * scheduled, incomplete, or paused subscription, or a past_due subscription without
     * next_retry_at, requires cancel_immediately: true; otherwise returns 409 ACTION_NOT_ALLOWED
     * with reason period_end_unavailable. A buyer may cancel immediately when the store allows
     * buyer_chooses or no scheduled cancellation time is available. Under end_of_period, a trial
     * continues until trial_end_at.
     */
    "cancel_immediately"?: boolean;
    /**
     * Free text about the cancellation, up to 500 characters after surrounding spaces are trimmed.
     * Recorded in cancellation_details.comment, which only merchant credentials read. minLength:
     * 1. maxLength: 500.
     */
    "cancellation_comment"?: string;
    /**
     * Optional. Why the subscription is being canceled. A buyer can choose a reason from
     * customer_account.buyer_capabilities.cancellation_reasons and must omit this field if the
     * list is empty. Merchant credentials can send any listed code. Recorded in
     * cancellation_details.reason_code. Value enum: "too_expensive", "missing_features",
     * "switched_service", "unused", "customer_service", "too_complex", "low_quality", "other".
     */
    "cancellation_reason_code"?: "too_expensive"
        | "missing_features"
        | "switched_service"
        | "unused"
        | "customer_service"
        | "too_complex"
        | "low_quality"
        | "other"
        | (string & {});
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Who asked to cancel: buyer, merchant, or integration. Defaults to merchant. Attribution
     * only; this does not apply the store's buyer limits. To enforce them, use a customer session
     * on POST /v1/me/subscriptions/{subscription_id}/cancel. Recorded in
     * cancellation_details.requested_by and cancellation_reason. Default: "merchant". Value enum:
     * "buyer", "merchant", "integration".
     */
    "initiated_by"?: "buyer" | "merchant" | "integration" | (string & {});
};
/** Cancellation timing and the optional reason and comment recorded with the request. */
export type CancelSubscriptionRequestInput = {
    /**
     * When true, ends the subscription now. Otherwise, schedules cancellation at trial_end_at
     * while trialing, current_period_end_at while active, or next_retry_at while past_due, instead
     * of that charge. An active subscription with an expired renewal delivery hold ends now. A
     * scheduled, incomplete, or paused subscription, or a past_due subscription without
     * next_retry_at, requires cancel_immediately: true; otherwise returns 409 ACTION_NOT_ALLOWED
     * with reason period_end_unavailable. A buyer may cancel immediately when the store allows
     * buyer_chooses or no scheduled cancellation time is available. Under end_of_period, a trial
     * continues until trial_end_at.
     */
    "cancel_immediately"?: boolean;
    /**
     * Free text about the cancellation, up to 500 characters after surrounding spaces are trimmed.
     * Recorded in cancellation_details.comment, which only merchant credentials read. minLength:
     * 1. maxLength: 500.
     */
    "cancellation_comment"?: string;
    /**
     * Optional. Why the subscription is being canceled. A buyer can choose a reason from
     * customer_account.buyer_capabilities.cancellation_reasons and must omit this field if the
     * list is empty. Merchant credentials can send any listed code. Recorded in
     * cancellation_details.reason_code. Value enum: "too_expensive", "missing_features",
     * "switched_service", "unused", "customer_service", "too_complex", "low_quality", "other".
     */
    "cancellation_reason_code"?: "too_expensive"
        | "missing_features"
        | "switched_service"
        | "unused"
        | "customer_service"
        | "too_complex"
        | "low_quality"
        | "other";
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Who asked to cancel: buyer, merchant, or integration. Defaults to merchant. Attribution
     * only; this does not apply the store's buyer limits. To enforce them, use a customer session
     * on POST /v1/me/subscriptions/{subscription_id}/cancel. Recorded in
     * cancellation_details.requested_by and cancellation_reason. Default: "merchant". Value enum:
     * "buyer", "merchant", "integration".
     */
    "initiated_by"?: "buyer" | "merchant" | "integration";
};
/** Merchant capability readiness for a payment or money movement capability. */
export type CapabilityReadiness = {
    /**
     * Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to
     * the reason preserves the start. Flint may treat a brief unblock that it didn't publish as
     * part of the same blocked period. Omitted when the status is not blocked or the start is
     * unknown. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "blocked_since"?: string | null;
    /**
     * Flint-owned capability name. Payment capabilities describe transaction acceptance readiness;
     * money movement capabilities describe payout and balance movement readiness. Value enum:
     * "accept_card_payments", "save_payment_methods", "accept_affirm_payments",
     * "accept_ach_debit_payments", "receive_payouts", "create_standard_payouts",
     * "manage_payout_destinations", "manage_payout_settings", "accept_apple_pay_payments".
     */
    "capability": "accept_card_payments"
        | "save_payment_methods"
        | "accept_affirm_payments"
        | "accept_ach_debit_payments"
        | "receive_payouts"
        | "create_standard_payouts"
        | "manage_payout_destinations"
        | "manage_payout_settings"
        | "accept_apple_pay_payments"
        | (string & {});
    /**
     * Product domain this capability belongs to: payments for payment acceptance or money_movement
     * for balances and payouts. Value enum: "money_movement", "payments".
     */
    "domain": "money_movement" | "payments" | (string & {});
    /**
     * Actions that can remediate or refresh this capability when Flint can suggest one. []
     * (Value): {@link ReadinessAction}. A step to advance readiness or complete a recommendation,
     * with the party who takes it (`owner`) and any required fields.
     */
    "next_actions": Array<ReadinessAction>;
    /**
     * Merchant requirements that affect this capability. Account information requirements for a
     * merchant, grouped as currently due, eventually due, past due, and pending verification.
     */
    "requirements": ReadinessRequirements;
    /**
     * Current readiness status for this capability. Value enum: "ready", "pending", "blocked",
     * "not_requested", "not_available".
     */
    "status": "ready" | "pending" | "blocked" | "not_requested" | "not_available" | (string & {});
    /**
     * Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for
     * onboarding_not_started, requirements_due, requirements_past_due and pending_verification,
     * and platform_review when Flint pauses payments, payouts, or both for its own review. `null`
     * when no reason applies. Value enum: "provisioning", "onboarding_not_started",
     * "requirements_due", "requirements_past_due", "pending_verification", "account_rejected",
     * "disabled_by_platform_policy", "billing_suspended", "platform_review",
     * "processing_not_enabled", "platform_funding_unavailable", "tax_category_required",
     * "service_unavailable", "payment_option_access_not_provisioned",
     * "payment_option_activation_pending", "payment_option_not_in_plan",
     * "payment_option_not_available", "payment_option_declined_by_processor",
     * "capability_not_active", "payment_account_disconnected", "managed_externally",
     * "business_website_required", "other".
     */
    "status_reason"?: "provisioning"
        | "onboarding_not_started"
        | "requirements_due"
        | "requirements_past_due"
        | "pending_verification"
        | "account_rejected"
        | "disabled_by_platform_policy"
        | "billing_suspended"
        | "platform_review"
        | "processing_not_enabled"
        | "platform_funding_unavailable"
        | "tax_category_required"
        | "service_unavailable"
        | "payment_option_access_not_provisioned"
        | "payment_option_activation_pending"
        | "payment_option_not_in_plan"
        | "payment_option_not_available"
        | "payment_option_declined_by_processor"
        | "capability_not_active"
        | "payment_account_disconnected"
        | "managed_externally"
        | "business_website_required"
        | "other"
        | (string & {});
};
export type CapabilityReadinessPreviousAttributes = {
    /**
     * Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to
     * the reason preserves the start. Flint may treat a brief unblock that it didn't publish as
     * part of the same blocked period. Omitted when the status is not blocked or the start is
     * unknown. anyOf[1] (Value): string. Start of the current continuous blocked period, as an RFC
     * 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief
     * unblock that it didn't publish as part of the same blocked period. Omitted when the status
     * is not blocked or the start is unknown. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * anyOf[2] (Value): null.
     */
    "blocked_since"?: ((string) | (null));
    /**
     * Flint-owned capability name. Payment capabilities describe transaction acceptance readiness;
     * money movement capabilities describe payout and balance movement readiness. Value enum:
     * "accept_card_payments", "save_payment_methods", "accept_affirm_payments",
     * "accept_ach_debit_payments", "receive_payouts", "create_standard_payouts",
     * "manage_payout_destinations", "manage_payout_settings", "accept_apple_pay_payments".
     * anyOf[1] (Value): string. Flint-owned capability name. Payment capabilities describe
     * transaction acceptance readiness; money movement capabilities describe payout and balance
     * movement readiness. Value enum: "accept_card_payments", "save_payment_methods",
     * "accept_affirm_payments", "accept_ach_debit_payments", "receive_payouts",
     * "create_standard_payouts", "manage_payout_destinations", "manage_payout_settings",
     * "accept_apple_pay_payments". anyOf[2] (Value): null.
     */
    "capability"?: (("accept_card_payments"
        | "save_payment_methods"
        | "accept_affirm_payments"
        | "accept_ach_debit_payments"
        | "receive_payouts"
        | "create_standard_payouts"
        | "manage_payout_destinations"
        | "manage_payout_settings"
        | "accept_apple_pay_payments"
        | (string & {}))
        | (null));
    /**
     * Product domain this capability belongs to: payments for payment acceptance or money_movement
     * for balances and payouts. Value enum: "money_movement", "payments". anyOf[1] (Value):
     * string. Product domain this capability belongs to: payments for payment acceptance or
     * money_movement for balances and payouts. Value enum: "money_movement", "payments". anyOf[2]
     * (Value): null.
     */
    "domain"?: (("money_movement" | "payments" | (string & {})) | (null));
    /**
     * Actions that can remediate or refresh this capability when Flint can suggest one. anyOf[1]
     * (Value): Array of {@link ReadinessActionPreviousAttributes}. Actions that can remediate or
     * refresh this capability when Flint can suggest one. anyOf[1][] (Value): {@link
     * ReadinessActionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "next_actions"?: ((Array<ReadinessActionPreviousAttributes>) | (null));
    /**
     * Merchant requirements that affect this capability. anyOf[1] (Value): {@link
     * ReadinessRequirementsPreviousAttributes}. anyOf[2] (Value): null.
     */
    "requirements"?: ((ReadinessRequirementsPreviousAttributes) | (null));
    /**
     * Current readiness status for this capability. Value enum: "ready", "pending", "blocked",
     * "not_requested", "not_available". anyOf[1] (Value): string. Current readiness status for
     * this capability. Value enum: "ready", "pending", "blocked", "not_requested",
     * "not_available". anyOf[2] (Value): null.
     */
    "status"?: (("ready" | "pending" | "blocked" | "not_requested" | "not_available" | (string & {})) | (null));
    /**
     * Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for
     * onboarding_not_started, requirements_due, requirements_past_due and pending_verification,
     * and platform_review when Flint pauses payments, payouts, or both for its own review. `null`
     * when no reason applies. Value enum: "provisioning", "onboarding_not_started",
     * "requirements_due", "requirements_past_due", "pending_verification", "account_rejected",
     * "disabled_by_platform_policy", "billing_suspended", "platform_review",
     * "processing_not_enabled", "platform_funding_unavailable", "tax_category_required",
     * "service_unavailable", "payment_option_access_not_provisioned",
     * "payment_option_activation_pending", "payment_option_not_in_plan",
     * "payment_option_not_available", "payment_option_declined_by_processor",
     * "capability_not_active", "payment_account_disconnected", "managed_externally",
     * "business_website_required", "other". anyOf[1] (Value): string. Why readiness has its
     * current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started,
     * requirements_due, requirements_past_due and pending_verification, and platform_review when
     * Flint pauses payments, payouts, or both for its own review. `null` when no reason applies.
     * Value enum: "provisioning", "onboarding_not_started", "requirements_due",
     * "requirements_past_due", "pending_verification", "account_rejected",
     * "disabled_by_platform_policy", "billing_suspended", "platform_review",
     * "processing_not_enabled", "platform_funding_unavailable", "tax_category_required",
     * "service_unavailable", "payment_option_access_not_provisioned",
     * "payment_option_activation_pending", "payment_option_not_in_plan",
     * "payment_option_not_available", "payment_option_declined_by_processor",
     * "capability_not_active", "payment_account_disconnected", "managed_externally",
     * "business_website_required", "other". anyOf[2] (Value): null.
     */
    "status_reason"?: (("provisioning"
        | "onboarding_not_started"
        | "requirements_due"
        | "requirements_past_due"
        | "pending_verification"
        | "account_rejected"
        | "disabled_by_platform_policy"
        | "billing_suspended"
        | "platform_review"
        | "processing_not_enabled"
        | "platform_funding_unavailable"
        | "tax_category_required"
        | "service_unavailable"
        | "payment_option_access_not_provisioned"
        | "payment_option_activation_pending"
        | "payment_option_not_in_plan"
        | "payment_option_not_available"
        | "payment_option_declined_by_processor"
        | "capability_not_active"
        | "payment_account_disconnected"
        | "managed_externally"
        | "business_website_required"
        | "other"
        | (string & {}))
        | (null));
};
/** The request body for: Capture payment intent. */
export type CapturePaymentIntentRequest = {
    /**
     * Amount to capture, in the authorization's currency. Omit it to capture all of
     * capturable_money. A smaller amount is a partial capture: Flint releases the rest in the same
     * request, and the payment intent can't be captured again. Must be greater than zero and at
     * most capturable_money. Affirm payments can only be captured in full. Can't be combined with
     * final_amount_money or tip_money. amount (Required): integer string. Positive amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 1. currency (Required): string. Three-letter
     * uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3.
     * pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "amount_money"?: {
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
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * The bill without the tip. The capture collects final_amount_money plus tip_money in one
     * charge. With only tip_money, the bill is the authorization minus the tip it carries; when
     * the authorization is all tip, final_amount_money is required. Must be greater than zero, in
     * the payment's currency. On an order's payment, it is at most the authorization minus the tip
     * it carries, so the order's items, charges and tax can't grow; above it LIMIT_EXCEEDED with
     * maximum_money on final_amount_money. The order releases the difference. Not accepted on
     * Affirm or ACH debit payments. amount (Required): integer string. Positive amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 1. currency (Required): string. Three-letter
     * uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3.
     * pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "final_amount_money"?: {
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
     * A platform fee your partner app charges on this payment, set when you know the final bill
     * and tip. Only the partner app install token that created the payment can send it; from any
     * other credential it is INVALID_REQUEST with NOT_ALLOWED on platform_fee. It replaces the fee
     * the payment was created with, or adds one if it had none, after the same consent, capability
     * and currency checks as at create: amount_money.amount must be at least 1 minor unit,
     * otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money.amount. Its
     * currency must match the payment's currency, otherwise INVALID_REQUEST with INVALID_VALUE on
     * platform_fee.amount_money. Omit platform_fee to keep the existing fee. Without an approved
     * cap in this currency it is ACTION_NOT_ALLOWED with reason platform_fee_consent_required; in
     * live mode the partner app's platform_fees capability must be active. A fee that already
     * ended is ACTION_NOT_ALLOWED with reason terminal_status. The cap and Flint's own fees apply
     * to the captured total, so Flint lowers the fee rather than refusing the capture. A payment
     * that belongs to an order can't take it at capture: INVALID_REQUEST with NOT_ALLOWED on
     * platform_fee. Part of the request fingerprint. See [Platform
     * fees](/docs/guides/platform-fees). A platform fee the partner app charges on the payment,
     * beside Flint's fees. The installed merchant pays it, and Flint takes no share of it.
     */
    "platform_fee"?: PlatformFeeRequest;
    /**
     * Final split amounts for this capture. List every split that isn't canceled, once each, with
     * an amount above zero in the payment's currency. Omit splits to keep the stored amounts. The
     * total must fit after Flint's fees and one minor unit for the collecting merchant; otherwise
     * INVALID_REQUEST with INVALID_VALUE on splits and maximum_money. An amount_money too small
     * for the stored splits is LIMIT_EXCEEDED with minimum_money. A payment created without splits
     * can't gain them. Part of the idempotency fingerprint. minItems: 1. maxItems: 25. [] (Value):
     * {@link SplitReversalRequest}. The final amount of an existing split at capture.
     */
    "splits"?: Array<SplitReversalRequest>;
    /**
     * The tip, replacing the tip the authorization carries. Zero captures without a tip. With only
     * final_amount_money, the tip is the one the authorization carries, or zero. At most the
     * larger of 1,000.00 USD and final_amount_money; on an order's payment, the larger of 1,000.00
     * USD and the payment's share of the order's subtotal after discounts. Above it
     * INVALID_REQUEST with INVALID_VALUE on tip_money and maximum_money. On an order's payment,
     * keeping or lowering the tip the authorization carries is never refused, and the tip becomes
     * this payment's part of the order's tip. A payment that doesn't carry part of the order's
     * requested tip can't add a tip above zero beside it: INVALID_REQUEST with NOT_ALLOWED on
     * tip_money. On an order, the bill can't grow, so without overcapture a tip fits only within
     * what the bill leaves of the hold. The total is at most overcapture.maximum_capturable_money
     * when overcapture is available, else capturable_money; above it LIMIT_EXCEEDED with
     * maximum_money. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "tip_money"?: MoneyValue;
};
/** The request body for: Capture payment intent. */
export type CapturePaymentIntentRequestInput = {
    /**
     * Amount to capture, in the authorization's currency. Omit it to capture all of
     * capturable_money. A smaller amount is a partial capture: Flint releases the rest in the same
     * request, and the payment intent can't be captured again. Must be greater than zero and at
     * most capturable_money. Affirm payments can only be captured in full. Can't be combined with
     * final_amount_money or tip_money. amount (Required): integer string. Positive amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 1. currency (Required): string. Three-letter
     * uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3.
     * pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "amount_money"?: {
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
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * The bill without the tip. The capture collects final_amount_money plus tip_money in one
     * charge. With only tip_money, the bill is the authorization minus the tip it carries; when
     * the authorization is all tip, final_amount_money is required. Must be greater than zero, in
     * the payment's currency. On an order's payment, it is at most the authorization minus the tip
     * it carries, so the order's items, charges and tax can't grow; above it LIMIT_EXCEEDED with
     * maximum_money on final_amount_money. The order releases the difference. Not accepted on
     * Affirm or ACH debit payments. amount (Required): integer string. Positive amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 1. currency (Required): string. Three-letter
     * uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3.
     * pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "final_amount_money"?: {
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
     * A platform fee your partner app charges on this payment, set when you know the final bill
     * and tip. Only the partner app install token that created the payment can send it; from any
     * other credential it is INVALID_REQUEST with NOT_ALLOWED on platform_fee. It replaces the fee
     * the payment was created with, or adds one if it had none, after the same consent, capability
     * and currency checks as at create: amount_money.amount must be at least 1 minor unit,
     * otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money.amount. Its
     * currency must match the payment's currency, otherwise INVALID_REQUEST with INVALID_VALUE on
     * platform_fee.amount_money. Omit platform_fee to keep the existing fee. Without an approved
     * cap in this currency it is ACTION_NOT_ALLOWED with reason platform_fee_consent_required; in
     * live mode the partner app's platform_fees capability must be active. A fee that already
     * ended is ACTION_NOT_ALLOWED with reason terminal_status. The cap and Flint's own fees apply
     * to the captured total, so Flint lowers the fee rather than refusing the capture. A payment
     * that belongs to an order can't take it at capture: INVALID_REQUEST with NOT_ALLOWED on
     * platform_fee. Part of the request fingerprint. See [Platform
     * fees](/docs/guides/platform-fees). A platform fee the partner app charges on the payment,
     * beside Flint's fees. The installed merchant pays it, and Flint takes no share of it.
     */
    "platform_fee"?: PlatformFeeRequestInput;
    /**
     * Final split amounts for this capture. List every split that isn't canceled, once each, with
     * an amount above zero in the payment's currency. Omit splits to keep the stored amounts. The
     * total must fit after Flint's fees and one minor unit for the collecting merchant; otherwise
     * INVALID_REQUEST with INVALID_VALUE on splits and maximum_money. An amount_money too small
     * for the stored splits is LIMIT_EXCEEDED with minimum_money. A payment created without splits
     * can't gain them. Part of the idempotency fingerprint. minItems: 1. maxItems: 25. [] (Value):
     * {@link CapturePaymentSplitRequestInput}. The final amount of an existing split at capture.
     */
    "splits"?: Array<CapturePaymentSplitRequestInput>;
    /**
     * The tip, replacing the tip the authorization carries. Zero captures without a tip. With only
     * final_amount_money, the tip is the one the authorization carries, or zero. At most the
     * larger of 1,000.00 USD and final_amount_money; on an order's payment, the larger of 1,000.00
     * USD and the payment's share of the order's subtotal after discounts. Above it
     * INVALID_REQUEST with INVALID_VALUE on tip_money and maximum_money. On an order's payment,
     * keeping or lowering the tip the authorization carries is never refused, and the tip becomes
     * this payment's part of the order's tip. A payment that doesn't carry part of the order's
     * requested tip can't add a tip above zero beside it: INVALID_REQUEST with NOT_ALLOWED on
     * tip_money. On an order, the bill can't grow, so without overcapture a tip fits only within
     * what the bill leaves of the hold. The total is at most overcapture.maximum_capturable_money
     * when overcapture is available, else capturable_money; above it LIMIT_EXCEEDED with
     * maximum_money. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "tip_money"?: MoneyValueInput;
};
/** The final amount of an existing split at capture. */
export type CapturePaymentSplitRequestInput = {
    /**
     * Final split amount above zero, in the payment's currency. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. amount (Required): integer string. Use
     * an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
     * Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal
     * digits), not a floating-point number. Format: int64. minimum: 0. currency (Required):
     * string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
     * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     */
    "amount_money": ({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 1.
         */
        "amount"?: `${bigint}` | bigint;
    })
        & (Exclude<MoneyValueInput & object, readonly unknown[]>);
    /**
     * Existing split of this payment. Include every split that isn't canceled, once each.
     * minLength: 1. pattern: ^psplit_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "psplit_01KEZF7C00Y5HA4Z8D4KRA07K8".
     */
    "payment_split_id": string;
};
/**
 * Card details on a payment method: brand, expiration month and year, last four digits, and the
 * wallet when one was used.
 */
export type CardDetails = {
    /**
     * The card network. Value enum: "visa", "mastercard", "amex", "discover", "diners", "jcb",
     * "unionpay".
     */
    "brand": "visa" | "mastercard" | "amex" | "discover" | "diners" | "jcb" | "unionpay" | (string & {});
    /** Month the card expires, from 1 to 12. Format: int32. */
    "exp_month": number;
    /** Four-digit year the card expires. Format: int32. */
    "exp_year": number;
    /** Last four digits of the card number. */
    "last4": string;
    /**
     * The wallet the card came from. Absent for a card entered directly. Value enum: "apple_pay",
     * "google_pay".
     */
    "wallet"?: "apple_pay" | "google_pay" | (string & {});
};
export type CardDetailsPreviousAttributes = {
    /**
     * The card network. Value enum: "visa", "mastercard", "amex", "discover", "diners", "jcb",
     * "unionpay". anyOf[1] (Value): string. The card network. Value enum: "visa", "mastercard",
     * "amex", "discover", "diners", "jcb", "unionpay". anyOf[2] (Value): null.
     */
    "brand"?: (("visa" | "mastercard" | "amex" | "discover" | "diners" | "jcb" | "unionpay" | (string & {}))
        | (null));
    /**
     * Month the card expires, from 1 to 12. anyOf[1] (Value): integer. Month the card expires,
     * from 1 to 12. Format: int32. anyOf[2] (Value): null.
     */
    "exp_month"?: ((number) | (null));
    /**
     * Four-digit year the card expires. anyOf[1] (Value): integer. Four-digit year the card
     * expires. Format: int32. anyOf[2] (Value): null.
     */
    "exp_year"?: ((number) | (null));
    /**
     * Last four digits of the card number. anyOf[1] (Value): string. Last four digits of the card
     * number. anyOf[2] (Value): null.
     */
    "last4"?: ((string) | (null));
    /**
     * The wallet the card came from. Absent for a card entered directly. Value enum: "apple_pay",
     * "google_pay". anyOf[1] (Value): string. The wallet the card came from. Absent for a card
     * entered directly. Value enum: "apple_pay", "google_pay". anyOf[2] (Value): null.
     */
    "wallet"?: (("apple_pay" | "google_pay" | (string & {})) | (null));
};
/** The request body for: Record a cash-out. */
export type CashOutGiftCardRequest = {
    /**
     * Amount of cash you paid the buyer outside Flint, taken off the gift card's balance. Above
     * zero, in the card's currency, and not more than the card's unreserved value. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Your reference for the cash you paid the buyer outside Flint, such as a receipt number.
     * Required; 1 to 255 characters. The value is preserved exactly as sent. minLength: 1.
     * maxLength: 255.
     */
    "cash_out_reference": string;
    /**
     * The gift card version last read. The command changes this card only when its current version
     * matches. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
};
/** The request body for: Record a cash-out. */
export type CashOutGiftCardRequestInput = {
    /**
     * Amount of cash you paid the buyer outside Flint, taken off the gift card's balance. Above
     * zero, in the card's currency, and not more than the card's unreserved value. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValueInput;
    /**
     * Your reference for the cash you paid the buyer outside Flint, such as a receipt number.
     * Required; 1 to 255 characters. The value is preserved exactly as sent. minLength: 1.
     * maxLength: 255.
     */
    "cash_out_reference": string;
    /**
     * The gift card version last read. The command changes this card only when its current version
     * matches. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
};
/**
 * The result of recording a gift card cash-out: the updated gift card and the transactions it
 * created.
 */
export type CashOutGiftCardResult = {
    /**
     * The gift card after the cash-out. Merchant-issued purchased gift card. Posted balance
     * includes reserved value; available value is balance minus reservations. Frozen value remains
     * part of outstanding liability. Gift cards are independent resources and cannot be
     * transferred across merchants or currencies.
     */
    "gift_card": GiftCard;
    /**
     * The transactions the cash-out posted to the card. [] (Value): {@link GiftCardTransaction}.
     * Immutable posted financial movement with signed amount, per-card sequence, merchant sequence
     * and balance snapshots. Corrections create new transactions.
     */
    "gift_card_transactions": Array<GiftCardTransaction>;
};
/** A response containing `CashOutGiftCardResult` data. */
export type CashOutGiftCardResultResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The result of recording
     * a gift card cash-out: the updated gift card and the transactions it created.
     */
    "data": CashOutGiftCardResult;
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
/** The source of a catalog variant line's selected net unit price. */
export type CatalogPricing = {
    /** Minimum quantity of the applied break. Null when the base price applies. Format: int64. */
    "minimum_quantity": number | null;
    /**
     * Price list providing the selected schedule. Null when the variant's default schedule
     * applies. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q".
     */
    "price_list_id": string | null;
    /**
     * Source of the selected schedule. New source values may be added. Value enum: "variant",
     * "price_list".
     */
    "source": "variant" | "price_list" | (string & {});
};
