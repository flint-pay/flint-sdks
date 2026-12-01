import type { AssessInvoiceLateFeeRequest, APIKeyAuthContext } from './types-0.js';
import type { CLILoginAuthContext, BuyerSkipCapability, BuyerSkipCapabilityInput } from './types-4.js';
import type { OnboardingSessionAuthContext, MoneyValue, MoneyMovementListMeta, MoneyValuePreviousAttributes } from './types-46.js';
import type { PartnerAppAuthContext } from './types-51.js';
import type { WorkloadIdentityAuthContext } from './types-83.js';
import type { InputValue } from '../runtime.js';
import type { DisputesAcceptParams, ExpandedOrderSummary, ExpandedOrderSummaryPreviousAttributes } from './types-27.js';
import type { ResponseMeta, ReturnActor } from './types-65.js';
import type { Credentials } from './types-15.js';
import type { ResourceReference, ResourceReferencePreviousAttributes } from './types-64.js';
import type { MerchantWebhookEnvelope, MetadataMap, ModifierSet } from './types-45.js';
import type { PartnerWebhookEnvelope } from './types-52.js';
import type { CategoryReference, CategoryReferencePreviousAttributes } from './types-5.js';
import type { ImageAttachment, ImageAttachmentPreviousAttributes } from './types-32.js';
import type { InventoryAvailability } from './types-33.js';
import type { WebhookBundle } from './types-82.js';
import type { SelectedProductOption, SelectedProductOptionPreviousAttributes } from './types-70.js';
import type { CreateBundleRequestInput } from './types-8.js';
import type { UpdateBundleRequestInput } from './types-79.js';
import type {
    BuyerPauseActionOptions,
    BuyerPayBalanceActionOptions,
    BuyerRetryPaymentActionOptions,
    BuyerPauseCapability,
    BuyerRetentionOffer,
    BuyerPauseCapabilityInput,
    BuyerRetentionOfferRequestInput
} from './types-3.js';
import type { BuyerErrorRemediation } from './types-2.js';
/** The request body for: Assess an invoice late fee. */
export type AssessInvoiceLateFeeRequestInput = AssessInvoiceLateFeeRequest;
/** The request body for: Assign unconfigured catalog entries. */
export type AssignToUnconfiguredDeliveryProfileRequestInput = {
    /** Current version of the delivery profile. Format: uint64. minimum: 1. */
    "expected_version"?: number;
};
/** Non-secret metadata for the calling credential, selected by auth_type. */
export type AssistantConnectionAuthContext = ({
    /**
     * Access level; scoped tokens always have restricted access. Value enum: "full", "read_only",
     * "restricted".
     */
    "access": "full" | "read_only" | "restricted" | (string & {});
    /** Credential type that selects this object's fields. Value enum: "assistant_connection". */
    "auth_type": "assistant_connection" | (string & {});
    /**
     * Registered OAuth client ID for the assistant. Example:
     * "https://claude.ai/oauth/mcp-oauth-client-metadata".
     */
    "client_id": string;
    /** Flint’s display name for the assistant. */
    "client_name": string;
    /** Merchant the credential acts for. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /** Whether the credential acts in test or live mode. Value enum: "test", "live". */
    "mode": "test" | "live" | (string & {});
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
/** Non-secret metadata for the calling credential, selected by auth_type. */
export type AuthContext = ({
    /**
     * Access level; scoped tokens always have restricted access. Value enum: "full", "read_only",
     * "restricted".
     */
    "access"?: "full" | "read_only" | "restricted" | (string & {});
    /** ID of the API key. Example: "key_01KEZF7C008CTC2G5V6J08M6S7". */
    "api_key_id"?: string;
    /**
     * Credential type that selects this object's fields. Value enum: "api_key", "cli_login",
     * "workload_identity", "partner_app", "onboarding_session", "assistant_connection".
     */
    "auth_type": "api_key"
        | "cli_login"
        | "workload_identity"
        | "partner_app"
        | "onboarding_session"
        | "assistant_connection"
        | (string & {});
    /** Whether the onboarding user's role permits managing API keys. */
    "can_manage_api_keys"?: boolean;
    /**
     * Registered OAuth client ID for the assistant. Example:
     * "https://claude.ai/oauth/mcp-oauth-client-metadata".
     */
    "client_id"?: string;
    /** Flint’s display name for the assistant. */
    "client_name"?: string;
    /**
     * ID of the selected CLI context. Example:
     * "ctx_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb".
     */
    "context_id"?: string;
    /**
     * Time the credential expires; absent for keys without an expiry. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at"?: string;
    /**
     * Time fresh identity verification expires; it may be in the past. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "fresh_verification_expires_at"?: string;
    /**
     * Merchant the credential acts for. Null when an onboarding session has no merchant yet.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     */
    "merchant_id": string | null;
    /** Whether the credential acts in test or live mode. Value enum: "test", "live". */
    "mode": "test" | "live" | (string & {});
    /** Name of the key, CLI context, or workload identity. */
    "name"?: string;
    /**
     * ID of the authorization grant backing the CLI login or assistant connection. Example:
     * "clg_01KEZF7C00F8Q8XM1TZ6Y1GB31".
     */
    "oauth_grant_id"?: string;
    /**
     * Stable ID of the CLI session or assistant connection. It matches oauth_session_id in the
     * token response. Example:
     * "session_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa".
     */
    "oauth_session_id"?: string;
    /**
     * Organization selected by the key's access scope, when available. Example:
     * "org_01KEZF7C00EA57F19C2ZFWA7HJ".
     */
    "organization_id"?: string;
    /** ID of the partner app. Example: "papp_01KEZF7C00Y8VMXYZ1GNPP3WHV". */
    "partner_app_id"?: string;
    /**
     * ID of the partner app install. Null when the API key is not linked to an install. Example:
     * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
     */
    "partner_app_install_id"?: string | null;
    /**
     * Public sandbox ID in test mode. Null when an onboarding session has no sandbox yet. Omitted
     * when mode is live. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "sandbox_id"?: string | null;
    /**
     * Current granted API scopes, resolved at request time for full and read_only keys. []
     * (Value): string.
     */
    "scopes"?: Array<string>;
    /** User the session acts for. Example: "usr_01KEZF7C00YC8757ZYP9727JM0". */
    "user_id"?: string;
    /** ID of the workload identity. Example: "wid_01KEZF7C00GKCN7Y1482VY8TWP". */
    "workload_identity_id"?: string;
})
    & ((Exclude<APIKeyAuthContext & object, readonly unknown[]>)
    | (Exclude<AssistantConnectionAuthContext & object, readonly unknown[]>)
    | (Exclude<CLILoginAuthContext & object, readonly unknown[]>)
    | (Exclude<WorkloadIdentityAuthContext & object, readonly unknown[]>)
    | (Exclude<PartnerAppAuthContext & object, readonly unknown[]>)
    | (Exclude<OnboardingSessionAuthContext & object, readonly unknown[]>)
    | (Record<string, unknown>));
export type AuthContextGetParams = DisputesAcceptParams;
/** A response containing `AuthContext` data. */
export type AuthContextResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Non-secret metadata for
     * the calling credential, selected by auth_type.
     */
    "data": AuthContext;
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
export type AuthMode = keyof Credentials;
/** Backorder settings shared by every variant using an inventory item. */
export type BackorderPolicy = {
    /** Whether this inventory item allows backorders. */
    "enabled": boolean;
    /** Expected shipping date. Null when unknown. Format: date. Example: "2026-08-02". */
    "expected_ship_date": string | null;
    /**
     * Maximum units on backorder across the item's levels. Null when there is no cap. Format:
     * int64. minimum: 1. maximum: 9007199254740991.
     */
    "limit_quantity": number | null;
};
export type BackorderPolicyPreviousAttributes = {
    /**
     * Whether this inventory item allows backorders. anyOf[1] (Value): boolean. Whether this
     * inventory item allows backorders. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
    /**
     * Expected shipping date. Null when unknown. anyOf[1] (Value): string. Expected shipping date.
     * Null when unknown. Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
     */
    "expected_ship_date"?: ((string) | (null));
    /**
     * Maximum units on backorder across the item's levels. Null when there is no cap. anyOf[1]
     * (Value): integer. Maximum units on backorder across the item's levels. Null when there is no
     * cap. Format: int64. minimum: 1. maximum: 9007199254740991. anyOf[2] (Value): null.
     */
    "limit_quantity"?: ((number) | (null));
};
/**
 * Current balances for one currency at observed_at. Available and pending amounts are separate
 * buckets and can be negative. Reserve and held amounts are excluded from available_money.
 */
export type Balance = {
    /**
     * Signed available amounts grouped by balance source type. Keys are an open set; US accounts
     * use card and bank_account. When supplied as a complete breakdown, entries sum to
     * available_money. Active payout holds reduce both available_money and one source entry by the
     * same amount. A payout with no recorded source type uses card. A hold whose source is absent
     * from the map uses the largest source amount, with ties broken by source name. * (Value):
     * {@link MoneyValue}. Signed monetary amount represented as integer minor units plus an ISO
     * 4217 currency code.
     */
    "available_by_source_type"?: Record<string, MoneyValue>;
    /**
     * Signed amount available for payouts after active payout holds are deducted. Separate from
     * pending_money, reserve_money, and held_money. Signed monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "available_money": MoneyValue;
    /** Stable identifier of this currency's balance. Example: "bal_01KEZF7C00DE593X12REV5EFHZ". */
    "balance_id": string;
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". */
    "currency": string;
    /**
     * Funds set aside for payouts you created that haven't been debited from your balance yet.
     * They aren't payable and aren't included in `available_money`. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "held_money": MoneyValue;
    /** Merchant whose balance this is. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * When Flint observed these amounts, as an RFC 3339 UTC instant at second precision. Stored
     * balances retain their observation time; a fresh provider read uses the time of that read.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "observed_at": string;
    /**
     * Whether payouts are ready for this balance currency, including an active default payout
     * destination and account readiness. While it is false, payments can still succeed, and their
     * funds wait in your balance.
     */
    "payouts_enabled": boolean;
    /**
     * Signed pending amounts grouped by balance source type. Keys are an open set; US accounts use
     * card and bank_account. When supplied as a complete breakdown, entries sum to pending_money.
     * These amounts are separate from available_by_source_type. * (Value): {@link MoneyValue}.
     * Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "pending_by_source_type"?: Record<string, MoneyValue>;
    /**
     * Signed amount awaiting availability. Separate from available_money; pending_by_source_type
     * breaks down this amount when source details are supplied. Signed monetary amount represented
     * as integer minor units plus an ISO 4217 currency code.
     */
    "pending_money": MoneyValue;
    /**
     * Amount held in reserve. It doesn't overlap available_money or held_money. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "reserve_money": MoneyValue;
};
/** A list of `Balance` objects. */
export type BalanceListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * Balance}. Current balances for one currency at observed_at. Available and pending amounts
     * are separate buckets and can be negative. Reserve and held amounts are excluded from
     * available_money.
     */
    "data": Array<Balance>;
    /**
     * Additional information about this response. Response metadata for money movement lists,
     * including request and trace IDs, warnings, and the state of the available history.
     */
    "meta"?: MoneyMovementListMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A change to the merchant's balance. */
export type BalanceTransaction = {
    /**
     * Signed gross amount of this balance movement, before any fee. Signed monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * When the funds become, or became, available to pay out. Present on pending transactions as
     * the expected time; status says whether they are available now. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "available_at"?: string;
    /**
     * Stable identifier of this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
     */
    "balance_transaction_id": string;
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". */
    "currency": string;
    /**
     * Short text describing the movement, from Flint or your processor. Use it for display, not
     * for matching.
     */
    "description"?: string;
    /**
     * Fee sources on a payment charged a platform fee or a processor fee billed directly to the
     * connected account. Amounts are zero or positive and sum to the magnitude of fee_money. These
     * are the original charges; later refunds do not reduce them. Absent on other movements. []
     * (Value): {@link BalanceTransactionFeeDetail}. One fee source on a payment's balance
     * transaction, with its original charged amount and the platform fee and partner app
     * identifiers when applicable.
     */
    "fee_details"?: Array<BalanceTransactionFeeDetail>;
    /**
     * Fee deducted from this balance movement. On payments, this is processing_fee_money plus
     * every add-on fee in add_on_fees plus platform_fee.amount_money when a partner app charged a
     * platform fee; the payment intent carries Flint's breakdown. When your processor bills the
     * connected account directly, this also includes the processor's processing fee. On disputes
     * and dispute reversals, this includes the processor's dispute fee charged to your balance or
     * actually returned to it. Charges are positive; returned fees are negative. A dispute of
     * -4200 with a fee of 1500 has a net amount of -5700. A won dispute does not by itself return
     * the fee. Signed monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "fee_money": MoneyValue;
    /** Merchant whose balance this transaction moved. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Signed net amount of the movement: amount_money minus fee_money in the same currency. Signed
     * monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "net_money": MoneyValue;
    /** When the balance movement happened. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /**
     * The order, inlined when you request expand=order. null when expanded and the transaction has
     * no order_id. Present only when `expand` includes `order`; `null` when expanded and there is
     * no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /**
     * The Flint order this movement relates to, such as the order a payment was for. Absent when
     * the movement isn't tied to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * The payout that carried this balance transaction to your bank. Set once, when that payout's
     * contents are prepared, and never changed afterward, including if the payout later fails or
     * is reversed. Absent until then, and on transactions no payout carries. Example:
     * "po_01KEZF7C00PXK8XREWJA6K4FGV".
     */
    "payout_id"?: string;
    /**
     * Earlier balance transactions this one is linked to, including the exact payment principal a
     * refund returns, the payout transaction that a payout_failure, payout_cancellation, or
     * payout_reversal returns, or the collection a merchant_billing_collection_reversal reverses.
     * Empty when there are none. [] (Value): string. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
     */
    "related_balance_transaction_ids": Array<string>;
    /**
     * The Flint resource behind this movement: a payment_intent, payment_split, refund, dispute,
     * payout, payout_destination, merchant_billing_invoice, or platform_fee_payout. Absent when
     * the movement has none. A reference to another resource by `resource_type` and `resource_id`.
     */
    "related_resource"?: ResourceReference;
    /**
     * Whether the funds can be paid out yet: pending until they become available, then available.
     * Only these two values appear, and the change to available sends balance_transaction.updated.
     * Value enum: "pending", "available".
     */
    "status": "pending" | "available" | (string & {});
    /**
     * Kind of balance movement. Unmapped movement types are returned as other. Value enum:
     * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
     * "dispute_reversal", "return", "recovery", "payout", "payout_failure", "payout_cancellation",
     * "payout_reversal", "payout_advance", "payout_advance_funding", "reserve_hold",
     * "reserve_release", "adjustment", "merchant_billing_collection",
     * "merchant_billing_collection_reversal", "platform_fee_refund", "platform_fee_payout",
     * "platform_fee_payout_reversal", "payment_split", "payment_split_reversal",
     * "payment_split_reinstatement", "payment_split_failure", "seller_shortfall_coverage",
     * "seller_shortfall_coverage_reversal", "other".
     */
    "type": "inbound_payout"
        | "inbound_payout_failure"
        | "payment"
        | "refund"
        | "dispute"
        | "dispute_reversal"
        | "return"
        | "recovery"
        | "payout"
        | "payout_failure"
        | "payout_cancellation"
        | "payout_reversal"
        | "payout_advance"
        | "payout_advance_funding"
        | "reserve_hold"
        | "reserve_release"
        | "adjustment"
        | "merchant_billing_collection"
        | "merchant_billing_collection_reversal"
        | "platform_fee_refund"
        | "platform_fee_payout"
        | "platform_fee_payout_reversal"
        | "payment_split"
        | "payment_split_reversal"
        | "payment_split_reinstatement"
        | "payment_split_failure"
        | "seller_shortfall_coverage"
        | "seller_shortfall_coverage_reversal"
        | "other"
        | (string & {});
};
export type BalanceTransactionCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "amount_money": MoneyValue;
            "available_at"?: string;
            "balance_transaction_id": string;
            "currency": string;
            "description"?: string;
            "fee_details"?: Array<BalanceTransactionFeeDetail>;
            "fee_money": MoneyValue;
            "merchant_id": string;
            "net_money": MoneyValue;
            "occurred_at": string;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id"?: string;
            "payout_id"?: string;
            "related_balance_transaction_ids": Array<string>;
            "related_resource"?: ResourceReference;
            "status": "pending" | "available" | (string & {});
            "type": "inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {});
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "balance_transaction.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "amount_money": MoneyValue;
            "available_at"?: string;
            "balance_transaction_id": string;
            "currency": string;
            "description"?: string;
            "fee_details"?: Array<BalanceTransactionFeeDetail>;
            "fee_money": MoneyValue;
            "merchant_id": string;
            "net_money": MoneyValue;
            "occurred_at": string;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id"?: string;
            "payout_id"?: string;
            "related_balance_transaction_ids": Array<string>;
            "related_resource"?: ResourceReference;
            "status": "pending" | "available" | (string & {});
            "type": "inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {});
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "balance_transaction.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "balance_transaction.created";
});
/**
 * The `balance_transaction.created` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type BalanceTransactionCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.amount_money (Required): {@link MoneyValue}. Signed gross amount
     * of this balance movement, before any fee. Signed monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.available_at (Optional): string. When the
     * funds become, or became, available to pay out. Present on pending transactions as the
     * expected time; status says whether they are available now. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.balance_transaction_id (Required): string. Stable identifier
     * of this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". object.currency
     * (Required): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD". object.description (Optional): string. Short text describing the movement,
     * from Flint or your processor. Use it for display, not for matching. object.fee_details
     * (Optional): Array of {@link BalanceTransactionFeeDetail}. Fee sources on a payment charged a
     * platform fee or a processor fee billed directly to the connected account. Amounts are zero
     * or positive and sum to the magnitude of fee_money. These are the original charges; later
     * refunds do not reduce them. Absent on other movements. object.fee_details[] (Value): {@link
     * BalanceTransactionFeeDetail}. One fee source on a payment's balance transaction, with its
     * original charged amount and the platform fee and partner app identifiers when applicable.
     * object.fee_money (Required): {@link MoneyValue}. Fee deducted from this balance movement. On
     * payments, this is processing_fee_money plus every add-on fee in add_on_fees plus
     * platform_fee.amount_money when a partner app charged a platform fee; the payment intent
     * carries Flint's breakdown. When your processor bills the connected account directly, this
     * also includes the processor's processing fee. On disputes and dispute reversals, this
     * includes the processor's dispute fee charged to your balance or actually returned to it.
     * Charges are positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has
     * a net amount of -5700. A won dispute does not by itself return the fee. Signed monetary
     * amount represented as integer minor units plus an ISO 4217 currency code. object.merchant_id
     * (Required): string. Merchant whose balance this transaction moved. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.net_money (Required): {@link MoneyValue}. Signed
     * net amount of the movement: amount_money minus fee_money in the same currency. Signed
     * monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * object.occurred_at (Required): string. When the balance movement happened. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.order (Optional): {@link
     * ExpandedOrderSummary} or null. The order, inlined when you request expand=order. null when
     * expanded and the transaction has no order_id. Present only when `expand` includes `order`;
     * `null` when expanded and there is no related order. object.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummary}. An order's summary fields, including status, payment and refund
     * status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order.anyOf[2] (Value): null. object.order_id (Optional): string. The Flint order
     * this movement relates to, such as the order a payment was for. Absent when the movement
     * isn't tied to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payout_id
     * (Optional): string. The payout that carried this balance transaction to your bank. Set once,
     * when that payout's contents are prepared, and never changed afterward, including if the
     * payout later fails or is reversed. Absent until then, and on transactions no payout carries.
     * Example: "po_01KEZF7C00PXK8XREWJA6K4FGV". object.related_balance_transaction_ids (Required):
     * Array of string. Earlier balance transactions this one is linked to, including the exact
     * payment principal a refund returns, the payout transaction that a payout_failure,
     * payout_cancellation, or payout_reversal returns, or the collection a
     * merchant_billing_collection_reversal reverses. Empty when there are none.
     * object.related_balance_transaction_ids[] (Value): string. Example:
     * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". object.related_resource (Optional): {@link
     * ResourceReference}. The Flint resource behind this movement: a payment_intent,
     * payment_split, refund, dispute, payout, payout_destination, merchant_billing_invoice, or
     * platform_fee_payout. Absent when the movement has none. A reference to another resource by
     * `resource_type` and `resource_id`. object.status (Required): string. Whether the funds can
     * be paid out yet: pending until they become available, then available. Only these two values
     * appear, and the change to available sends balance_transaction.updated. Value enum:
     * "pending", "available". object.type (Required): string. Kind of balance movement. Unmapped
     * movement types are returned as other. Value enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * amount_money (Required): {@link MoneyValue}. Signed gross amount of this balance
         * movement, before any fee. Signed monetary amount represented as integer minor units plus
         * an ISO 4217 currency code. available_at (Optional): string. When the funds become, or
         * became, available to pay out. Present on pending transactions as the expected time;
         * status says whether they are available now. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". balance_transaction_id (Required): string. Stable identifier of
         * this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". currency
         * (Required): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern:
         * ^[A-Z]{3}$. Example: "USD". description (Optional): string. Short text describing the
         * movement, from Flint or your processor. Use it for display, not for matching.
         * fee_details (Optional): Array of {@link BalanceTransactionFeeDetail}. Fee sources on a
         * payment charged a platform fee or a processor fee billed directly to the connected
         * account. Amounts are zero or positive and sum to the magnitude of fee_money. These are
         * the original charges; later refunds do not reduce them. Absent on other movements.
         * fee_details[] (Value): {@link BalanceTransactionFeeDetail}. One fee source on a
         * payment's balance transaction, with its original charged amount and the platform fee and
         * partner app identifiers when applicable. fee_money (Required): {@link MoneyValue}. Fee
         * deducted from this balance movement. On payments, this is processing_fee_money plus
         * every add-on fee in add_on_fees plus platform_fee.amount_money when a partner app
         * charged a platform fee; the payment intent carries Flint's breakdown. When your
         * processor bills the connected account directly, this also includes the processor's
         * processing fee. On disputes and dispute reversals, this includes the processor's dispute
         * fee charged to your balance or actually returned to it. Charges are positive; returned
         * fees are negative. A dispute of -4200 with a fee of 1500 has a net amount of -5700. A
         * won dispute does not by itself return the fee. Signed monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. merchant_id (Required): string.
         * Merchant whose balance this transaction moved. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". net_money (Required): {@link MoneyValue}. Signed net
         * amount of the movement: amount_money minus fee_money in the same currency. Signed
         * monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * occurred_at (Required): string. When the balance movement happened. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary} or null.
         * The order, inlined when you request expand=order. null when expanded and the transaction
         * has no order_id. Present only when `expand` includes `order`; `null` when expanded and
         * there is no related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An
         * order's summary fields, including status, payment and refund status, and pricing and
         * settlement amounts, returned when the order is expanded. order.anyOf[2] (Value): null.
         * order_id (Optional): string. The Flint order this movement relates to, such as the order
         * a payment was for. Absent when the movement isn't tied to an order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". payout_id (Optional): string. The payout that carried
         * this balance transaction to your bank. Set once, when that payout's contents are
         * prepared, and never changed afterward, including if the payout later fails or is
         * reversed. Absent until then, and on transactions no payout carries. Example:
         * "po_01KEZF7C00PXK8XREWJA6K4FGV". related_balance_transaction_ids (Required): Array of
         * string. Earlier balance transactions this one is linked to, including the exact payment
         * principal a refund returns, the payout transaction that a payout_failure,
         * payout_cancellation, or payout_reversal returns, or the collection a
         * merchant_billing_collection_reversal reverses. Empty when there are none.
         * related_balance_transaction_ids[] (Value): string. Example:
         * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". related_resource (Optional): {@link
         * ResourceReference}. The Flint resource behind this movement: a payment_intent,
         * payment_split, refund, dispute, payout, payout_destination, merchant_billing_invoice, or
         * platform_fee_payout. Absent when the movement has none. A reference to another resource
         * by `resource_type` and `resource_id`. status (Required): string. Whether the funds can
         * be paid out yet: pending until they become available, then available. Only these two
         * values appear, and the change to available sends balance_transaction.updated. Value
         * enum: "pending", "available". type (Required): string. Kind of balance movement.
         * Unmapped movement types are returned as other. Value enum: "inbound_payout",
         * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
         * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
         * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release",
         * "adjustment", "merchant_billing_collection", "merchant_billing_collection_reversal",
         * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
         * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
         * "payment_split_failure", "seller_shortfall_coverage",
         * "seller_shortfall_coverage_reversal", "other".
         */
        "object": {
            /**
             * Signed gross amount of this balance movement, before any fee. Signed monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "amount_money": MoneyValue;
            /**
             * When the funds become, or became, available to pay out. Present on pending
             * transactions as the expected time; status says whether they are available now.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "available_at"?: string;
            /**
             * Stable identifier of this balance transaction. Example:
             * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             */
            "balance_transaction_id": string;
            /**
             * ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example:
             * "USD".
             */
            "currency": string;
            /**
             * Short text describing the movement, from Flint or your processor. Use it for
             * display, not for matching.
             */
            "description"?: string;
            /**
             * Fee sources on a payment charged a platform fee or a processor fee billed directly
             * to the connected account. Amounts are zero or positive and sum to the magnitude of
             * fee_money. These are the original charges; later refunds do not reduce them. Absent
             * on other movements. [] (Value): {@link BalanceTransactionFeeDetail}. One fee source
             * on a payment's balance transaction, with its original charged amount and the
             * platform fee and partner app identifiers when applicable.
             */
            "fee_details"?: Array<BalanceTransactionFeeDetail>;
            /**
             * Fee deducted from this balance movement. On payments, this is processing_fee_money
             * plus every add-on fee in add_on_fees plus platform_fee.amount_money when a partner
             * app charged a platform fee; the payment intent carries Flint's breakdown. When your
             * processor bills the connected account directly, this also includes the processor's
             * processing fee. On disputes and dispute reversals, this includes the processor's
             * dispute fee charged to your balance or actually returned to it. Charges are
             * positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has a
             * net amount of -5700. A won dispute does not by itself return the fee. Signed
             * monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "fee_money": MoneyValue;
            /**
             * Merchant whose balance this transaction moved. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Signed net amount of the movement: amount_money minus fee_money in the same
             * currency. Signed monetary amount represented as integer minor units plus an ISO 4217
             * currency code.
             */
            "net_money": MoneyValue;
            /**
             * When the balance movement happened. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "occurred_at": string;
            /**
             * The order, inlined when you request expand=order. null when expanded and the
             * transaction has no order_id. Present only when `expand` includes `order`; `null`
             * when expanded and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummary}. An order's summary fields, including status, payment and
             * refund status, and pricing and settlement amounts, returned when the order is
             * expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The Flint order this movement relates to, such as the order a payment was for.
             * Absent when the movement isn't tied to an order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id"?: string;
            /**
             * The payout that carried this balance transaction to your bank. Set once, when that
             * payout's contents are prepared, and never changed afterward, including if the payout
             * later fails or is reversed. Absent until then, and on transactions no payout
             * carries. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
             */
            "payout_id"?: string;
            /**
             * Earlier balance transactions this one is linked to, including the exact payment
             * principal a refund returns, the payout transaction that a payout_failure,
             * payout_cancellation, or payout_reversal returns, or the collection a
             * merchant_billing_collection_reversal reverses. Empty when there are none. []
             * (Value): string. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             */
            "related_balance_transaction_ids": Array<string>;
            /**
             * The Flint resource behind this movement: a payment_intent, payment_split, refund,
             * dispute, payout, payout_destination, merchant_billing_invoice, or
             * platform_fee_payout. Absent when the movement has none. A reference to another
             * resource by `resource_type` and `resource_id`.
             */
            "related_resource"?: ResourceReference;
            /**
             * Whether the funds can be paid out yet: pending until they become available, then
             * available. Only these two values appear, and the change to available sends
             * balance_transaction.updated. Value enum: "pending", "available".
             */
            "status": "pending" | "available" | (string & {});
            /**
             * Kind of balance movement. Unmapped movement types are returned as other. Value enum:
             * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
             * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
             * "payout_cancellation", "payout_reversal", "payout_advance",
             * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
             * "merchant_billing_collection", "merchant_billing_collection_reversal",
             * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
             * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
             * "payment_split_failure", "seller_shortfall_coverage",
             * "seller_shortfall_coverage_reversal", "other".
             */
            "type": "inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {});
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "balance_transaction.created". */
    "event_type"?: "balance_transaction.created";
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
 * The `balance_transaction.created` webhook payload for the `merchant` event source. Fields shared
 * by merchant webhook payloads.
 */
export type BalanceTransactionCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.amount_money (Required): {@link MoneyValue}. Signed gross amount
     * of this balance movement, before any fee. Signed monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.available_at (Optional): string. When the
     * funds become, or became, available to pay out. Present on pending transactions as the
     * expected time; status says whether they are available now. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.balance_transaction_id (Required): string. Stable identifier
     * of this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". object.currency
     * (Required): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD". object.description (Optional): string. Short text describing the movement,
     * from Flint or your processor. Use it for display, not for matching. object.fee_details
     * (Optional): Array of {@link BalanceTransactionFeeDetail}. Fee sources on a payment charged a
     * platform fee or a processor fee billed directly to the connected account. Amounts are zero
     * or positive and sum to the magnitude of fee_money. These are the original charges; later
     * refunds do not reduce them. Absent on other movements. object.fee_details[] (Value): {@link
     * BalanceTransactionFeeDetail}. One fee source on a payment's balance transaction, with its
     * original charged amount and the platform fee and partner app identifiers when applicable.
     * object.fee_money (Required): {@link MoneyValue}. Fee deducted from this balance movement. On
     * payments, this is processing_fee_money plus every add-on fee in add_on_fees plus
     * platform_fee.amount_money when a partner app charged a platform fee; the payment intent
     * carries Flint's breakdown. When your processor bills the connected account directly, this
     * also includes the processor's processing fee. On disputes and dispute reversals, this
     * includes the processor's dispute fee charged to your balance or actually returned to it.
     * Charges are positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has
     * a net amount of -5700. A won dispute does not by itself return the fee. Signed monetary
     * amount represented as integer minor units plus an ISO 4217 currency code. object.merchant_id
     * (Required): string. Merchant whose balance this transaction moved. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.net_money (Required): {@link MoneyValue}. Signed
     * net amount of the movement: amount_money minus fee_money in the same currency. Signed
     * monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * object.occurred_at (Required): string. When the balance movement happened. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.order (Optional): {@link
     * ExpandedOrderSummary} or null. The order, inlined when you request expand=order. null when
     * expanded and the transaction has no order_id. Present only when `expand` includes `order`;
     * `null` when expanded and there is no related order. object.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummary}. An order's summary fields, including status, payment and refund
     * status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order.anyOf[2] (Value): null. object.order_id (Optional): string. The Flint order
     * this movement relates to, such as the order a payment was for. Absent when the movement
     * isn't tied to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payout_id
     * (Optional): string. The payout that carried this balance transaction to your bank. Set once,
     * when that payout's contents are prepared, and never changed afterward, including if the
     * payout later fails or is reversed. Absent until then, and on transactions no payout carries.
     * Example: "po_01KEZF7C00PXK8XREWJA6K4FGV". object.related_balance_transaction_ids (Required):
     * Array of string. Earlier balance transactions this one is linked to, including the exact
     * payment principal a refund returns, the payout transaction that a payout_failure,
     * payout_cancellation, or payout_reversal returns, or the collection a
     * merchant_billing_collection_reversal reverses. Empty when there are none.
     * object.related_balance_transaction_ids[] (Value): string. Example:
     * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". object.related_resource (Optional): {@link
     * ResourceReference}. The Flint resource behind this movement: a payment_intent,
     * payment_split, refund, dispute, payout, payout_destination, merchant_billing_invoice, or
     * platform_fee_payout. Absent when the movement has none. A reference to another resource by
     * `resource_type` and `resource_id`. object.status (Required): string. Whether the funds can
     * be paid out yet: pending until they become available, then available. Only these two values
     * appear, and the change to available sends balance_transaction.updated. Value enum:
     * "pending", "available". object.type (Required): string. Kind of balance movement. Unmapped
     * movement types are returned as other. Value enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * amount_money (Required): {@link MoneyValue}. Signed gross amount of this balance
         * movement, before any fee. Signed monetary amount represented as integer minor units plus
         * an ISO 4217 currency code. available_at (Optional): string. When the funds become, or
         * became, available to pay out. Present on pending transactions as the expected time;
         * status says whether they are available now. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". balance_transaction_id (Required): string. Stable identifier of
         * this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". currency
         * (Required): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern:
         * ^[A-Z]{3}$. Example: "USD". description (Optional): string. Short text describing the
         * movement, from Flint or your processor. Use it for display, not for matching.
         * fee_details (Optional): Array of {@link BalanceTransactionFeeDetail}. Fee sources on a
         * payment charged a platform fee or a processor fee billed directly to the connected
         * account. Amounts are zero or positive and sum to the magnitude of fee_money. These are
         * the original charges; later refunds do not reduce them. Absent on other movements.
         * fee_details[] (Value): {@link BalanceTransactionFeeDetail}. One fee source on a
         * payment's balance transaction, with its original charged amount and the platform fee and
         * partner app identifiers when applicable. fee_money (Required): {@link MoneyValue}. Fee
         * deducted from this balance movement. On payments, this is processing_fee_money plus
         * every add-on fee in add_on_fees plus platform_fee.amount_money when a partner app
         * charged a platform fee; the payment intent carries Flint's breakdown. When your
         * processor bills the connected account directly, this also includes the processor's
         * processing fee. On disputes and dispute reversals, this includes the processor's dispute
         * fee charged to your balance or actually returned to it. Charges are positive; returned
         * fees are negative. A dispute of -4200 with a fee of 1500 has a net amount of -5700. A
         * won dispute does not by itself return the fee. Signed monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. merchant_id (Required): string.
         * Merchant whose balance this transaction moved. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". net_money (Required): {@link MoneyValue}. Signed net
         * amount of the movement: amount_money minus fee_money in the same currency. Signed
         * monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * occurred_at (Required): string. When the balance movement happened. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary} or null.
         * The order, inlined when you request expand=order. null when expanded and the transaction
         * has no order_id. Present only when `expand` includes `order`; `null` when expanded and
         * there is no related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An
         * order's summary fields, including status, payment and refund status, and pricing and
         * settlement amounts, returned when the order is expanded. order.anyOf[2] (Value): null.
         * order_id (Optional): string. The Flint order this movement relates to, such as the order
         * a payment was for. Absent when the movement isn't tied to an order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". payout_id (Optional): string. The payout that carried
         * this balance transaction to your bank. Set once, when that payout's contents are
         * prepared, and never changed afterward, including if the payout later fails or is
         * reversed. Absent until then, and on transactions no payout carries. Example:
         * "po_01KEZF7C00PXK8XREWJA6K4FGV". related_balance_transaction_ids (Required): Array of
         * string. Earlier balance transactions this one is linked to, including the exact payment
         * principal a refund returns, the payout transaction that a payout_failure,
         * payout_cancellation, or payout_reversal returns, or the collection a
         * merchant_billing_collection_reversal reverses. Empty when there are none.
         * related_balance_transaction_ids[] (Value): string. Example:
         * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". related_resource (Optional): {@link
         * ResourceReference}. The Flint resource behind this movement: a payment_intent,
         * payment_split, refund, dispute, payout, payout_destination, merchant_billing_invoice, or
         * platform_fee_payout. Absent when the movement has none. A reference to another resource
         * by `resource_type` and `resource_id`. status (Required): string. Whether the funds can
         * be paid out yet: pending until they become available, then available. Only these two
         * values appear, and the change to available sends balance_transaction.updated. Value
         * enum: "pending", "available". type (Required): string. Kind of balance movement.
         * Unmapped movement types are returned as other. Value enum: "inbound_payout",
         * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
         * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
         * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release",
         * "adjustment", "merchant_billing_collection", "merchant_billing_collection_reversal",
         * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
         * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
         * "payment_split_failure", "seller_shortfall_coverage",
         * "seller_shortfall_coverage_reversal", "other".
         */
        "object": {
            /**
             * Signed gross amount of this balance movement, before any fee. Signed monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "amount_money": MoneyValue;
            /**
             * When the funds become, or became, available to pay out. Present on pending
             * transactions as the expected time; status says whether they are available now.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "available_at"?: string;
            /**
             * Stable identifier of this balance transaction. Example:
             * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             */
            "balance_transaction_id": string;
            /**
             * ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example:
             * "USD".
             */
            "currency": string;
            /**
             * Short text describing the movement, from Flint or your processor. Use it for
             * display, not for matching.
             */
            "description"?: string;
            /**
             * Fee sources on a payment charged a platform fee or a processor fee billed directly
             * to the connected account. Amounts are zero or positive and sum to the magnitude of
             * fee_money. These are the original charges; later refunds do not reduce them. Absent
             * on other movements. [] (Value): {@link BalanceTransactionFeeDetail}. One fee source
             * on a payment's balance transaction, with its original charged amount and the
             * platform fee and partner app identifiers when applicable.
             */
            "fee_details"?: Array<BalanceTransactionFeeDetail>;
            /**
             * Fee deducted from this balance movement. On payments, this is processing_fee_money
             * plus every add-on fee in add_on_fees plus platform_fee.amount_money when a partner
             * app charged a platform fee; the payment intent carries Flint's breakdown. When your
             * processor bills the connected account directly, this also includes the processor's
             * processing fee. On disputes and dispute reversals, this includes the processor's
             * dispute fee charged to your balance or actually returned to it. Charges are
             * positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has a
             * net amount of -5700. A won dispute does not by itself return the fee. Signed
             * monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "fee_money": MoneyValue;
            /**
             * Merchant whose balance this transaction moved. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Signed net amount of the movement: amount_money minus fee_money in the same
             * currency. Signed monetary amount represented as integer minor units plus an ISO 4217
             * currency code.
             */
            "net_money": MoneyValue;
            /**
             * When the balance movement happened. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "occurred_at": string;
            /**
             * The order, inlined when you request expand=order. null when expanded and the
             * transaction has no order_id. Present only when `expand` includes `order`; `null`
             * when expanded and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummary}. An order's summary fields, including status, payment and
             * refund status, and pricing and settlement amounts, returned when the order is
             * expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The Flint order this movement relates to, such as the order a payment was for.
             * Absent when the movement isn't tied to an order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id"?: string;
            /**
             * The payout that carried this balance transaction to your bank. Set once, when that
             * payout's contents are prepared, and never changed afterward, including if the payout
             * later fails or is reversed. Absent until then, and on transactions no payout
             * carries. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
             */
            "payout_id"?: string;
            /**
             * Earlier balance transactions this one is linked to, including the exact payment
             * principal a refund returns, the payout transaction that a payout_failure,
             * payout_cancellation, or payout_reversal returns, or the collection a
             * merchant_billing_collection_reversal reverses. Empty when there are none. []
             * (Value): string. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             */
            "related_balance_transaction_ids": Array<string>;
            /**
             * The Flint resource behind this movement: a payment_intent, payment_split, refund,
             * dispute, payout, payout_destination, merchant_billing_invoice, or
             * platform_fee_payout. Absent when the movement has none. A reference to another
             * resource by `resource_type` and `resource_id`.
             */
            "related_resource"?: ResourceReference;
            /**
             * Whether the funds can be paid out yet: pending until they become available, then
             * available. Only these two values appear, and the change to available sends
             * balance_transaction.updated. Value enum: "pending", "available".
             */
            "status": "pending" | "available" | (string & {});
            /**
             * Kind of balance movement. Unmapped movement types are returned as other. Value enum:
             * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
             * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
             * "payout_cancellation", "payout_reversal", "payout_advance",
             * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
             * "merchant_billing_collection", "merchant_billing_collection_reversal",
             * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
             * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
             * "payment_split_failure", "seller_shortfall_coverage",
             * "seller_shortfall_coverage_reversal", "other".
             */
            "type": "inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {});
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "balance_transaction.created". */
    "event_type"?: "balance_transaction.created";
});
/**
 * One fee source on a payment's balance transaction, with its original charged amount and the
 * platform fee and partner app identifiers when applicable.
 */
export type BalanceTransactionFeeDetail = {
    /**
     * This source's share of the payment's original fee_money, in the same currency. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * The partner app that charged the platform fee. Present for platform_fee. Example:
     * "papp_01KEZF7C00Y8VMXYZ1GNPP3WHV".
     */
    "partner_app_id"?: string;
    /**
     * The platform fee charged on this payment. Present for platform_fee. Example:
     * "pfee_01KEZF7C00JHAZN19B3MMW0R3A".
     */
    "platform_fee_id"?: string;
    /** Who charged this fee. Value enum: "flint", "platform_fee", "processor_fee". */
    "type": "flint" | "platform_fee" | "processor_fee" | (string & {});
};
export type BalanceTransactionFeeDetailPreviousAttributes = {
    /**
     * This source's share of the payment's original fee_money, in the same currency. anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The partner app that charged the platform fee. Present for platform_fee. anyOf[1] (Value):
     * string. The partner app that charged the platform fee. Present for platform_fee. Example:
     * "papp_01KEZF7C00Y8VMXYZ1GNPP3WHV". anyOf[2] (Value): null.
     */
    "partner_app_id"?: ((string) | (null));
    /**
     * The platform fee charged on this payment. Present for platform_fee. anyOf[1] (Value):
     * string. The platform fee charged on this payment. Present for platform_fee. Example:
     * "pfee_01KEZF7C00JHAZN19B3MMW0R3A". anyOf[2] (Value): null.
     */
    "platform_fee_id"?: ((string) | (null));
    /**
     * Who charged this fee. Value enum: "flint", "platform_fee", "processor_fee". anyOf[1]
     * (Value): string. Who charged this fee. Value enum: "flint", "platform_fee", "processor_fee".
     * anyOf[2] (Value): null.
     */
    "type"?: (("flint" | "platform_fee" | "processor_fee" | (string & {})) | (null));
};
/** A page of `BalanceTransaction` objects. */
export type BalanceTransactionListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BalanceTransaction}. A change to the merchant's balance.
     */
    "data": Array<BalanceTransaction>;
    /**
     * Additional information about this response. Response metadata for money movement lists,
     * including request and trace IDs, warnings, and the state of the available history.
     */
    "meta"?: MoneyMovementListMeta;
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
/** A response containing `BalanceTransaction` data. */
export type BalanceTransactionResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A change to the
     * merchant's balance.
     */
    "data": BalanceTransaction;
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
export type BalanceTransactionUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "amount_money": MoneyValue;
            "available_at"?: string;
            "balance_transaction_id": string;
            "currency": string;
            "description"?: string;
            "fee_details"?: Array<BalanceTransactionFeeDetail>;
            "fee_money": MoneyValue;
            "merchant_id": string;
            "net_money": MoneyValue;
            "occurred_at": string;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id"?: string;
            "payout_id"?: string;
            "related_balance_transaction_ids": Array<string>;
            "related_resource"?: ResourceReference;
            "status": "pending" | "available" | (string & {});
            "type": "inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "available_at"?: ((string) | (null));
            "balance_transaction_id"?: ((string) | (null));
            "currency"?: ((string) | (null));
            "description"?: ((string) | (null));
            "fee_details"?: ((Array<BalanceTransactionFeeDetailPreviousAttributes>) | (null));
            "fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "net_money"?: ((MoneyValuePreviousAttributes) | (null));
            "occurred_at"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "payout_id"?: ((string) | (null));
            "related_balance_transaction_ids"?: ((Array<string>) | (null));
            "related_resource"?: ((ResourceReferencePreviousAttributes) | (null));
            "status"?: (("pending" | "available" | (string & {})) | (null));
            "type"?: (("inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {}))
                | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "balance_transaction.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "amount_money": MoneyValue;
            "available_at"?: string;
            "balance_transaction_id": string;
            "currency": string;
            "description"?: string;
            "fee_details"?: Array<BalanceTransactionFeeDetail>;
            "fee_money": MoneyValue;
            "merchant_id": string;
            "net_money": MoneyValue;
            "occurred_at": string;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id"?: string;
            "payout_id"?: string;
            "related_balance_transaction_ids": Array<string>;
            "related_resource"?: ResourceReference;
            "status": "pending" | "available" | (string & {});
            "type": "inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "available_at"?: ((string) | (null));
            "balance_transaction_id"?: ((string) | (null));
            "currency"?: ((string) | (null));
            "description"?: ((string) | (null));
            "fee_details"?: ((Array<BalanceTransactionFeeDetailPreviousAttributes>) | (null));
            "fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "net_money"?: ((MoneyValuePreviousAttributes) | (null));
            "occurred_at"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "payout_id"?: ((string) | (null));
            "related_balance_transaction_ids"?: ((Array<string>) | (null));
            "related_resource"?: ((ResourceReferencePreviousAttributes) | (null));
            "status"?: (("pending" | "available" | (string & {})) | (null));
            "type"?: (("inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {}))
                | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "balance_transaction.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "balance_transaction.updated";
});
/**
 * The `balance_transaction.updated` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type BalanceTransactionUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.amount_money (Required): {@link MoneyValue}. Signed gross amount
     * of this balance movement, before any fee. Signed monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.available_at (Optional): string. When the
     * funds become, or became, available to pay out. Present on pending transactions as the
     * expected time; status says whether they are available now. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.balance_transaction_id (Required): string. Stable identifier
     * of this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". object.currency
     * (Required): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD". object.description (Optional): string. Short text describing the movement,
     * from Flint or your processor. Use it for display, not for matching. object.fee_details
     * (Optional): Array of {@link BalanceTransactionFeeDetail}. Fee sources on a payment charged a
     * platform fee or a processor fee billed directly to the connected account. Amounts are zero
     * or positive and sum to the magnitude of fee_money. These are the original charges; later
     * refunds do not reduce them. Absent on other movements. object.fee_details[] (Value): {@link
     * BalanceTransactionFeeDetail}. One fee source on a payment's balance transaction, with its
     * original charged amount and the platform fee and partner app identifiers when applicable.
     * object.fee_money (Required): {@link MoneyValue}. Fee deducted from this balance movement. On
     * payments, this is processing_fee_money plus every add-on fee in add_on_fees plus
     * platform_fee.amount_money when a partner app charged a platform fee; the payment intent
     * carries Flint's breakdown. When your processor bills the connected account directly, this
     * also includes the processor's processing fee. On disputes and dispute reversals, this
     * includes the processor's dispute fee charged to your balance or actually returned to it.
     * Charges are positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has
     * a net amount of -5700. A won dispute does not by itself return the fee. Signed monetary
     * amount represented as integer minor units plus an ISO 4217 currency code. object.merchant_id
     * (Required): string. Merchant whose balance this transaction moved. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.net_money (Required): {@link MoneyValue}. Signed
     * net amount of the movement: amount_money minus fee_money in the same currency. Signed
     * monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * object.occurred_at (Required): string. When the balance movement happened. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.order (Optional): {@link
     * ExpandedOrderSummary} or null. The order, inlined when you request expand=order. null when
     * expanded and the transaction has no order_id. Present only when `expand` includes `order`;
     * `null` when expanded and there is no related order. object.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummary}. An order's summary fields, including status, payment and refund
     * status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order.anyOf[2] (Value): null. object.order_id (Optional): string. The Flint order
     * this movement relates to, such as the order a payment was for. Absent when the movement
     * isn't tied to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payout_id
     * (Optional): string. The payout that carried this balance transaction to your bank. Set once,
     * when that payout's contents are prepared, and never changed afterward, including if the
     * payout later fails or is reversed. Absent until then, and on transactions no payout carries.
     * Example: "po_01KEZF7C00PXK8XREWJA6K4FGV". object.related_balance_transaction_ids (Required):
     * Array of string. Earlier balance transactions this one is linked to, including the exact
     * payment principal a refund returns, the payout transaction that a payout_failure,
     * payout_cancellation, or payout_reversal returns, or the collection a
     * merchant_billing_collection_reversal reverses. Empty when there are none.
     * object.related_balance_transaction_ids[] (Value): string. Example:
     * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". object.related_resource (Optional): {@link
     * ResourceReference}. The Flint resource behind this movement: a payment_intent,
     * payment_split, refund, dispute, payout, payout_destination, merchant_billing_invoice, or
     * platform_fee_payout. Absent when the movement has none. A reference to another resource by
     * `resource_type` and `resource_id`. object.status (Required): string. Whether the funds can
     * be paid out yet: pending until they become available, then available. Only these two values
     * appear, and the change to available sends balance_transaction.updated. Value enum:
     * "pending", "available". object.type (Required): string. Kind of balance movement. Unmapped
     * movement types are returned as other. Value enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other". previous_attributes (Optional): object. Previous values of changed top-level fields
     * in data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.amount_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Signed gross amount of this balance movement, before any fee.
     * previous_attributes.amount_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.amount_money.anyOf[2] (Value): null. previous_attributes.available_at
     * (Optional): string or null. When the funds become, or became, available to pay out. Present
     * on pending transactions as the expected time; status says whether they are available now.
     * previous_attributes.available_at.anyOf[1] (Value): string. When the funds become, or became,
     * available to pay out. Present on pending transactions as the expected time; status says
     * whether they are available now. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.available_at.anyOf[2] (Value): null.
     * previous_attributes.balance_transaction_id (Optional): string or null. Stable identifier of
     * this balance transaction. previous_attributes.balance_transaction_id.anyOf[1] (Value):
     * string. Stable identifier of this balance transaction. Example:
     * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". previous_attributes.balance_transaction_id.anyOf[2]
     * (Value): null. previous_attributes.currency (Optional): string or null. ISO 4217 currency
     * code. previous_attributes.currency.anyOf[1] (Value): string. ISO 4217 currency code.
     * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     * previous_attributes.currency.anyOf[2] (Value): null. previous_attributes.description
     * (Optional): string or null. Short text describing the movement, from Flint or your
     * processor. Use it for display, not for matching. previous_attributes.description.anyOf[1]
     * (Value): string. Short text describing the movement, from Flint or your processor. Use it
     * for display, not for matching. previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.fee_details (Optional): Array of {@link
     * BalanceTransactionFeeDetailPreviousAttributes} or null. Fee sources on a payment charged a
     * platform fee or a processor fee billed directly to the connected account. Amounts are zero
     * or positive and sum to the magnitude of fee_money. These are the original charges; later
     * refunds do not reduce them. Absent on other movements.
     * previous_attributes.fee_details.anyOf[1] (Value): Array of {@link
     * BalanceTransactionFeeDetailPreviousAttributes}. Fee sources on a payment charged a platform
     * fee or a processor fee billed directly to the connected account. Amounts are zero or
     * positive and sum to the magnitude of fee_money. These are the original charges; later
     * refunds do not reduce them. Absent on other movements.
     * previous_attributes.fee_details.anyOf[1][] (Value): {@link
     * BalanceTransactionFeeDetailPreviousAttributes}. previous_attributes.fee_details.anyOf[2]
     * (Value): null. previous_attributes.fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Fee deducted from this balance movement. On payments,
     * this is processing_fee_money plus every add-on fee in add_on_fees plus
     * platform_fee.amount_money when a partner app charged a platform fee; the payment intent
     * carries Flint's breakdown. When your processor bills the connected account directly, this
     * also includes the processor's processing fee. On disputes and dispute reversals, this
     * includes the processor's dispute fee charged to your balance or actually returned to it.
     * Charges are positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has
     * a net amount of -5700. A won dispute does not by itself return the fee.
     * previous_attributes.fee_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.fee_money.anyOf[2] (Value): null. previous_attributes.merchant_id
     * (Optional): string or null. Merchant whose balance this transaction moved.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. Merchant whose balance this
     * transaction moved. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.net_money
     * (Optional): {@link MoneyValuePreviousAttributes} or null. Signed net amount of the movement:
     * amount_money minus fee_money in the same currency. previous_attributes.net_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}. previous_attributes.net_money.anyOf[2]
     * (Value): null. previous_attributes.occurred_at (Optional): string or null. When the balance
     * movement happened. previous_attributes.occurred_at.anyOf[1] (Value): string. When the
     * balance movement happened. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.occurred_at.anyOf[2] (Value): null. previous_attributes.order
     * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The order, inlined when
     * you request expand=order. null when expanded and the transaction has no order_id. Present
     * only when `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The Flint order this movement relates to, such as the order a payment was
     * for. Absent when the movement isn't tied to an order. previous_attributes.order_id.anyOf[1]
     * (Value): string. The Flint order this movement relates to, such as the order a payment was
     * for. Absent when the movement isn't tied to an order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.payout_id (Optional): string or null. The payout that carried this
     * balance transaction to your bank. Set once, when that payout's contents are prepared, and
     * never changed afterward, including if the payout later fails or is reversed. Absent until
     * then, and on transactions no payout carries. previous_attributes.payout_id.anyOf[1] (Value):
     * string. The payout that carried this balance transaction to your bank. Set once, when that
     * payout's contents are prepared, and never changed afterward, including if the payout later
     * fails or is reversed. Absent until then, and on transactions no payout carries. Example:
     * "po_01KEZF7C00PXK8XREWJA6K4FGV". previous_attributes.payout_id.anyOf[2] (Value): null.
     * previous_attributes.related_balance_transaction_ids (Optional): Array of string or null.
     * Earlier balance transactions this one is linked to, including the exact payment principal a
     * refund returns, the payout transaction that a payout_failure, payout_cancellation, or
     * payout_reversal returns, or the collection a merchant_billing_collection_reversal reverses.
     * Empty when there are none. previous_attributes.related_balance_transaction_ids.anyOf[1]
     * (Value): Array of string. Earlier balance transactions this one is linked to, including the
     * exact payment principal a refund returns, the payout transaction that a payout_failure,
     * payout_cancellation, or payout_reversal returns, or the collection a
     * merchant_billing_collection_reversal reverses. Empty when there are none.
     * previous_attributes.related_balance_transaction_ids.anyOf[1][] (Value): string. Example:
     * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
     * previous_attributes.related_balance_transaction_ids.anyOf[2] (Value): null.
     * previous_attributes.related_resource (Optional): {@link ResourceReferencePreviousAttributes}
     * or null. The Flint resource behind this movement: a payment_intent, payment_split, refund,
     * dispute, payout, payout_destination, merchant_billing_invoice, or platform_fee_payout.
     * Absent when the movement has none. previous_attributes.related_resource.anyOf[1] (Value):
     * {@link ResourceReferencePreviousAttributes}. previous_attributes.related_resource.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Whether the funds can
     * be paid out yet: pending until they become available, then available. Only these two values
     * appear, and the change to available sends balance_transaction.updated. Value enum:
     * "pending", "available". previous_attributes.status.anyOf[1] (Value): string. Whether the
     * funds can be paid out yet: pending until they become available, then available. Only these
     * two values appear, and the change to available sends balance_transaction.updated. Value
     * enum: "pending", "available". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.type (Optional): string or null. Kind of balance movement. Unmapped
     * movement types are returned as other. Value enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other". previous_attributes.type.anyOf[1] (Value): string. Kind of balance movement.
     * Unmapped movement types are returned as other. Value enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other". previous_attributes.type.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * amount_money (Required): {@link MoneyValue}. Signed gross amount of this balance
         * movement, before any fee. Signed monetary amount represented as integer minor units plus
         * an ISO 4217 currency code. available_at (Optional): string. When the funds become, or
         * became, available to pay out. Present on pending transactions as the expected time;
         * status says whether they are available now. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". balance_transaction_id (Required): string. Stable identifier of
         * this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". currency
         * (Required): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern:
         * ^[A-Z]{3}$. Example: "USD". description (Optional): string. Short text describing the
         * movement, from Flint or your processor. Use it for display, not for matching.
         * fee_details (Optional): Array of {@link BalanceTransactionFeeDetail}. Fee sources on a
         * payment charged a platform fee or a processor fee billed directly to the connected
         * account. Amounts are zero or positive and sum to the magnitude of fee_money. These are
         * the original charges; later refunds do not reduce them. Absent on other movements.
         * fee_details[] (Value): {@link BalanceTransactionFeeDetail}. One fee source on a
         * payment's balance transaction, with its original charged amount and the platform fee and
         * partner app identifiers when applicable. fee_money (Required): {@link MoneyValue}. Fee
         * deducted from this balance movement. On payments, this is processing_fee_money plus
         * every add-on fee in add_on_fees plus platform_fee.amount_money when a partner app
         * charged a platform fee; the payment intent carries Flint's breakdown. When your
         * processor bills the connected account directly, this also includes the processor's
         * processing fee. On disputes and dispute reversals, this includes the processor's dispute
         * fee charged to your balance or actually returned to it. Charges are positive; returned
         * fees are negative. A dispute of -4200 with a fee of 1500 has a net amount of -5700. A
         * won dispute does not by itself return the fee. Signed monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. merchant_id (Required): string.
         * Merchant whose balance this transaction moved. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". net_money (Required): {@link MoneyValue}. Signed net
         * amount of the movement: amount_money minus fee_money in the same currency. Signed
         * monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * occurred_at (Required): string. When the balance movement happened. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary} or null.
         * The order, inlined when you request expand=order. null when expanded and the transaction
         * has no order_id. Present only when `expand` includes `order`; `null` when expanded and
         * there is no related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An
         * order's summary fields, including status, payment and refund status, and pricing and
         * settlement amounts, returned when the order is expanded. order.anyOf[2] (Value): null.
         * order_id (Optional): string. The Flint order this movement relates to, such as the order
         * a payment was for. Absent when the movement isn't tied to an order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". payout_id (Optional): string. The payout that carried
         * this balance transaction to your bank. Set once, when that payout's contents are
         * prepared, and never changed afterward, including if the payout later fails or is
         * reversed. Absent until then, and on transactions no payout carries. Example:
         * "po_01KEZF7C00PXK8XREWJA6K4FGV". related_balance_transaction_ids (Required): Array of
         * string. Earlier balance transactions this one is linked to, including the exact payment
         * principal a refund returns, the payout transaction that a payout_failure,
         * payout_cancellation, or payout_reversal returns, or the collection a
         * merchant_billing_collection_reversal reverses. Empty when there are none.
         * related_balance_transaction_ids[] (Value): string. Example:
         * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". related_resource (Optional): {@link
         * ResourceReference}. The Flint resource behind this movement: a payment_intent,
         * payment_split, refund, dispute, payout, payout_destination, merchant_billing_invoice, or
         * platform_fee_payout. Absent when the movement has none. A reference to another resource
         * by `resource_type` and `resource_id`. status (Required): string. Whether the funds can
         * be paid out yet: pending until they become available, then available. Only these two
         * values appear, and the change to available sends balance_transaction.updated. Value
         * enum: "pending", "available". type (Required): string. Kind of balance movement.
         * Unmapped movement types are returned as other. Value enum: "inbound_payout",
         * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
         * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
         * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release",
         * "adjustment", "merchant_billing_collection", "merchant_billing_collection_reversal",
         * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
         * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
         * "payment_split_failure", "seller_shortfall_coverage",
         * "seller_shortfall_coverage_reversal", "other".
         */
        "object": {
            /**
             * Signed gross amount of this balance movement, before any fee. Signed monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "amount_money": MoneyValue;
            /**
             * When the funds become, or became, available to pay out. Present on pending
             * transactions as the expected time; status says whether they are available now.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "available_at"?: string;
            /**
             * Stable identifier of this balance transaction. Example:
             * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             */
            "balance_transaction_id": string;
            /**
             * ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example:
             * "USD".
             */
            "currency": string;
            /**
             * Short text describing the movement, from Flint or your processor. Use it for
             * display, not for matching.
             */
            "description"?: string;
            /**
             * Fee sources on a payment charged a platform fee or a processor fee billed directly
             * to the connected account. Amounts are zero or positive and sum to the magnitude of
             * fee_money. These are the original charges; later refunds do not reduce them. Absent
             * on other movements. [] (Value): {@link BalanceTransactionFeeDetail}. One fee source
             * on a payment's balance transaction, with its original charged amount and the
             * platform fee and partner app identifiers when applicable.
             */
            "fee_details"?: Array<BalanceTransactionFeeDetail>;
            /**
             * Fee deducted from this balance movement. On payments, this is processing_fee_money
             * plus every add-on fee in add_on_fees plus platform_fee.amount_money when a partner
             * app charged a platform fee; the payment intent carries Flint's breakdown. When your
             * processor bills the connected account directly, this also includes the processor's
             * processing fee. On disputes and dispute reversals, this includes the processor's
             * dispute fee charged to your balance or actually returned to it. Charges are
             * positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has a
             * net amount of -5700. A won dispute does not by itself return the fee. Signed
             * monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "fee_money": MoneyValue;
            /**
             * Merchant whose balance this transaction moved. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Signed net amount of the movement: amount_money minus fee_money in the same
             * currency. Signed monetary amount represented as integer minor units plus an ISO 4217
             * currency code.
             */
            "net_money": MoneyValue;
            /**
             * When the balance movement happened. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "occurred_at": string;
            /**
             * The order, inlined when you request expand=order. null when expanded and the
             * transaction has no order_id. Present only when `expand` includes `order`; `null`
             * when expanded and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummary}. An order's summary fields, including status, payment and
             * refund status, and pricing and settlement amounts, returned when the order is
             * expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The Flint order this movement relates to, such as the order a payment was for.
             * Absent when the movement isn't tied to an order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id"?: string;
            /**
             * The payout that carried this balance transaction to your bank. Set once, when that
             * payout's contents are prepared, and never changed afterward, including if the payout
             * later fails or is reversed. Absent until then, and on transactions no payout
             * carries. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
             */
            "payout_id"?: string;
            /**
             * Earlier balance transactions this one is linked to, including the exact payment
             * principal a refund returns, the payout transaction that a payout_failure,
             * payout_cancellation, or payout_reversal returns, or the collection a
             * merchant_billing_collection_reversal reverses. Empty when there are none. []
             * (Value): string. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             */
            "related_balance_transaction_ids": Array<string>;
            /**
             * The Flint resource behind this movement: a payment_intent, payment_split, refund,
             * dispute, payout, payout_destination, merchant_billing_invoice, or
             * platform_fee_payout. Absent when the movement has none. A reference to another
             * resource by `resource_type` and `resource_id`.
             */
            "related_resource"?: ResourceReference;
            /**
             * Whether the funds can be paid out yet: pending until they become available, then
             * available. Only these two values appear, and the change to available sends
             * balance_transaction.updated. Value enum: "pending", "available".
             */
            "status": "pending" | "available" | (string & {});
            /**
             * Kind of balance movement. Unmapped movement types are returned as other. Value enum:
             * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
             * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
             * "payout_cancellation", "payout_reversal", "payout_advance",
             * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
             * "merchant_billing_collection", "merchant_billing_collection_reversal",
             * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
             * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
             * "payment_split_failure", "seller_shortfall_coverage",
             * "seller_shortfall_coverage_reversal", "other".
             */
            "type": "inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. amount_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Signed gross amount of this balance movement,
         * before any fee. amount_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * amount_money.anyOf[2] (Value): null. available_at (Optional): string or null. When the
         * funds become, or became, available to pay out. Present on pending transactions as the
         * expected time; status says whether they are available now. available_at.anyOf[1]
         * (Value): string. When the funds become, or became, available to pay out. Present on
         * pending transactions as the expected time; status says whether they are available now.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". available_at.anyOf[2] (Value): null.
         * balance_transaction_id (Optional): string or null. Stable identifier of this balance
         * transaction. balance_transaction_id.anyOf[1] (Value): string. Stable identifier of this
         * balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
         * balance_transaction_id.anyOf[2] (Value): null. currency (Optional): string or null. ISO
         * 4217 currency code. currency.anyOf[1] (Value): string. ISO 4217 currency code.
         * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". currency.anyOf[2]
         * (Value): null. description (Optional): string or null. Short text describing the
         * movement, from Flint or your processor. Use it for display, not for matching.
         * description.anyOf[1] (Value): string. Short text describing the movement, from Flint or
         * your processor. Use it for display, not for matching. description.anyOf[2] (Value):
         * null. fee_details (Optional): Array of {@link
         * BalanceTransactionFeeDetailPreviousAttributes} or null. Fee sources on a payment charged
         * a platform fee or a processor fee billed directly to the connected account. Amounts are
         * zero or positive and sum to the magnitude of fee_money. These are the original charges;
         * later refunds do not reduce them. Absent on other movements. fee_details.anyOf[1]
         * (Value): Array of {@link BalanceTransactionFeeDetailPreviousAttributes}. Fee sources on
         * a payment charged a platform fee or a processor fee billed directly to the connected
         * account. Amounts are zero or positive and sum to the magnitude of fee_money. These are
         * the original charges; later refunds do not reduce them. Absent on other movements.
         * fee_details.anyOf[1][] (Value): {@link BalanceTransactionFeeDetailPreviousAttributes}.
         * fee_details.anyOf[2] (Value): null. fee_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Fee deducted from this balance movement. On
         * payments, this is processing_fee_money plus every add-on fee in add_on_fees plus
         * platform_fee.amount_money when a partner app charged a platform fee; the payment intent
         * carries Flint's breakdown. When your processor bills the connected account directly,
         * this also includes the processor's processing fee. On disputes and dispute reversals,
         * this includes the processor's dispute fee charged to your balance or actually returned
         * to it. Charges are positive; returned fees are negative. A dispute of -4200 with a fee
         * of 1500 has a net amount of -5700. A won dispute does not by itself return the fee.
         * fee_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. fee_money.anyOf[2]
         * (Value): null. merchant_id (Optional): string or null. Merchant whose balance this
         * transaction moved. merchant_id.anyOf[1] (Value): string. Merchant whose balance this
         * transaction moved. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2]
         * (Value): null. net_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * Signed net amount of the movement: amount_money minus fee_money in the same currency.
         * net_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. net_money.anyOf[2]
         * (Value): null. occurred_at (Optional): string or null. When the balance movement
         * happened. occurred_at.anyOf[1] (Value): string. When the balance movement happened.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". occurred_at.anyOf[2] (Value): null.
         * order (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The order,
         * inlined when you request expand=order. null when expanded and the transaction has no
         * order_id. Present only when `expand` includes `order`; `null` when expanded and there is
         * no related order. order.anyOf[1] (Value): {@link
         * ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The Flint order this movement relates to, such as the order
         * a payment was for. Absent when the movement isn't tied to an order. order_id.anyOf[1]
         * (Value): string. The Flint order this movement relates to, such as the order a payment
         * was for. Absent when the movement isn't tied to an order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. payout_id (Optional):
         * string or null. The payout that carried this balance transaction to your bank. Set once,
         * when that payout's contents are prepared, and never changed afterward, including if the
         * payout later fails or is reversed. Absent until then, and on transactions no payout
         * carries. payout_id.anyOf[1] (Value): string. The payout that carried this balance
         * transaction to your bank. Set once, when that payout's contents are prepared, and never
         * changed afterward, including if the payout later fails or is reversed. Absent until
         * then, and on transactions no payout carries. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
         * payout_id.anyOf[2] (Value): null. related_balance_transaction_ids (Optional): Array of
         * string or null. Earlier balance transactions this one is linked to, including the exact
         * payment principal a refund returns, the payout transaction that a payout_failure,
         * payout_cancellation, or payout_reversal returns, or the collection a
         * merchant_billing_collection_reversal reverses. Empty when there are none.
         * related_balance_transaction_ids.anyOf[1] (Value): Array of string. Earlier balance
         * transactions this one is linked to, including the exact payment principal a refund
         * returns, the payout transaction that a payout_failure, payout_cancellation, or
         * payout_reversal returns, or the collection a merchant_billing_collection_reversal
         * reverses. Empty when there are none. related_balance_transaction_ids.anyOf[1][] (Value):
         * string. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
         * related_balance_transaction_ids.anyOf[2] (Value): null. related_resource (Optional):
         * {@link ResourceReferencePreviousAttributes} or null. The Flint resource behind this
         * movement: a payment_intent, payment_split, refund, dispute, payout, payout_destination,
         * merchant_billing_invoice, or platform_fee_payout. Absent when the movement has none.
         * related_resource.anyOf[1] (Value): {@link ResourceReferencePreviousAttributes}.
         * related_resource.anyOf[2] (Value): null. status (Optional): string or null. Whether the
         * funds can be paid out yet: pending until they become available, then available. Only
         * these two values appear, and the change to available sends balance_transaction.updated.
         * Value enum: "pending", "available". status.anyOf[1] (Value): string. Whether the funds
         * can be paid out yet: pending until they become available, then available. Only these two
         * values appear, and the change to available sends balance_transaction.updated. Value
         * enum: "pending", "available". status.anyOf[2] (Value): null. type (Optional): string or
         * null. Kind of balance movement. Unmapped movement types are returned as other. Value
         * enum: "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
         * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
         * "payout_cancellation", "payout_reversal", "payout_advance", "payout_advance_funding",
         * "reserve_hold", "reserve_release", "adjustment", "merchant_billing_collection",
         * "merchant_billing_collection_reversal", "platform_fee_refund", "platform_fee_payout",
         * "platform_fee_payout_reversal", "payment_split", "payment_split_reversal",
         * "payment_split_reinstatement", "payment_split_failure", "seller_shortfall_coverage",
         * "seller_shortfall_coverage_reversal", "other". type.anyOf[1] (Value): string. Kind of
         * balance movement. Unmapped movement types are returned as other. Value enum:
         * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
         * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
         * "payout_cancellation", "payout_reversal", "payout_advance", "payout_advance_funding",
         * "reserve_hold", "reserve_release", "adjustment", "merchant_billing_collection",
         * "merchant_billing_collection_reversal", "platform_fee_refund", "platform_fee_payout",
         * "platform_fee_payout_reversal", "payment_split", "payment_split_reversal",
         * "payment_split_reinstatement", "payment_split_failure", "seller_shortfall_coverage",
         * "seller_shortfall_coverage_reversal", "other". type.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Signed gross amount of this balance movement, before any fee. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When the funds become, or became, available to pay out. Present on pending
             * transactions as the expected time; status says whether they are available now.
             * anyOf[1] (Value): string. When the funds become, or became, available to pay out.
             * Present on pending transactions as the expected time; status says whether they are
             * available now. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "available_at"?: ((string) | (null));
            /**
             * Stable identifier of this balance transaction. anyOf[1] (Value): string. Stable
             * identifier of this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             * anyOf[2] (Value): null.
             */
            "balance_transaction_id"?: ((string) | (null));
            /**
             * ISO 4217 currency code. anyOf[1] (Value): string. ISO 4217 currency code. minLength:
             * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". anyOf[2] (Value): null.
             */
            "currency"?: ((string) | (null));
            /**
             * Short text describing the movement, from Flint or your processor. Use it for
             * display, not for matching. anyOf[1] (Value): string. Short text describing the
             * movement, from Flint or your processor. Use it for display, not for matching.
             * anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Fee sources on a payment charged a platform fee or a processor fee billed directly
             * to the connected account. Amounts are zero or positive and sum to the magnitude of
             * fee_money. These are the original charges; later refunds do not reduce them. Absent
             * on other movements. anyOf[1] (Value): Array of {@link
             * BalanceTransactionFeeDetailPreviousAttributes}. Fee sources on a payment charged a
             * platform fee or a processor fee billed directly to the connected account. Amounts
             * are zero or positive and sum to the magnitude of fee_money. These are the original
             * charges; later refunds do not reduce them. Absent on other movements. anyOf[1][]
             * (Value): {@link BalanceTransactionFeeDetailPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "fee_details"?: ((Array<BalanceTransactionFeeDetailPreviousAttributes>) | (null));
            /**
             * Fee deducted from this balance movement. On payments, this is processing_fee_money
             * plus every add-on fee in add_on_fees plus platform_fee.amount_money when a partner
             * app charged a platform fee; the payment intent carries Flint's breakdown. When your
             * processor bills the connected account directly, this also includes the processor's
             * processing fee. On disputes and dispute reversals, this includes the processor's
             * dispute fee charged to your balance or actually returned to it. Charges are
             * positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has a
             * net amount of -5700. A won dispute does not by itself return the fee. anyOf[1]
             * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Merchant whose balance this transaction moved. anyOf[1] (Value): string. Merchant
             * whose balance this transaction moved. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Signed net amount of the movement: amount_money minus fee_money in the same
             * currency. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "net_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When the balance movement happened. anyOf[1] (Value): string. When the balance
             * movement happened. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "occurred_at"?: ((string) | (null));
            /**
             * The order, inlined when you request expand=order. null when expanded and the
             * transaction has no order_id. Present only when `expand` includes `order`; `null`
             * when expanded and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The Flint order this movement relates to, such as the order a payment was for.
             * Absent when the movement isn't tied to an order. anyOf[1] (Value): string. The Flint
             * order this movement relates to, such as the order a payment was for. Absent when the
             * movement isn't tied to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2]
             * (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The payout that carried this balance transaction to your bank. Set once, when that
             * payout's contents are prepared, and never changed afterward, including if the payout
             * later fails or is reversed. Absent until then, and on transactions no payout
             * carries. anyOf[1] (Value): string. The payout that carried this balance transaction
             * to your bank. Set once, when that payout's contents are prepared, and never changed
             * afterward, including if the payout later fails or is reversed. Absent until then,
             * and on transactions no payout carries. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
             * anyOf[2] (Value): null.
             */
            "payout_id"?: ((string) | (null));
            /**
             * Earlier balance transactions this one is linked to, including the exact payment
             * principal a refund returns, the payout transaction that a payout_failure,
             * payout_cancellation, or payout_reversal returns, or the collection a
             * merchant_billing_collection_reversal reverses. Empty when there are none. anyOf[1]
             * (Value): Array of string. Earlier balance transactions this one is linked to,
             * including the exact payment principal a refund returns, the payout transaction that
             * a payout_failure, payout_cancellation, or payout_reversal returns, or the collection
             * a merchant_billing_collection_reversal reverses. Empty when there are none.
             * anyOf[1][] (Value): string. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". anyOf[2]
             * (Value): null.
             */
            "related_balance_transaction_ids"?: ((Array<string>) | (null));
            /**
             * The Flint resource behind this movement: a payment_intent, payment_split, refund,
             * dispute, payout, payout_destination, merchant_billing_invoice, or
             * platform_fee_payout. Absent when the movement has none. anyOf[1] (Value): {@link
             * ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "related_resource"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * Whether the funds can be paid out yet: pending until they become available, then
             * available. Only these two values appear, and the change to available sends
             * balance_transaction.updated. Value enum: "pending", "available". anyOf[1] (Value):
             * string. Whether the funds can be paid out yet: pending until they become available,
             * then available. Only these two values appear, and the change to available sends
             * balance_transaction.updated. Value enum: "pending", "available". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "available" | (string & {})) | (null));
            /**
             * Kind of balance movement. Unmapped movement types are returned as other. Value enum:
             * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
             * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
             * "payout_cancellation", "payout_reversal", "payout_advance",
             * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
             * "merchant_billing_collection", "merchant_billing_collection_reversal",
             * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
             * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
             * "payment_split_failure", "seller_shortfall_coverage",
             * "seller_shortfall_coverage_reversal", "other". anyOf[1] (Value): string. Kind of
             * balance movement. Unmapped movement types are returned as other. Value enum:
             * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
             * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
             * "payout_cancellation", "payout_reversal", "payout_advance",
             * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
             * "merchant_billing_collection", "merchant_billing_collection_reversal",
             * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
             * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
             * "payment_split_failure", "seller_shortfall_coverage",
             * "seller_shortfall_coverage_reversal", "other". anyOf[2] (Value): null.
             */
            "type"?: (("inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {}))
                | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "balance_transaction.updated". */
    "event_type"?: "balance_transaction.updated";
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
 * The `balance_transaction.updated` webhook payload for the `merchant` event source. Fields shared
 * by merchant webhook payloads.
 */
export type BalanceTransactionUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.amount_money (Required): {@link MoneyValue}. Signed gross amount
     * of this balance movement, before any fee. Signed monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.available_at (Optional): string. When the
     * funds become, or became, available to pay out. Present on pending transactions as the
     * expected time; status says whether they are available now. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.balance_transaction_id (Required): string. Stable identifier
     * of this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". object.currency
     * (Required): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD". object.description (Optional): string. Short text describing the movement,
     * from Flint or your processor. Use it for display, not for matching. object.fee_details
     * (Optional): Array of {@link BalanceTransactionFeeDetail}. Fee sources on a payment charged a
     * platform fee or a processor fee billed directly to the connected account. Amounts are zero
     * or positive and sum to the magnitude of fee_money. These are the original charges; later
     * refunds do not reduce them. Absent on other movements. object.fee_details[] (Value): {@link
     * BalanceTransactionFeeDetail}. One fee source on a payment's balance transaction, with its
     * original charged amount and the platform fee and partner app identifiers when applicable.
     * object.fee_money (Required): {@link MoneyValue}. Fee deducted from this balance movement. On
     * payments, this is processing_fee_money plus every add-on fee in add_on_fees plus
     * platform_fee.amount_money when a partner app charged a platform fee; the payment intent
     * carries Flint's breakdown. When your processor bills the connected account directly, this
     * also includes the processor's processing fee. On disputes and dispute reversals, this
     * includes the processor's dispute fee charged to your balance or actually returned to it.
     * Charges are positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has
     * a net amount of -5700. A won dispute does not by itself return the fee. Signed monetary
     * amount represented as integer minor units plus an ISO 4217 currency code. object.merchant_id
     * (Required): string. Merchant whose balance this transaction moved. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.net_money (Required): {@link MoneyValue}. Signed
     * net amount of the movement: amount_money minus fee_money in the same currency. Signed
     * monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * object.occurred_at (Required): string. When the balance movement happened. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.order (Optional): {@link
     * ExpandedOrderSummary} or null. The order, inlined when you request expand=order. null when
     * expanded and the transaction has no order_id. Present only when `expand` includes `order`;
     * `null` when expanded and there is no related order. object.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummary}. An order's summary fields, including status, payment and refund
     * status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order.anyOf[2] (Value): null. object.order_id (Optional): string. The Flint order
     * this movement relates to, such as the order a payment was for. Absent when the movement
     * isn't tied to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payout_id
     * (Optional): string. The payout that carried this balance transaction to your bank. Set once,
     * when that payout's contents are prepared, and never changed afterward, including if the
     * payout later fails or is reversed. Absent until then, and on transactions no payout carries.
     * Example: "po_01KEZF7C00PXK8XREWJA6K4FGV". object.related_balance_transaction_ids (Required):
     * Array of string. Earlier balance transactions this one is linked to, including the exact
     * payment principal a refund returns, the payout transaction that a payout_failure,
     * payout_cancellation, or payout_reversal returns, or the collection a
     * merchant_billing_collection_reversal reverses. Empty when there are none.
     * object.related_balance_transaction_ids[] (Value): string. Example:
     * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". object.related_resource (Optional): {@link
     * ResourceReference}. The Flint resource behind this movement: a payment_intent,
     * payment_split, refund, dispute, payout, payout_destination, merchant_billing_invoice, or
     * platform_fee_payout. Absent when the movement has none. A reference to another resource by
     * `resource_type` and `resource_id`. object.status (Required): string. Whether the funds can
     * be paid out yet: pending until they become available, then available. Only these two values
     * appear, and the change to available sends balance_transaction.updated. Value enum:
     * "pending", "available". object.type (Required): string. Kind of balance movement. Unmapped
     * movement types are returned as other. Value enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other". previous_attributes (Optional): object. Previous values of changed top-level fields
     * in data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.amount_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Signed gross amount of this balance movement, before any fee.
     * previous_attributes.amount_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.amount_money.anyOf[2] (Value): null. previous_attributes.available_at
     * (Optional): string or null. When the funds become, or became, available to pay out. Present
     * on pending transactions as the expected time; status says whether they are available now.
     * previous_attributes.available_at.anyOf[1] (Value): string. When the funds become, or became,
     * available to pay out. Present on pending transactions as the expected time; status says
     * whether they are available now. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.available_at.anyOf[2] (Value): null.
     * previous_attributes.balance_transaction_id (Optional): string or null. Stable identifier of
     * this balance transaction. previous_attributes.balance_transaction_id.anyOf[1] (Value):
     * string. Stable identifier of this balance transaction. Example:
     * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". previous_attributes.balance_transaction_id.anyOf[2]
     * (Value): null. previous_attributes.currency (Optional): string or null. ISO 4217 currency
     * code. previous_attributes.currency.anyOf[1] (Value): string. ISO 4217 currency code.
     * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     * previous_attributes.currency.anyOf[2] (Value): null. previous_attributes.description
     * (Optional): string or null. Short text describing the movement, from Flint or your
     * processor. Use it for display, not for matching. previous_attributes.description.anyOf[1]
     * (Value): string. Short text describing the movement, from Flint or your processor. Use it
     * for display, not for matching. previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.fee_details (Optional): Array of {@link
     * BalanceTransactionFeeDetailPreviousAttributes} or null. Fee sources on a payment charged a
     * platform fee or a processor fee billed directly to the connected account. Amounts are zero
     * or positive and sum to the magnitude of fee_money. These are the original charges; later
     * refunds do not reduce them. Absent on other movements.
     * previous_attributes.fee_details.anyOf[1] (Value): Array of {@link
     * BalanceTransactionFeeDetailPreviousAttributes}. Fee sources on a payment charged a platform
     * fee or a processor fee billed directly to the connected account. Amounts are zero or
     * positive and sum to the magnitude of fee_money. These are the original charges; later
     * refunds do not reduce them. Absent on other movements.
     * previous_attributes.fee_details.anyOf[1][] (Value): {@link
     * BalanceTransactionFeeDetailPreviousAttributes}. previous_attributes.fee_details.anyOf[2]
     * (Value): null. previous_attributes.fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Fee deducted from this balance movement. On payments,
     * this is processing_fee_money plus every add-on fee in add_on_fees plus
     * platform_fee.amount_money when a partner app charged a platform fee; the payment intent
     * carries Flint's breakdown. When your processor bills the connected account directly, this
     * also includes the processor's processing fee. On disputes and dispute reversals, this
     * includes the processor's dispute fee charged to your balance or actually returned to it.
     * Charges are positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has
     * a net amount of -5700. A won dispute does not by itself return the fee.
     * previous_attributes.fee_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.fee_money.anyOf[2] (Value): null. previous_attributes.merchant_id
     * (Optional): string or null. Merchant whose balance this transaction moved.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. Merchant whose balance this
     * transaction moved. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.net_money
     * (Optional): {@link MoneyValuePreviousAttributes} or null. Signed net amount of the movement:
     * amount_money minus fee_money in the same currency. previous_attributes.net_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}. previous_attributes.net_money.anyOf[2]
     * (Value): null. previous_attributes.occurred_at (Optional): string or null. When the balance
     * movement happened. previous_attributes.occurred_at.anyOf[1] (Value): string. When the
     * balance movement happened. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.occurred_at.anyOf[2] (Value): null. previous_attributes.order
     * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The order, inlined when
     * you request expand=order. null when expanded and the transaction has no order_id. Present
     * only when `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The Flint order this movement relates to, such as the order a payment was
     * for. Absent when the movement isn't tied to an order. previous_attributes.order_id.anyOf[1]
     * (Value): string. The Flint order this movement relates to, such as the order a payment was
     * for. Absent when the movement isn't tied to an order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.payout_id (Optional): string or null. The payout that carried this
     * balance transaction to your bank. Set once, when that payout's contents are prepared, and
     * never changed afterward, including if the payout later fails or is reversed. Absent until
     * then, and on transactions no payout carries. previous_attributes.payout_id.anyOf[1] (Value):
     * string. The payout that carried this balance transaction to your bank. Set once, when that
     * payout's contents are prepared, and never changed afterward, including if the payout later
     * fails or is reversed. Absent until then, and on transactions no payout carries. Example:
     * "po_01KEZF7C00PXK8XREWJA6K4FGV". previous_attributes.payout_id.anyOf[2] (Value): null.
     * previous_attributes.related_balance_transaction_ids (Optional): Array of string or null.
     * Earlier balance transactions this one is linked to, including the exact payment principal a
     * refund returns, the payout transaction that a payout_failure, payout_cancellation, or
     * payout_reversal returns, or the collection a merchant_billing_collection_reversal reverses.
     * Empty when there are none. previous_attributes.related_balance_transaction_ids.anyOf[1]
     * (Value): Array of string. Earlier balance transactions this one is linked to, including the
     * exact payment principal a refund returns, the payout transaction that a payout_failure,
     * payout_cancellation, or payout_reversal returns, or the collection a
     * merchant_billing_collection_reversal reverses. Empty when there are none.
     * previous_attributes.related_balance_transaction_ids.anyOf[1][] (Value): string. Example:
     * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
     * previous_attributes.related_balance_transaction_ids.anyOf[2] (Value): null.
     * previous_attributes.related_resource (Optional): {@link ResourceReferencePreviousAttributes}
     * or null. The Flint resource behind this movement: a payment_intent, payment_split, refund,
     * dispute, payout, payout_destination, merchant_billing_invoice, or platform_fee_payout.
     * Absent when the movement has none. previous_attributes.related_resource.anyOf[1] (Value):
     * {@link ResourceReferencePreviousAttributes}. previous_attributes.related_resource.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Whether the funds can
     * be paid out yet: pending until they become available, then available. Only these two values
     * appear, and the change to available sends balance_transaction.updated. Value enum:
     * "pending", "available". previous_attributes.status.anyOf[1] (Value): string. Whether the
     * funds can be paid out yet: pending until they become available, then available. Only these
     * two values appear, and the change to available sends balance_transaction.updated. Value
     * enum: "pending", "available". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.type (Optional): string or null. Kind of balance movement. Unmapped
     * movement types are returned as other. Value enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other". previous_attributes.type.anyOf[1] (Value): string. Kind of balance movement.
     * Unmapped movement types are returned as other. Value enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other". previous_attributes.type.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * amount_money (Required): {@link MoneyValue}. Signed gross amount of this balance
         * movement, before any fee. Signed monetary amount represented as integer minor units plus
         * an ISO 4217 currency code. available_at (Optional): string. When the funds become, or
         * became, available to pay out. Present on pending transactions as the expected time;
         * status says whether they are available now. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". balance_transaction_id (Required): string. Stable identifier of
         * this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". currency
         * (Required): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern:
         * ^[A-Z]{3}$. Example: "USD". description (Optional): string. Short text describing the
         * movement, from Flint or your processor. Use it for display, not for matching.
         * fee_details (Optional): Array of {@link BalanceTransactionFeeDetail}. Fee sources on a
         * payment charged a platform fee or a processor fee billed directly to the connected
         * account. Amounts are zero or positive and sum to the magnitude of fee_money. These are
         * the original charges; later refunds do not reduce them. Absent on other movements.
         * fee_details[] (Value): {@link BalanceTransactionFeeDetail}. One fee source on a
         * payment's balance transaction, with its original charged amount and the platform fee and
         * partner app identifiers when applicable. fee_money (Required): {@link MoneyValue}. Fee
         * deducted from this balance movement. On payments, this is processing_fee_money plus
         * every add-on fee in add_on_fees plus platform_fee.amount_money when a partner app
         * charged a platform fee; the payment intent carries Flint's breakdown. When your
         * processor bills the connected account directly, this also includes the processor's
         * processing fee. On disputes and dispute reversals, this includes the processor's dispute
         * fee charged to your balance or actually returned to it. Charges are positive; returned
         * fees are negative. A dispute of -4200 with a fee of 1500 has a net amount of -5700. A
         * won dispute does not by itself return the fee. Signed monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. merchant_id (Required): string.
         * Merchant whose balance this transaction moved. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". net_money (Required): {@link MoneyValue}. Signed net
         * amount of the movement: amount_money minus fee_money in the same currency. Signed
         * monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * occurred_at (Required): string. When the balance movement happened. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary} or null.
         * The order, inlined when you request expand=order. null when expanded and the transaction
         * has no order_id. Present only when `expand` includes `order`; `null` when expanded and
         * there is no related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An
         * order's summary fields, including status, payment and refund status, and pricing and
         * settlement amounts, returned when the order is expanded. order.anyOf[2] (Value): null.
         * order_id (Optional): string. The Flint order this movement relates to, such as the order
         * a payment was for. Absent when the movement isn't tied to an order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". payout_id (Optional): string. The payout that carried
         * this balance transaction to your bank. Set once, when that payout's contents are
         * prepared, and never changed afterward, including if the payout later fails or is
         * reversed. Absent until then, and on transactions no payout carries. Example:
         * "po_01KEZF7C00PXK8XREWJA6K4FGV". related_balance_transaction_ids (Required): Array of
         * string. Earlier balance transactions this one is linked to, including the exact payment
         * principal a refund returns, the payout transaction that a payout_failure,
         * payout_cancellation, or payout_reversal returns, or the collection a
         * merchant_billing_collection_reversal reverses. Empty when there are none.
         * related_balance_transaction_ids[] (Value): string. Example:
         * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". related_resource (Optional): {@link
         * ResourceReference}. The Flint resource behind this movement: a payment_intent,
         * payment_split, refund, dispute, payout, payout_destination, merchant_billing_invoice, or
         * platform_fee_payout. Absent when the movement has none. A reference to another resource
         * by `resource_type` and `resource_id`. status (Required): string. Whether the funds can
         * be paid out yet: pending until they become available, then available. Only these two
         * values appear, and the change to available sends balance_transaction.updated. Value
         * enum: "pending", "available". type (Required): string. Kind of balance movement.
         * Unmapped movement types are returned as other. Value enum: "inbound_payout",
         * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
         * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
         * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release",
         * "adjustment", "merchant_billing_collection", "merchant_billing_collection_reversal",
         * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
         * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
         * "payment_split_failure", "seller_shortfall_coverage",
         * "seller_shortfall_coverage_reversal", "other".
         */
        "object": {
            /**
             * Signed gross amount of this balance movement, before any fee. Signed monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "amount_money": MoneyValue;
            /**
             * When the funds become, or became, available to pay out. Present on pending
             * transactions as the expected time; status says whether they are available now.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "available_at"?: string;
            /**
             * Stable identifier of this balance transaction. Example:
             * "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             */
            "balance_transaction_id": string;
            /**
             * ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example:
             * "USD".
             */
            "currency": string;
            /**
             * Short text describing the movement, from Flint or your processor. Use it for
             * display, not for matching.
             */
            "description"?: string;
            /**
             * Fee sources on a payment charged a platform fee or a processor fee billed directly
             * to the connected account. Amounts are zero or positive and sum to the magnitude of
             * fee_money. These are the original charges; later refunds do not reduce them. Absent
             * on other movements. [] (Value): {@link BalanceTransactionFeeDetail}. One fee source
             * on a payment's balance transaction, with its original charged amount and the
             * platform fee and partner app identifiers when applicable.
             */
            "fee_details"?: Array<BalanceTransactionFeeDetail>;
            /**
             * Fee deducted from this balance movement. On payments, this is processing_fee_money
             * plus every add-on fee in add_on_fees plus platform_fee.amount_money when a partner
             * app charged a platform fee; the payment intent carries Flint's breakdown. When your
             * processor bills the connected account directly, this also includes the processor's
             * processing fee. On disputes and dispute reversals, this includes the processor's
             * dispute fee charged to your balance or actually returned to it. Charges are
             * positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has a
             * net amount of -5700. A won dispute does not by itself return the fee. Signed
             * monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "fee_money": MoneyValue;
            /**
             * Merchant whose balance this transaction moved. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Signed net amount of the movement: amount_money minus fee_money in the same
             * currency. Signed monetary amount represented as integer minor units plus an ISO 4217
             * currency code.
             */
            "net_money": MoneyValue;
            /**
             * When the balance movement happened. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "occurred_at": string;
            /**
             * The order, inlined when you request expand=order. null when expanded and the
             * transaction has no order_id. Present only when `expand` includes `order`; `null`
             * when expanded and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummary}. An order's summary fields, including status, payment and
             * refund status, and pricing and settlement amounts, returned when the order is
             * expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The Flint order this movement relates to, such as the order a payment was for.
             * Absent when the movement isn't tied to an order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id"?: string;
            /**
             * The payout that carried this balance transaction to your bank. Set once, when that
             * payout's contents are prepared, and never changed afterward, including if the payout
             * later fails or is reversed. Absent until then, and on transactions no payout
             * carries. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
             */
            "payout_id"?: string;
            /**
             * Earlier balance transactions this one is linked to, including the exact payment
             * principal a refund returns, the payout transaction that a payout_failure,
             * payout_cancellation, or payout_reversal returns, or the collection a
             * merchant_billing_collection_reversal reverses. Empty when there are none. []
             * (Value): string. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             */
            "related_balance_transaction_ids": Array<string>;
            /**
             * The Flint resource behind this movement: a payment_intent, payment_split, refund,
             * dispute, payout, payout_destination, merchant_billing_invoice, or
             * platform_fee_payout. Absent when the movement has none. A reference to another
             * resource by `resource_type` and `resource_id`.
             */
            "related_resource"?: ResourceReference;
            /**
             * Whether the funds can be paid out yet: pending until they become available, then
             * available. Only these two values appear, and the change to available sends
             * balance_transaction.updated. Value enum: "pending", "available".
             */
            "status": "pending" | "available" | (string & {});
            /**
             * Kind of balance movement. Unmapped movement types are returned as other. Value enum:
             * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
             * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
             * "payout_cancellation", "payout_reversal", "payout_advance",
             * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
             * "merchant_billing_collection", "merchant_billing_collection_reversal",
             * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
             * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
             * "payment_split_failure", "seller_shortfall_coverage",
             * "seller_shortfall_coverage_reversal", "other".
             */
            "type": "inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. amount_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Signed gross amount of this balance movement,
         * before any fee. amount_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * amount_money.anyOf[2] (Value): null. available_at (Optional): string or null. When the
         * funds become, or became, available to pay out. Present on pending transactions as the
         * expected time; status says whether they are available now. available_at.anyOf[1]
         * (Value): string. When the funds become, or became, available to pay out. Present on
         * pending transactions as the expected time; status says whether they are available now.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". available_at.anyOf[2] (Value): null.
         * balance_transaction_id (Optional): string or null. Stable identifier of this balance
         * transaction. balance_transaction_id.anyOf[1] (Value): string. Stable identifier of this
         * balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
         * balance_transaction_id.anyOf[2] (Value): null. currency (Optional): string or null. ISO
         * 4217 currency code. currency.anyOf[1] (Value): string. ISO 4217 currency code.
         * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". currency.anyOf[2]
         * (Value): null. description (Optional): string or null. Short text describing the
         * movement, from Flint or your processor. Use it for display, not for matching.
         * description.anyOf[1] (Value): string. Short text describing the movement, from Flint or
         * your processor. Use it for display, not for matching. description.anyOf[2] (Value):
         * null. fee_details (Optional): Array of {@link
         * BalanceTransactionFeeDetailPreviousAttributes} or null. Fee sources on a payment charged
         * a platform fee or a processor fee billed directly to the connected account. Amounts are
         * zero or positive and sum to the magnitude of fee_money. These are the original charges;
         * later refunds do not reduce them. Absent on other movements. fee_details.anyOf[1]
         * (Value): Array of {@link BalanceTransactionFeeDetailPreviousAttributes}. Fee sources on
         * a payment charged a platform fee or a processor fee billed directly to the connected
         * account. Amounts are zero or positive and sum to the magnitude of fee_money. These are
         * the original charges; later refunds do not reduce them. Absent on other movements.
         * fee_details.anyOf[1][] (Value): {@link BalanceTransactionFeeDetailPreviousAttributes}.
         * fee_details.anyOf[2] (Value): null. fee_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Fee deducted from this balance movement. On
         * payments, this is processing_fee_money plus every add-on fee in add_on_fees plus
         * platform_fee.amount_money when a partner app charged a platform fee; the payment intent
         * carries Flint's breakdown. When your processor bills the connected account directly,
         * this also includes the processor's processing fee. On disputes and dispute reversals,
         * this includes the processor's dispute fee charged to your balance or actually returned
         * to it. Charges are positive; returned fees are negative. A dispute of -4200 with a fee
         * of 1500 has a net amount of -5700. A won dispute does not by itself return the fee.
         * fee_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. fee_money.anyOf[2]
         * (Value): null. merchant_id (Optional): string or null. Merchant whose balance this
         * transaction moved. merchant_id.anyOf[1] (Value): string. Merchant whose balance this
         * transaction moved. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2]
         * (Value): null. net_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * Signed net amount of the movement: amount_money minus fee_money in the same currency.
         * net_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. net_money.anyOf[2]
         * (Value): null. occurred_at (Optional): string or null. When the balance movement
         * happened. occurred_at.anyOf[1] (Value): string. When the balance movement happened.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". occurred_at.anyOf[2] (Value): null.
         * order (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The order,
         * inlined when you request expand=order. null when expanded and the transaction has no
         * order_id. Present only when `expand` includes `order`; `null` when expanded and there is
         * no related order. order.anyOf[1] (Value): {@link
         * ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The Flint order this movement relates to, such as the order
         * a payment was for. Absent when the movement isn't tied to an order. order_id.anyOf[1]
         * (Value): string. The Flint order this movement relates to, such as the order a payment
         * was for. Absent when the movement isn't tied to an order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. payout_id (Optional):
         * string or null. The payout that carried this balance transaction to your bank. Set once,
         * when that payout's contents are prepared, and never changed afterward, including if the
         * payout later fails or is reversed. Absent until then, and on transactions no payout
         * carries. payout_id.anyOf[1] (Value): string. The payout that carried this balance
         * transaction to your bank. Set once, when that payout's contents are prepared, and never
         * changed afterward, including if the payout later fails or is reversed. Absent until
         * then, and on transactions no payout carries. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
         * payout_id.anyOf[2] (Value): null. related_balance_transaction_ids (Optional): Array of
         * string or null. Earlier balance transactions this one is linked to, including the exact
         * payment principal a refund returns, the payout transaction that a payout_failure,
         * payout_cancellation, or payout_reversal returns, or the collection a
         * merchant_billing_collection_reversal reverses. Empty when there are none.
         * related_balance_transaction_ids.anyOf[1] (Value): Array of string. Earlier balance
         * transactions this one is linked to, including the exact payment principal a refund
         * returns, the payout transaction that a payout_failure, payout_cancellation, or
         * payout_reversal returns, or the collection a merchant_billing_collection_reversal
         * reverses. Empty when there are none. related_balance_transaction_ids.anyOf[1][] (Value):
         * string. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
         * related_balance_transaction_ids.anyOf[2] (Value): null. related_resource (Optional):
         * {@link ResourceReferencePreviousAttributes} or null. The Flint resource behind this
         * movement: a payment_intent, payment_split, refund, dispute, payout, payout_destination,
         * merchant_billing_invoice, or platform_fee_payout. Absent when the movement has none.
         * related_resource.anyOf[1] (Value): {@link ResourceReferencePreviousAttributes}.
         * related_resource.anyOf[2] (Value): null. status (Optional): string or null. Whether the
         * funds can be paid out yet: pending until they become available, then available. Only
         * these two values appear, and the change to available sends balance_transaction.updated.
         * Value enum: "pending", "available". status.anyOf[1] (Value): string. Whether the funds
         * can be paid out yet: pending until they become available, then available. Only these two
         * values appear, and the change to available sends balance_transaction.updated. Value
         * enum: "pending", "available". status.anyOf[2] (Value): null. type (Optional): string or
         * null. Kind of balance movement. Unmapped movement types are returned as other. Value
         * enum: "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
         * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
         * "payout_cancellation", "payout_reversal", "payout_advance", "payout_advance_funding",
         * "reserve_hold", "reserve_release", "adjustment", "merchant_billing_collection",
         * "merchant_billing_collection_reversal", "platform_fee_refund", "platform_fee_payout",
         * "platform_fee_payout_reversal", "payment_split", "payment_split_reversal",
         * "payment_split_reinstatement", "payment_split_failure", "seller_shortfall_coverage",
         * "seller_shortfall_coverage_reversal", "other". type.anyOf[1] (Value): string. Kind of
         * balance movement. Unmapped movement types are returned as other. Value enum:
         * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
         * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
         * "payout_cancellation", "payout_reversal", "payout_advance", "payout_advance_funding",
         * "reserve_hold", "reserve_release", "adjustment", "merchant_billing_collection",
         * "merchant_billing_collection_reversal", "platform_fee_refund", "platform_fee_payout",
         * "platform_fee_payout_reversal", "payment_split", "payment_split_reversal",
         * "payment_split_reinstatement", "payment_split_failure", "seller_shortfall_coverage",
         * "seller_shortfall_coverage_reversal", "other". type.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Signed gross amount of this balance movement, before any fee. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When the funds become, or became, available to pay out. Present on pending
             * transactions as the expected time; status says whether they are available now.
             * anyOf[1] (Value): string. When the funds become, or became, available to pay out.
             * Present on pending transactions as the expected time; status says whether they are
             * available now. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "available_at"?: ((string) | (null));
            /**
             * Stable identifier of this balance transaction. anyOf[1] (Value): string. Stable
             * identifier of this balance transaction. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ".
             * anyOf[2] (Value): null.
             */
            "balance_transaction_id"?: ((string) | (null));
            /**
             * ISO 4217 currency code. anyOf[1] (Value): string. ISO 4217 currency code. minLength:
             * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". anyOf[2] (Value): null.
             */
            "currency"?: ((string) | (null));
            /**
             * Short text describing the movement, from Flint or your processor. Use it for
             * display, not for matching. anyOf[1] (Value): string. Short text describing the
             * movement, from Flint or your processor. Use it for display, not for matching.
             * anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Fee sources on a payment charged a platform fee or a processor fee billed directly
             * to the connected account. Amounts are zero or positive and sum to the magnitude of
             * fee_money. These are the original charges; later refunds do not reduce them. Absent
             * on other movements. anyOf[1] (Value): Array of {@link
             * BalanceTransactionFeeDetailPreviousAttributes}. Fee sources on a payment charged a
             * platform fee or a processor fee billed directly to the connected account. Amounts
             * are zero or positive and sum to the magnitude of fee_money. These are the original
             * charges; later refunds do not reduce them. Absent on other movements. anyOf[1][]
             * (Value): {@link BalanceTransactionFeeDetailPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "fee_details"?: ((Array<BalanceTransactionFeeDetailPreviousAttributes>) | (null));
            /**
             * Fee deducted from this balance movement. On payments, this is processing_fee_money
             * plus every add-on fee in add_on_fees plus platform_fee.amount_money when a partner
             * app charged a platform fee; the payment intent carries Flint's breakdown. When your
             * processor bills the connected account directly, this also includes the processor's
             * processing fee. On disputes and dispute reversals, this includes the processor's
             * dispute fee charged to your balance or actually returned to it. Charges are
             * positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has a
             * net amount of -5700. A won dispute does not by itself return the fee. anyOf[1]
             * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Merchant whose balance this transaction moved. anyOf[1] (Value): string. Merchant
             * whose balance this transaction moved. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Signed net amount of the movement: amount_money minus fee_money in the same
             * currency. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "net_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When the balance movement happened. anyOf[1] (Value): string. When the balance
             * movement happened. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "occurred_at"?: ((string) | (null));
            /**
             * The order, inlined when you request expand=order. null when expanded and the
             * transaction has no order_id. Present only when `expand` includes `order`; `null`
             * when expanded and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The Flint order this movement relates to, such as the order a payment was for.
             * Absent when the movement isn't tied to an order. anyOf[1] (Value): string. The Flint
             * order this movement relates to, such as the order a payment was for. Absent when the
             * movement isn't tied to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2]
             * (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The payout that carried this balance transaction to your bank. Set once, when that
             * payout's contents are prepared, and never changed afterward, including if the payout
             * later fails or is reversed. Absent until then, and on transactions no payout
             * carries. anyOf[1] (Value): string. The payout that carried this balance transaction
             * to your bank. Set once, when that payout's contents are prepared, and never changed
             * afterward, including if the payout later fails or is reversed. Absent until then,
             * and on transactions no payout carries. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
             * anyOf[2] (Value): null.
             */
            "payout_id"?: ((string) | (null));
            /**
             * Earlier balance transactions this one is linked to, including the exact payment
             * principal a refund returns, the payout transaction that a payout_failure,
             * payout_cancellation, or payout_reversal returns, or the collection a
             * merchant_billing_collection_reversal reverses. Empty when there are none. anyOf[1]
             * (Value): Array of string. Earlier balance transactions this one is linked to,
             * including the exact payment principal a refund returns, the payout transaction that
             * a payout_failure, payout_cancellation, or payout_reversal returns, or the collection
             * a merchant_billing_collection_reversal reverses. Empty when there are none.
             * anyOf[1][] (Value): string. Example: "btxn_01KEZF7C00H1Z82CMFWWXMZGHZ". anyOf[2]
             * (Value): null.
             */
            "related_balance_transaction_ids"?: ((Array<string>) | (null));
            /**
             * The Flint resource behind this movement: a payment_intent, payment_split, refund,
             * dispute, payout, payout_destination, merchant_billing_invoice, or
             * platform_fee_payout. Absent when the movement has none. anyOf[1] (Value): {@link
             * ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "related_resource"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * Whether the funds can be paid out yet: pending until they become available, then
             * available. Only these two values appear, and the change to available sends
             * balance_transaction.updated. Value enum: "pending", "available". anyOf[1] (Value):
             * string. Whether the funds can be paid out yet: pending until they become available,
             * then available. Only these two values appear, and the change to available sends
             * balance_transaction.updated. Value enum: "pending", "available". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "available" | (string & {})) | (null));
            /**
             * Kind of balance movement. Unmapped movement types are returned as other. Value enum:
             * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
             * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
             * "payout_cancellation", "payout_reversal", "payout_advance",
             * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
             * "merchant_billing_collection", "merchant_billing_collection_reversal",
             * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
             * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
             * "payment_split_failure", "seller_shortfall_coverage",
             * "seller_shortfall_coverage_reversal", "other". anyOf[1] (Value): string. Kind of
             * balance movement. Unmapped movement types are returned as other. Value enum:
             * "inbound_payout", "inbound_payout_failure", "payment", "refund", "dispute",
             * "dispute_reversal", "return", "recovery", "payout", "payout_failure",
             * "payout_cancellation", "payout_reversal", "payout_advance",
             * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
             * "merchant_billing_collection", "merchant_billing_collection_reversal",
             * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
             * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
             * "payment_split_failure", "seller_shortfall_coverage",
             * "seller_shortfall_coverage_reversal", "other". anyOf[2] (Value): null.
             */
            "type"?: (("inbound_payout"
                | "inbound_payout_failure"
                | "payment"
                | "refund"
                | "dispute"
                | "dispute_reversal"
                | "return"
                | "recovery"
                | "payout"
                | "payout_failure"
                | "payout_cancellation"
                | "payout_reversal"
                | "payout_advance"
                | "payout_advance_funding"
                | "reserve_hold"
                | "reserve_release"
                | "adjustment"
                | "merchant_billing_collection"
                | "merchant_billing_collection_reversal"
                | "platform_fee_refund"
                | "platform_fee_payout"
                | "platform_fee_payout_reversal"
                | "payment_split"
                | "payment_split_reversal"
                | "payment_split_reinstatement"
                | "payment_split_failure"
                | "seller_shortfall_coverage"
                | "seller_shortfall_coverage_reversal"
                | "other"
                | (string & {}))
                | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "balance_transaction.updated". */
    "event_type"?: "balance_transaction.updated";
});
export type BalanceTransactionsGetParams = {
    /**
     * Include related objects in the response. Supported expansions: order. Expansion requires
     * money_movement.balance_transactions.read plus commerce.orders.read. Limits: at most 10
     * unique expand paths per request. [] enum: "order". Value enum: "order". anyOf[1] (Value):
     * Array of string. [] enum: "order". anyOf[1][] (Value): string. Value enum: "order". anyOf[2]
     * (Value): string. Value enum: "order".
     */
    "expand"?: InputValue<("order") | readonly ("order")[]>;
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
export type BalanceTransactionsListParams = {
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". */
    "currency"?: InputValue<string>;
    /**
     * Lists the balance transactions this payout carried, newest first. Their `net_money` sums to
     * the payout's `amount_money`. Works in any payout status once the payout's contents are
     * prepared, usually minutes after it is created. Returns `503 SERVICE_UNAVAILABLE` with
     * `Retry-After` while they are prepared, and `409 ACTION_NOT_ALLOWED` with `reason:
     * not_itemized` for a payout that doesn't list its contents, such as a manual payout. pattern:
     * ^po_[0-9A-HJKMNP-TV-Z]{26}$. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
     */
    "payout_id"?: InputValue<string>;
    /**
     * Exact-match filter on `order_id`. pattern: ^ord_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: InputValue<string>;
    /**
     * Include related objects in the response. Supported expansions: order. Each expansion
     * resolves with one batched lookup per page. Expansion requires
     * money_movement.balance_transactions.read plus commerce.orders.read. Limits: at most 10
     * unique expand paths per request. [] enum: "order". Value enum: "order". anyOf[1] (Value):
     * Array of string. [] enum: "order". anyOf[1][] (Value): string. Value enum: "order". anyOf[2]
     * (Value): string. Value enum: "order".
     */
    "expand"?: InputValue<("order") | readonly ("order")[]>;
    /**
     * Optional balance transaction type filter. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "inbound_payout", "inbound_payout_failure", "payment", "refund",
     * "dispute", "dispute_reversal", "return", "recovery", "payout", "payout_failure",
     * "payout_cancellation", "payout_reversal", "payout_advance", "payout_advance_funding",
     * "reserve_hold", "reserve_release", "adjustment", "merchant_billing_collection",
     * "merchant_billing_collection_reversal", "platform_fee_refund", "platform_fee_payout",
     * "platform_fee_payout_reversal", "payment_split", "payment_split_reversal",
     * "payment_split_reinstatement", "payment_split_failure", "seller_shortfall_coverage",
     * "seller_shortfall_coverage_reversal", "other". Value enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "inbound_payout",
     * "inbound_payout_failure", "payment", "refund", "dispute", "dispute_reversal", "return",
     * "recovery", "payout", "payout_failure", "payout_cancellation", "payout_reversal",
     * "payout_advance", "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other". anyOf[1][] (Value): string. Value enum: "inbound_payout", "inbound_payout_failure",
     * "payment", "refund", "dispute", "dispute_reversal", "return", "recovery", "payout",
     * "payout_failure", "payout_cancellation", "payout_reversal", "payout_advance",
     * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other". anyOf[2] (Value): string. Value enum: "inbound_payout", "inbound_payout_failure",
     * "payment", "refund", "dispute", "dispute_reversal", "return", "recovery", "payout",
     * "payout_failure", "payout_cancellation", "payout_reversal", "payout_advance",
     * "payout_advance_funding", "reserve_hold", "reserve_release", "adjustment",
     * "merchant_billing_collection", "merchant_billing_collection_reversal",
     * "platform_fee_refund", "platform_fee_payout", "platform_fee_payout_reversal",
     * "payment_split", "payment_split_reversal", "payment_split_reinstatement",
     * "payment_split_failure", "seller_shortfall_coverage", "seller_shortfall_coverage_reversal",
     * "other".
     */
    "type"?: InputValue<("inbound_payout"
        | "inbound_payout_failure"
        | "payment"
        | "refund"
        | "dispute"
        | "dispute_reversal"
        | "return"
        | "recovery"
        | "payout"
        | "payout_failure"
        | "payout_cancellation"
        | "payout_reversal"
        | "payout_advance"
        | "payout_advance_funding"
        | "reserve_hold"
        | "reserve_release"
        | "adjustment"
        | "merchant_billing_collection"
        | "merchant_billing_collection_reversal"
        | "platform_fee_refund"
        | "platform_fee_payout"
        | "platform_fee_payout_reversal"
        | "payment_split"
        | "payment_split_reversal"
        | "payment_split_reinstatement"
        | "payment_split_failure"
        | "seller_shortfall_coverage"
        | "seller_shortfall_coverage_reversal"
        | "other")
        | readonly ("inbound_payout"
        | "inbound_payout_failure"
        | "payment"
        | "refund"
        | "dispute"
        | "dispute_reversal"
        | "return"
        | "recovery"
        | "payout"
        | "payout_failure"
        | "payout_cancellation"
        | "payout_reversal"
        | "payout_advance"
        | "payout_advance_funding"
        | "reserve_hold"
        | "reserve_release"
        | "adjustment"
        | "merchant_billing_collection"
        | "merchant_billing_collection_reversal"
        | "platform_fee_refund"
        | "platform_fee_payout"
        | "platform_fee_payout_reversal"
        | "payment_split"
        | "payment_split_reversal"
        | "payment_split_reinstatement"
        | "payment_split_failure"
        | "seller_shortfall_coverage"
        | "seller_shortfall_coverage_reversal"
        | "other")[]>;
    /**
     * Filter by related_resource.resource_type. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "payment_intent", "refund", "dispute", "payout",
     * "payout_destination", "merchant_billing_invoice", "platform_fee_payout", "payment_split".
     * Value enum: "payment_intent", "refund", "dispute", "payout", "payout_destination",
     * "merchant_billing_invoice", "platform_fee_payout", "payment_split". anyOf[1] (Value): Array
     * of string. minItems: 1. [] enum: "payment_intent", "refund", "dispute", "payout",
     * "payout_destination", "merchant_billing_invoice", "platform_fee_payout", "payment_split".
     * anyOf[1][] (Value): string. Value enum: "payment_intent", "refund", "dispute", "payout",
     * "payout_destination", "merchant_billing_invoice", "platform_fee_payout", "payment_split".
     * anyOf[2] (Value): string. Value enum: "payment_intent", "refund", "dispute", "payout",
     * "payout_destination", "merchant_billing_invoice", "platform_fee_payout", "payment_split".
     */
    "related_resource_type"?: InputValue<("payment_intent"
        | "refund"
        | "dispute"
        | "payout"
        | "payout_destination"
        | "merchant_billing_invoice"
        | "platform_fee_payout"
        | "payment_split")
        | readonly ("payment_intent"
        | "refund"
        | "dispute"
        | "payout"
        | "payout_destination"
        | "merchant_billing_invoice"
        | "platform_fee_payout"
        | "payment_split")[]>;
    /**
     * Filter by related_resource.resource_id. pattern:
     * ^((ad|afri|ba|bag|bal|bam|baoa|basa|bav|bepevt|betr|bses|btxn|bue|bun|bunc|bup|busrc|caddr|cagr|capsnap|catid|ccaevt|ccop|cdel|cdom|cecr|ch|clg|clla|cn|cna|cnart|cnlease|cnli|cnmut|cof|cpoc|cpop|cs|cscv|cses|cslimr|csrt|ctex|ctg|cus|cver|dca|dcb|dcbr|dcgrp|ddiag|defc|deff|demo|dev|dleg|dls|dlsr|dmet|dmetr|dms|dmsevt|dmslink|dmsopen|dopt|dp|dprof|dprofr|dqt|drate|drev|dreval|dsel|dsle|dti|du|dzone|dzoner|edat|edel|egrt|fbc|fbr|fev|file|fnt|frw|fsu|ful|fw|fwad|fwcmd|fwcon|fwph|fwpm|fwss|gc|gcg|gcia|gcl|gcn|gcpra|gcr|gct|gfd|hat|hce|hcr|hev|hin|hlk|hnt|hrp|hsl|hsr|hth|hwm|iacr|iaevt|iksevt|iksop|img|imp|impe|indel|inevt|inlf|inv|inv_cmd|invadj|invapp|invart|invc|invcln|invi|invl|invlease|invli|invm|invp|invpa|invpay|invpv|invr|invrea|invrec|invrecln|invrln|invse|invt|invtr|invtrln|iomevt|ipt|ivat|key|li|lk|lka|lkp|lkpa|lkpk|lkr|loc|mac|mace|mbbal|mbclaim|mbe|mbin|mbout|mca|mcdchg|mcdsub|mcfr|mcr|mcra|mcrecon|mcrve|menv|mer|mfa|mfce|mg|mod|mpafc|mpagr|mpfa|mpfc|mre|mrecv|mrp|ms|msa|msg|msinv|msinvl|mso|msu|mtac|ntc|ntf|oacr|oact|oalk|och|ocra|oed|olim|olimas|olra|omp|opahold|opaleg|opaobs|opaop|opard|oparp|opasd|opasgen|opasm|opasp|opat|opaum|opcred|opra|oprhold|opsa|opt|optv|ord|ordisp|org|orp|orr|otpial|otra|ovst|pac|pacr|pact|paog|papp|pasg|pat|patok|pava|pavc|pcae|pcal|pcb|pcfg|pchkr|pcode|pcri|pcrr|pcsch|pdest|peat|pendact|pfbal|pfbt|pfee|pfhi|pfhold|pfi|pfinc|pfloss|pflrec|pfpo|pfr|pfrb|pfrf|pfrl|pfs|phold|pi|pia|pilm|pinst|piop|pipf|pkg|pki|pl|plan|plcf|ple|plli|plog|pm|pmcr|pmdom|po|poe|polog|ppac|ppd|pppa|pppr|ppta|pra|pref|prl|prlp|prod|promo|prrc|prt|prtn|psact|pses|pset|psetop|psinc|psplit|psrev|psu|pvimg|pvlaunch|pvscn|pvses|pvshare|pvw|ra|rbuy|rcaa|rcs|rdl|rdr|rdrcfg|rdrpres|recon|ref|rep|ret|retact|retadj|retcmd|retdsp|retfx|retinli|retins|retli|retrc|retrcli|retrepli|retres|retresli|retshli|rev|rl|rli|rlia|rliar|rlima|rlog|rpoe|rpol|rpolv|rprev|rra|rrq|rrsn|rta|rtba|rule|saa|sdmig|sdts|sdtu|set|sfba|sfpd|shl|shop|shp|sli|smf|soffer|spc|spcc|spli|spol|sppd|spr|ssu|sub|tac|tae|tcae|tcb|tcbr|tce|tclk|tcn|test|tip|tkt|trg|txb|usr|var|watt|wdel|whcl|whep|whev|whout|whrc|wid|ws)_[0-9A-HJKMNP-TV-Z]{26}|fwa_[A-Z2-7]+|fwc_[A-Z2-7]+|fwin_[0-9a-f]+|req_([0-9a-f]+|caller_supplied_rate|pickup_distance_loc_[0-9A-HJKMNP-TV-Z]{26}))$.
     * Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "related_resource_id"?: InputValue<string>;
    /**
     * Optional balance transaction status filter. Without it, the list returns transactions in
     * every status. Values are trimmed and deduplicated in first-seen order; empty or unknown
     * entries are rejected. Values within this filter are ORed; separate filters are ANDed. []
     * enum: "pending", "available". Value enum: "pending", "available". anyOf[1] (Value): Array of
     * string. minItems: 1. [] enum: "pending", "available". anyOf[1][] (Value): string. Value
     * enum: "pending", "available". anyOf[2] (Value): string. Value enum: "pending", "available".
     */
    "status"?: InputValue<("pending" | "available") | readonly ("pending" | "available")[]>;
    /** Inclusive lower bound on occurred_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "occurred_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on occurred_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "occurred_before"?: InputValue<string | globalThis.Date>;
    /**
     * Inclusive lower bound on available_at. Format: date-time. Example: "2026-03-17T14:30:00Z".
     */
    "available_after"?: InputValue<string | globalThis.Date>;
    /**
     * Exclusive upper bound on available_at. Format: date-time. Example: "2026-03-17T14:30:00Z".
     */
    "available_before"?: InputValue<string | globalThis.Date>;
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
export type BalanceUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_by_source_type"?: Record<string, MoneyValue>;
            "available_money": MoneyValue;
            "balance_id": string;
            "currency": string;
            "held_money": MoneyValue;
            "merchant_id": string;
            "observed_at": string;
            "payouts_enabled": boolean;
            "pending_by_source_type"?: Record<string, MoneyValue>;
            "pending_money": MoneyValue;
            "reserve_money": MoneyValue;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_by_source_type"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            "balance_id"?: ((string) | (null));
            "currency"?: ((string) | (null));
            "held_money"?: ((MoneyValuePreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "observed_at"?: ((string) | (null));
            "payouts_enabled"?: ((boolean) | (null));
            "pending_by_source_type"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
            "pending_money"?: ((MoneyValuePreviousAttributes) | (null));
            "reserve_money"?: ((MoneyValuePreviousAttributes) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "balance.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "available_by_source_type"?: Record<string, MoneyValue>;
            "available_money": MoneyValue;
            "balance_id": string;
            "currency": string;
            "held_money": MoneyValue;
            "merchant_id": string;
            "observed_at": string;
            "payouts_enabled": boolean;
            "pending_by_source_type"?: Record<string, MoneyValue>;
            "pending_money": MoneyValue;
            "reserve_money": MoneyValue;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "available_by_source_type"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            "balance_id"?: ((string) | (null));
            "currency"?: ((string) | (null));
            "held_money"?: ((MoneyValuePreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "observed_at"?: ((string) | (null));
            "payouts_enabled"?: ((boolean) | (null));
            "pending_by_source_type"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
            "pending_money"?: ((MoneyValuePreviousAttributes) | (null));
            "reserve_money"?: ((MoneyValuePreviousAttributes) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "balance.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "balance.updated";
});
/**
 * The `balance.updated` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type BalanceUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_by_source_type (Optional): Map of {@link MoneyValue}.
     * Signed available amounts grouped by balance source type. Keys are an open set; US accounts
     * use card and bank_account. When supplied as a complete breakdown, entries sum to
     * available_money. Active payout holds reduce both available_money and one source entry by the
     * same amount. A payout with no recorded source type uses card. A hold whose source is absent
     * from the map uses the largest source amount, with ties broken by source name.
     * object.available_by_source_type.* (Value): {@link MoneyValue}. Signed monetary amount
     * represented as integer minor units plus an ISO 4217 currency code. object.available_money
     * (Required): {@link MoneyValue}. Signed amount available for payouts after active payout
     * holds are deducted. Separate from pending_money, reserve_money, and held_money. Signed
     * monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * object.balance_id (Required): string. Stable identifier of this currency's balance. Example:
     * "bal_01KEZF7C00DE593X12REV5EFHZ". object.currency (Required): string. ISO 4217 currency
     * code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". object.held_money
     * (Required): {@link MoneyValue}. Funds set aside for payouts you created that haven't been
     * debited from your balance yet. They aren't payable and aren't included in `available_money`.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * object.merchant_id (Required): string. Merchant whose balance this is. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.observed_at (Required): string. When Flint observed
     * these amounts, as an RFC 3339 UTC instant at second precision. Stored balances retain their
     * observation time; a fresh provider read uses the time of that read. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.payouts_enabled (Required): boolean. Whether payouts
     * are ready for this balance currency, including an active default payout destination and
     * account readiness. While it is false, payments can still succeed, and their funds wait in
     * your balance. object.pending_by_source_type (Optional): Map of {@link MoneyValue}. Signed
     * pending amounts grouped by balance source type. Keys are an open set; US accounts use card
     * and bank_account. When supplied as a complete breakdown, entries sum to pending_money. These
     * amounts are separate from available_by_source_type. object.pending_by_source_type.* (Value):
     * {@link MoneyValue}. Signed monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.pending_money (Required): {@link MoneyValue}. Signed amount
     * awaiting availability. Separate from available_money; pending_by_source_type breaks down
     * this amount when source details are supplied. Signed monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.reserve_money (Required): {@link
     * MoneyValue}. Amount held in reserve. It doesn't overlap available_money or held_money.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.available_by_source_type (Optional): Map of {@link
     * MoneyValuePreviousAttributes} or null. Signed available amounts grouped by balance source
     * type. Keys are an open set; US accounts use card and bank_account. When supplied as a
     * complete breakdown, entries sum to available_money. Active payout holds reduce both
     * available_money and one source entry by the same amount. A payout with no recorded source
     * type uses card. A hold whose source is absent from the map uses the largest source amount,
     * with ties broken by source name. previous_attributes.available_by_source_type.anyOf[1]
     * (Value): Map of {@link MoneyValuePreviousAttributes}.
     * previous_attributes.available_by_source_type.anyOf[1].* (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.available_by_source_type.anyOf[2]
     * (Value): null. previous_attributes.available_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Signed amount available for payouts after active
     * payout holds are deducted. Separate from pending_money, reserve_money, and held_money.
     * previous_attributes.available_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.available_money.anyOf[2] (Value): null. previous_attributes.balance_id
     * (Optional): string or null. Stable identifier of this currency's balance.
     * previous_attributes.balance_id.anyOf[1] (Value): string. Stable identifier of this
     * currency's balance. Example: "bal_01KEZF7C00DE593X12REV5EFHZ".
     * previous_attributes.balance_id.anyOf[2] (Value): null. previous_attributes.currency
     * (Optional): string or null. ISO 4217 currency code. previous_attributes.currency.anyOf[1]
     * (Value): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD". previous_attributes.currency.anyOf[2] (Value): null.
     * previous_attributes.held_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Funds set aside for payouts you created that haven't been debited from your balance yet.
     * They aren't payable and aren't included in `available_money`.
     * previous_attributes.held_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.held_money.anyOf[2] (Value): null. previous_attributes.merchant_id
     * (Optional): string or null. Merchant whose balance this is.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. Merchant whose balance this is.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2] (Value):
     * null. previous_attributes.observed_at (Optional): string or null. When Flint observed these
     * amounts, as an RFC 3339 UTC instant at second precision. Stored balances retain their
     * observation time; a fresh provider read uses the time of that read.
     * previous_attributes.observed_at.anyOf[1] (Value): string. When Flint observed these amounts,
     * as an RFC 3339 UTC instant at second precision. Stored balances retain their observation
     * time; a fresh provider read uses the time of that read. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.observed_at.anyOf[2] (Value): null.
     * previous_attributes.payouts_enabled (Optional): boolean or null. Whether payouts are ready
     * for this balance currency, including an active default payout destination and account
     * readiness. While it is false, payments can still succeed, and their funds wait in your
     * balance. previous_attributes.payouts_enabled.anyOf[1] (Value): boolean. Whether payouts are
     * ready for this balance currency, including an active default payout destination and account
     * readiness. While it is false, payments can still succeed, and their funds wait in your
     * balance. previous_attributes.payouts_enabled.anyOf[2] (Value): null.
     * previous_attributes.pending_by_source_type (Optional): Map of {@link
     * MoneyValuePreviousAttributes} or null. Signed pending amounts grouped by balance source
     * type. Keys are an open set; US accounts use card and bank_account. When supplied as a
     * complete breakdown, entries sum to pending_money. These amounts are separate from
     * available_by_source_type. previous_attributes.pending_by_source_type.anyOf[1] (Value): Map
     * of {@link MoneyValuePreviousAttributes}.
     * previous_attributes.pending_by_source_type.anyOf[1].* (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.pending_by_source_type.anyOf[2] (Value):
     * null. previous_attributes.pending_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Signed amount awaiting availability. Separate from available_money;
     * pending_by_source_type breaks down this amount when source details are supplied.
     * previous_attributes.pending_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.pending_money.anyOf[2] (Value): null. previous_attributes.reserve_money
     * (Optional): {@link MoneyValuePreviousAttributes} or null. Amount held in reserve. It doesn't
     * overlap available_money or held_money. previous_attributes.reserve_money.anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. previous_attributes.reserve_money.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_by_source_type (Optional): Map of {@link MoneyValue}. Signed available amounts
         * grouped by balance source type. Keys are an open set; US accounts use card and
         * bank_account. When supplied as a complete breakdown, entries sum to available_money.
         * Active payout holds reduce both available_money and one source entry by the same amount.
         * A payout with no recorded source type uses card. A hold whose source is absent from the
         * map uses the largest source amount, with ties broken by source name.
         * available_by_source_type.* (Value): {@link MoneyValue}. Signed monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. available_money
         * (Required): {@link MoneyValue}. Signed amount available for payouts after active payout
         * holds are deducted. Separate from pending_money, reserve_money, and held_money. Signed
         * monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * balance_id (Required): string. Stable identifier of this currency's balance. Example:
         * "bal_01KEZF7C00DE593X12REV5EFHZ". currency (Required): string. ISO 4217 currency code.
         * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". held_money (Required):
         * {@link MoneyValue}. Funds set aside for payouts you created that haven't been debited
         * from your balance yet. They aren't payable and aren't included in `available_money`.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * merchant_id (Required): string. Merchant whose balance this is. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". observed_at (Required): string. When Flint observed
         * these amounts, as an RFC 3339 UTC instant at second precision. Stored balances retain
         * their observation time; a fresh provider read uses the time of that read. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". payouts_enabled (Required): boolean. Whether
         * payouts are ready for this balance currency, including an active default payout
         * destination and account readiness. While it is false, payments can still succeed, and
         * their funds wait in your balance. pending_by_source_type (Optional): Map of {@link
         * MoneyValue}. Signed pending amounts grouped by balance source type. Keys are an open
         * set; US accounts use card and bank_account. When supplied as a complete breakdown,
         * entries sum to pending_money. These amounts are separate from available_by_source_type.
         * pending_by_source_type.* (Value): {@link MoneyValue}. Signed monetary amount represented
         * as integer minor units plus an ISO 4217 currency code. pending_money (Required): {@link
         * MoneyValue}. Signed amount awaiting availability. Separate from available_money;
         * pending_by_source_type breaks down this amount when source details are supplied. Signed
         * monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * reserve_money (Required): {@link MoneyValue}. Amount held in reserve. It doesn't overlap
         * available_money or held_money. Monetary amount represented as integer minor units plus
         * an ISO 4217 currency code.
         */
        "object": {
            /**
             * Signed available amounts grouped by balance source type. Keys are an open set; US
             * accounts use card and bank_account. When supplied as a complete breakdown, entries
             * sum to available_money. Active payout holds reduce both available_money and one
             * source entry by the same amount. A payout with no recorded source type uses card. A
             * hold whose source is absent from the map uses the largest source amount, with ties
             * broken by source name. * (Value): {@link MoneyValue}. Signed monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "available_by_source_type"?: Record<string, MoneyValue>;
            /**
             * Signed amount available for payouts after active payout holds are deducted. Separate
             * from pending_money, reserve_money, and held_money. Signed monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "available_money": MoneyValue;
            /**
             * Stable identifier of this currency's balance. Example:
             * "bal_01KEZF7C00DE593X12REV5EFHZ".
             */
            "balance_id": string;
            /**
             * ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example:
             * "USD".
             */
            "currency": string;
            /**
             * Funds set aside for payouts you created that haven't been debited from your balance
             * yet. They aren't payable and aren't included in `available_money`. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "held_money": MoneyValue;
            /** Merchant whose balance this is. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
            "merchant_id": string;
            /**
             * When Flint observed these amounts, as an RFC 3339 UTC instant at second precision.
             * Stored balances retain their observation time; a fresh provider read uses the time
             * of that read. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "observed_at": string;
            /**
             * Whether payouts are ready for this balance currency, including an active default
             * payout destination and account readiness. While it is false, payments can still
             * succeed, and their funds wait in your balance.
             */
            "payouts_enabled": boolean;
            /**
             * Signed pending amounts grouped by balance source type. Keys are an open set; US
             * accounts use card and bank_account. When supplied as a complete breakdown, entries
             * sum to pending_money. These amounts are separate from available_by_source_type. *
             * (Value): {@link MoneyValue}. Signed monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "pending_by_source_type"?: Record<string, MoneyValue>;
            /**
             * Signed amount awaiting availability. Separate from available_money;
             * pending_by_source_type breaks down this amount when source details are supplied.
             * Signed monetary amount represented as integer minor units plus an ISO 4217 currency
             * code.
             */
            "pending_money": MoneyValue;
            /**
             * Amount held in reserve. It doesn't overlap available_money or held_money. Monetary
             * amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "reserve_money": MoneyValue;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. available_by_source_type (Optional): Map of
         * {@link MoneyValuePreviousAttributes} or null. Signed available amounts grouped by
         * balance source type. Keys are an open set; US accounts use card and bank_account. When
         * supplied as a complete breakdown, entries sum to available_money. Active payout holds
         * reduce both available_money and one source entry by the same amount. A payout with no
         * recorded source type uses card. A hold whose source is absent from the map uses the
         * largest source amount, with ties broken by source name.
         * available_by_source_type.anyOf[1] (Value): Map of {@link MoneyValuePreviousAttributes}.
         * available_by_source_type.anyOf[1].* (Value): {@link MoneyValuePreviousAttributes}.
         * available_by_source_type.anyOf[2] (Value): null. available_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Signed amount available for payouts after active
         * payout holds are deducted. Separate from pending_money, reserve_money, and held_money.
         * available_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * available_money.anyOf[2] (Value): null. balance_id (Optional): string or null. Stable
         * identifier of this currency's balance. balance_id.anyOf[1] (Value): string. Stable
         * identifier of this currency's balance. Example: "bal_01KEZF7C00DE593X12REV5EFHZ".
         * balance_id.anyOf[2] (Value): null. currency (Optional): string or null. ISO 4217
         * currency code. currency.anyOf[1] (Value): string. ISO 4217 currency code. minLength: 3.
         * maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". currency.anyOf[2] (Value): null.
         * held_money (Optional): {@link MoneyValuePreviousAttributes} or null. Funds set aside for
         * payouts you created that haven't been debited from your balance yet. They aren't payable
         * and aren't included in `available_money`. held_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. held_money.anyOf[2] (Value): null. merchant_id
         * (Optional): string or null. Merchant whose balance this is. merchant_id.anyOf[1]
         * (Value): string. Merchant whose balance this is. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. observed_at
         * (Optional): string or null. When Flint observed these amounts, as an RFC 3339 UTC
         * instant at second precision. Stored balances retain their observation time; a fresh
         * provider read uses the time of that read. observed_at.anyOf[1] (Value): string. When
         * Flint observed these amounts, as an RFC 3339 UTC instant at second precision. Stored
         * balances retain their observation time; a fresh provider read uses the time of that
         * read. Format: date-time. Example: "2026-08-02T16:00:00Z". observed_at.anyOf[2] (Value):
         * null. payouts_enabled (Optional): boolean or null. Whether payouts are ready for this
         * balance currency, including an active default payout destination and account readiness.
         * While it is false, payments can still succeed, and their funds wait in your balance.
         * payouts_enabled.anyOf[1] (Value): boolean. Whether payouts are ready for this balance
         * currency, including an active default payout destination and account readiness. While it
         * is false, payments can still succeed, and their funds wait in your balance.
         * payouts_enabled.anyOf[2] (Value): null. pending_by_source_type (Optional): Map of {@link
         * MoneyValuePreviousAttributes} or null. Signed pending amounts grouped by balance source
         * type. Keys are an open set; US accounts use card and bank_account. When supplied as a
         * complete breakdown, entries sum to pending_money. These amounts are separate from
         * available_by_source_type. pending_by_source_type.anyOf[1] (Value): Map of {@link
         * MoneyValuePreviousAttributes}. pending_by_source_type.anyOf[1].* (Value): {@link
         * MoneyValuePreviousAttributes}. pending_by_source_type.anyOf[2] (Value): null.
         * pending_money (Optional): {@link MoneyValuePreviousAttributes} or null. Signed amount
         * awaiting availability. Separate from available_money; pending_by_source_type breaks down
         * this amount when source details are supplied. pending_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. pending_money.anyOf[2] (Value): null. reserve_money
         * (Optional): {@link MoneyValuePreviousAttributes} or null. Amount held in reserve. It
         * doesn't overlap available_money or held_money. reserve_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. reserve_money.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Signed available amounts grouped by balance source type. Keys are an open set; US
             * accounts use card and bank_account. When supplied as a complete breakdown, entries
             * sum to available_money. Active payout holds reduce both available_money and one
             * source entry by the same amount. A payout with no recorded source type uses card. A
             * hold whose source is absent from the map uses the largest source amount, with ties
             * broken by source name. anyOf[1] (Value): Map of {@link
             * MoneyValuePreviousAttributes}. anyOf[1].* (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_by_source_type"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
            /**
             * Signed amount available for payouts after active payout holds are deducted. Separate
             * from pending_money, reserve_money, and held_money. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Stable identifier of this currency's balance. anyOf[1] (Value): string. Stable
             * identifier of this currency's balance. Example: "bal_01KEZF7C00DE593X12REV5EFHZ".
             * anyOf[2] (Value): null.
             */
            "balance_id"?: ((string) | (null));
            /**
             * ISO 4217 currency code. anyOf[1] (Value): string. ISO 4217 currency code. minLength:
             * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". anyOf[2] (Value): null.
             */
            "currency"?: ((string) | (null));
            /**
             * Funds set aside for payouts you created that haven't been debited from your balance
             * yet. They aren't payable and aren't included in `available_money`. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "held_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Merchant whose balance this is. anyOf[1] (Value): string. Merchant whose balance
             * this is. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * When Flint observed these amounts, as an RFC 3339 UTC instant at second precision.
             * Stored balances retain their observation time; a fresh provider read uses the time
             * of that read. anyOf[1] (Value): string. When Flint observed these amounts, as an RFC
             * 3339 UTC instant at second precision. Stored balances retain their observation time;
             * a fresh provider read uses the time of that read. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "observed_at"?: ((string) | (null));
            /**
             * Whether payouts are ready for this balance currency, including an active default
             * payout destination and account readiness. While it is false, payments can still
             * succeed, and their funds wait in your balance. anyOf[1] (Value): boolean. Whether
             * payouts are ready for this balance currency, including an active default payout
             * destination and account readiness. While it is false, payments can still succeed,
             * and their funds wait in your balance. anyOf[2] (Value): null.
             */
            "payouts_enabled"?: ((boolean) | (null));
            /**
             * Signed pending amounts grouped by balance source type. Keys are an open set; US
             * accounts use card and bank_account. When supplied as a complete breakdown, entries
             * sum to pending_money. These amounts are separate from available_by_source_type.
             * anyOf[1] (Value): Map of {@link MoneyValuePreviousAttributes}. anyOf[1].* (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "pending_by_source_type"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
            /**
             * Signed amount awaiting availability. Separate from available_money;
             * pending_by_source_type breaks down this amount when source details are supplied.
             * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "pending_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Amount held in reserve. It doesn't overlap available_money or held_money. anyOf[1]
             * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "reserve_money"?: ((MoneyValuePreviousAttributes) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "balance.updated". */
    "event_type"?: "balance.updated";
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
 * The `balance.updated` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type BalanceUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.available_by_source_type (Optional): Map of {@link MoneyValue}.
     * Signed available amounts grouped by balance source type. Keys are an open set; US accounts
     * use card and bank_account. When supplied as a complete breakdown, entries sum to
     * available_money. Active payout holds reduce both available_money and one source entry by the
     * same amount. A payout with no recorded source type uses card. A hold whose source is absent
     * from the map uses the largest source amount, with ties broken by source name.
     * object.available_by_source_type.* (Value): {@link MoneyValue}. Signed monetary amount
     * represented as integer minor units plus an ISO 4217 currency code. object.available_money
     * (Required): {@link MoneyValue}. Signed amount available for payouts after active payout
     * holds are deducted. Separate from pending_money, reserve_money, and held_money. Signed
     * monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * object.balance_id (Required): string. Stable identifier of this currency's balance. Example:
     * "bal_01KEZF7C00DE593X12REV5EFHZ". object.currency (Required): string. ISO 4217 currency
     * code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". object.held_money
     * (Required): {@link MoneyValue}. Funds set aside for payouts you created that haven't been
     * debited from your balance yet. They aren't payable and aren't included in `available_money`.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * object.merchant_id (Required): string. Merchant whose balance this is. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.observed_at (Required): string. When Flint observed
     * these amounts, as an RFC 3339 UTC instant at second precision. Stored balances retain their
     * observation time; a fresh provider read uses the time of that read. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.payouts_enabled (Required): boolean. Whether payouts
     * are ready for this balance currency, including an active default payout destination and
     * account readiness. While it is false, payments can still succeed, and their funds wait in
     * your balance. object.pending_by_source_type (Optional): Map of {@link MoneyValue}. Signed
     * pending amounts grouped by balance source type. Keys are an open set; US accounts use card
     * and bank_account. When supplied as a complete breakdown, entries sum to pending_money. These
     * amounts are separate from available_by_source_type. object.pending_by_source_type.* (Value):
     * {@link MoneyValue}. Signed monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.pending_money (Required): {@link MoneyValue}. Signed amount
     * awaiting availability. Separate from available_money; pending_by_source_type breaks down
     * this amount when source details are supplied. Signed monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.reserve_money (Required): {@link
     * MoneyValue}. Amount held in reserve. It doesn't overlap available_money or held_money.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.available_by_source_type (Optional): Map of {@link
     * MoneyValuePreviousAttributes} or null. Signed available amounts grouped by balance source
     * type. Keys are an open set; US accounts use card and bank_account. When supplied as a
     * complete breakdown, entries sum to available_money. Active payout holds reduce both
     * available_money and one source entry by the same amount. A payout with no recorded source
     * type uses card. A hold whose source is absent from the map uses the largest source amount,
     * with ties broken by source name. previous_attributes.available_by_source_type.anyOf[1]
     * (Value): Map of {@link MoneyValuePreviousAttributes}.
     * previous_attributes.available_by_source_type.anyOf[1].* (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.available_by_source_type.anyOf[2]
     * (Value): null. previous_attributes.available_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Signed amount available for payouts after active
     * payout holds are deducted. Separate from pending_money, reserve_money, and held_money.
     * previous_attributes.available_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.available_money.anyOf[2] (Value): null. previous_attributes.balance_id
     * (Optional): string or null. Stable identifier of this currency's balance.
     * previous_attributes.balance_id.anyOf[1] (Value): string. Stable identifier of this
     * currency's balance. Example: "bal_01KEZF7C00DE593X12REV5EFHZ".
     * previous_attributes.balance_id.anyOf[2] (Value): null. previous_attributes.currency
     * (Optional): string or null. ISO 4217 currency code. previous_attributes.currency.anyOf[1]
     * (Value): string. ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD". previous_attributes.currency.anyOf[2] (Value): null.
     * previous_attributes.held_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Funds set aside for payouts you created that haven't been debited from your balance yet.
     * They aren't payable and aren't included in `available_money`.
     * previous_attributes.held_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.held_money.anyOf[2] (Value): null. previous_attributes.merchant_id
     * (Optional): string or null. Merchant whose balance this is.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. Merchant whose balance this is.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2] (Value):
     * null. previous_attributes.observed_at (Optional): string or null. When Flint observed these
     * amounts, as an RFC 3339 UTC instant at second precision. Stored balances retain their
     * observation time; a fresh provider read uses the time of that read.
     * previous_attributes.observed_at.anyOf[1] (Value): string. When Flint observed these amounts,
     * as an RFC 3339 UTC instant at second precision. Stored balances retain their observation
     * time; a fresh provider read uses the time of that read. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.observed_at.anyOf[2] (Value): null.
     * previous_attributes.payouts_enabled (Optional): boolean or null. Whether payouts are ready
     * for this balance currency, including an active default payout destination and account
     * readiness. While it is false, payments can still succeed, and their funds wait in your
     * balance. previous_attributes.payouts_enabled.anyOf[1] (Value): boolean. Whether payouts are
     * ready for this balance currency, including an active default payout destination and account
     * readiness. While it is false, payments can still succeed, and their funds wait in your
     * balance. previous_attributes.payouts_enabled.anyOf[2] (Value): null.
     * previous_attributes.pending_by_source_type (Optional): Map of {@link
     * MoneyValuePreviousAttributes} or null. Signed pending amounts grouped by balance source
     * type. Keys are an open set; US accounts use card and bank_account. When supplied as a
     * complete breakdown, entries sum to pending_money. These amounts are separate from
     * available_by_source_type. previous_attributes.pending_by_source_type.anyOf[1] (Value): Map
     * of {@link MoneyValuePreviousAttributes}.
     * previous_attributes.pending_by_source_type.anyOf[1].* (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.pending_by_source_type.anyOf[2] (Value):
     * null. previous_attributes.pending_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Signed amount awaiting availability. Separate from available_money;
     * pending_by_source_type breaks down this amount when source details are supplied.
     * previous_attributes.pending_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.pending_money.anyOf[2] (Value): null. previous_attributes.reserve_money
     * (Optional): {@link MoneyValuePreviousAttributes} or null. Amount held in reserve. It doesn't
     * overlap available_money or held_money. previous_attributes.reserve_money.anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. previous_attributes.reserve_money.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * available_by_source_type (Optional): Map of {@link MoneyValue}. Signed available amounts
         * grouped by balance source type. Keys are an open set; US accounts use card and
         * bank_account. When supplied as a complete breakdown, entries sum to available_money.
         * Active payout holds reduce both available_money and one source entry by the same amount.
         * A payout with no recorded source type uses card. A hold whose source is absent from the
         * map uses the largest source amount, with ties broken by source name.
         * available_by_source_type.* (Value): {@link MoneyValue}. Signed monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. available_money
         * (Required): {@link MoneyValue}. Signed amount available for payouts after active payout
         * holds are deducted. Separate from pending_money, reserve_money, and held_money. Signed
         * monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * balance_id (Required): string. Stable identifier of this currency's balance. Example:
         * "bal_01KEZF7C00DE593X12REV5EFHZ". currency (Required): string. ISO 4217 currency code.
         * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". held_money (Required):
         * {@link MoneyValue}. Funds set aside for payouts you created that haven't been debited
         * from your balance yet. They aren't payable and aren't included in `available_money`.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * merchant_id (Required): string. Merchant whose balance this is. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". observed_at (Required): string. When Flint observed
         * these amounts, as an RFC 3339 UTC instant at second precision. Stored balances retain
         * their observation time; a fresh provider read uses the time of that read. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". payouts_enabled (Required): boolean. Whether
         * payouts are ready for this balance currency, including an active default payout
         * destination and account readiness. While it is false, payments can still succeed, and
         * their funds wait in your balance. pending_by_source_type (Optional): Map of {@link
         * MoneyValue}. Signed pending amounts grouped by balance source type. Keys are an open
         * set; US accounts use card and bank_account. When supplied as a complete breakdown,
         * entries sum to pending_money. These amounts are separate from available_by_source_type.
         * pending_by_source_type.* (Value): {@link MoneyValue}. Signed monetary amount represented
         * as integer minor units plus an ISO 4217 currency code. pending_money (Required): {@link
         * MoneyValue}. Signed amount awaiting availability. Separate from available_money;
         * pending_by_source_type breaks down this amount when source details are supplied. Signed
         * monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * reserve_money (Required): {@link MoneyValue}. Amount held in reserve. It doesn't overlap
         * available_money or held_money. Monetary amount represented as integer minor units plus
         * an ISO 4217 currency code.
         */
        "object": {
            /**
             * Signed available amounts grouped by balance source type. Keys are an open set; US
             * accounts use card and bank_account. When supplied as a complete breakdown, entries
             * sum to available_money. Active payout holds reduce both available_money and one
             * source entry by the same amount. A payout with no recorded source type uses card. A
             * hold whose source is absent from the map uses the largest source amount, with ties
             * broken by source name. * (Value): {@link MoneyValue}. Signed monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "available_by_source_type"?: Record<string, MoneyValue>;
            /**
             * Signed amount available for payouts after active payout holds are deducted. Separate
             * from pending_money, reserve_money, and held_money. Signed monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "available_money": MoneyValue;
            /**
             * Stable identifier of this currency's balance. Example:
             * "bal_01KEZF7C00DE593X12REV5EFHZ".
             */
            "balance_id": string;
            /**
             * ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example:
             * "USD".
             */
            "currency": string;
            /**
             * Funds set aside for payouts you created that haven't been debited from your balance
             * yet. They aren't payable and aren't included in `available_money`. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "held_money": MoneyValue;
            /** Merchant whose balance this is. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
            "merchant_id": string;
            /**
             * When Flint observed these amounts, as an RFC 3339 UTC instant at second precision.
             * Stored balances retain their observation time; a fresh provider read uses the time
             * of that read. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "observed_at": string;
            /**
             * Whether payouts are ready for this balance currency, including an active default
             * payout destination and account readiness. While it is false, payments can still
             * succeed, and their funds wait in your balance.
             */
            "payouts_enabled": boolean;
            /**
             * Signed pending amounts grouped by balance source type. Keys are an open set; US
             * accounts use card and bank_account. When supplied as a complete breakdown, entries
             * sum to pending_money. These amounts are separate from available_by_source_type. *
             * (Value): {@link MoneyValue}. Signed monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "pending_by_source_type"?: Record<string, MoneyValue>;
            /**
             * Signed amount awaiting availability. Separate from available_money;
             * pending_by_source_type breaks down this amount when source details are supplied.
             * Signed monetary amount represented as integer minor units plus an ISO 4217 currency
             * code.
             */
            "pending_money": MoneyValue;
            /**
             * Amount held in reserve. It doesn't overlap available_money or held_money. Monetary
             * amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "reserve_money": MoneyValue;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. available_by_source_type (Optional): Map of
         * {@link MoneyValuePreviousAttributes} or null. Signed available amounts grouped by
         * balance source type. Keys are an open set; US accounts use card and bank_account. When
         * supplied as a complete breakdown, entries sum to available_money. Active payout holds
         * reduce both available_money and one source entry by the same amount. A payout with no
         * recorded source type uses card. A hold whose source is absent from the map uses the
         * largest source amount, with ties broken by source name.
         * available_by_source_type.anyOf[1] (Value): Map of {@link MoneyValuePreviousAttributes}.
         * available_by_source_type.anyOf[1].* (Value): {@link MoneyValuePreviousAttributes}.
         * available_by_source_type.anyOf[2] (Value): null. available_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Signed amount available for payouts after active
         * payout holds are deducted. Separate from pending_money, reserve_money, and held_money.
         * available_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * available_money.anyOf[2] (Value): null. balance_id (Optional): string or null. Stable
         * identifier of this currency's balance. balance_id.anyOf[1] (Value): string. Stable
         * identifier of this currency's balance. Example: "bal_01KEZF7C00DE593X12REV5EFHZ".
         * balance_id.anyOf[2] (Value): null. currency (Optional): string or null. ISO 4217
         * currency code. currency.anyOf[1] (Value): string. ISO 4217 currency code. minLength: 3.
         * maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". currency.anyOf[2] (Value): null.
         * held_money (Optional): {@link MoneyValuePreviousAttributes} or null. Funds set aside for
         * payouts you created that haven't been debited from your balance yet. They aren't payable
         * and aren't included in `available_money`. held_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. held_money.anyOf[2] (Value): null. merchant_id
         * (Optional): string or null. Merchant whose balance this is. merchant_id.anyOf[1]
         * (Value): string. Merchant whose balance this is. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. observed_at
         * (Optional): string or null. When Flint observed these amounts, as an RFC 3339 UTC
         * instant at second precision. Stored balances retain their observation time; a fresh
         * provider read uses the time of that read. observed_at.anyOf[1] (Value): string. When
         * Flint observed these amounts, as an RFC 3339 UTC instant at second precision. Stored
         * balances retain their observation time; a fresh provider read uses the time of that
         * read. Format: date-time. Example: "2026-08-02T16:00:00Z". observed_at.anyOf[2] (Value):
         * null. payouts_enabled (Optional): boolean or null. Whether payouts are ready for this
         * balance currency, including an active default payout destination and account readiness.
         * While it is false, payments can still succeed, and their funds wait in your balance.
         * payouts_enabled.anyOf[1] (Value): boolean. Whether payouts are ready for this balance
         * currency, including an active default payout destination and account readiness. While it
         * is false, payments can still succeed, and their funds wait in your balance.
         * payouts_enabled.anyOf[2] (Value): null. pending_by_source_type (Optional): Map of {@link
         * MoneyValuePreviousAttributes} or null. Signed pending amounts grouped by balance source
         * type. Keys are an open set; US accounts use card and bank_account. When supplied as a
         * complete breakdown, entries sum to pending_money. These amounts are separate from
         * available_by_source_type. pending_by_source_type.anyOf[1] (Value): Map of {@link
         * MoneyValuePreviousAttributes}. pending_by_source_type.anyOf[1].* (Value): {@link
         * MoneyValuePreviousAttributes}. pending_by_source_type.anyOf[2] (Value): null.
         * pending_money (Optional): {@link MoneyValuePreviousAttributes} or null. Signed amount
         * awaiting availability. Separate from available_money; pending_by_source_type breaks down
         * this amount when source details are supplied. pending_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. pending_money.anyOf[2] (Value): null. reserve_money
         * (Optional): {@link MoneyValuePreviousAttributes} or null. Amount held in reserve. It
         * doesn't overlap available_money or held_money. reserve_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. reserve_money.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Signed available amounts grouped by balance source type. Keys are an open set; US
             * accounts use card and bank_account. When supplied as a complete breakdown, entries
             * sum to available_money. Active payout holds reduce both available_money and one
             * source entry by the same amount. A payout with no recorded source type uses card. A
             * hold whose source is absent from the map uses the largest source amount, with ties
             * broken by source name. anyOf[1] (Value): Map of {@link
             * MoneyValuePreviousAttributes}. anyOf[1].* (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_by_source_type"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
            /**
             * Signed amount available for payouts after active payout holds are deducted. Separate
             * from pending_money, reserve_money, and held_money. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Stable identifier of this currency's balance. anyOf[1] (Value): string. Stable
             * identifier of this currency's balance. Example: "bal_01KEZF7C00DE593X12REV5EFHZ".
             * anyOf[2] (Value): null.
             */
            "balance_id"?: ((string) | (null));
            /**
             * ISO 4217 currency code. anyOf[1] (Value): string. ISO 4217 currency code. minLength:
             * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". anyOf[2] (Value): null.
             */
            "currency"?: ((string) | (null));
            /**
             * Funds set aside for payouts you created that haven't been debited from your balance
             * yet. They aren't payable and aren't included in `available_money`. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "held_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Merchant whose balance this is. anyOf[1] (Value): string. Merchant whose balance
             * this is. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * When Flint observed these amounts, as an RFC 3339 UTC instant at second precision.
             * Stored balances retain their observation time; a fresh provider read uses the time
             * of that read. anyOf[1] (Value): string. When Flint observed these amounts, as an RFC
             * 3339 UTC instant at second precision. Stored balances retain their observation time;
             * a fresh provider read uses the time of that read. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "observed_at"?: ((string) | (null));
            /**
             * Whether payouts are ready for this balance currency, including an active default
             * payout destination and account readiness. While it is false, payments can still
             * succeed, and their funds wait in your balance. anyOf[1] (Value): boolean. Whether
             * payouts are ready for this balance currency, including an active default payout
             * destination and account readiness. While it is false, payments can still succeed,
             * and their funds wait in your balance. anyOf[2] (Value): null.
             */
            "payouts_enabled"?: ((boolean) | (null));
            /**
             * Signed pending amounts grouped by balance source type. Keys are an open set; US
             * accounts use card and bank_account. When supplied as a complete breakdown, entries
             * sum to pending_money. These amounts are separate from available_by_source_type.
             * anyOf[1] (Value): Map of {@link MoneyValuePreviousAttributes}. anyOf[1].* (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "pending_by_source_type"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
            /**
             * Signed amount awaiting availability. Separate from available_money;
             * pending_by_source_type breaks down this amount when source details are supplied.
             * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "pending_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Amount held in reserve. It doesn't overlap available_money or held_money. anyOf[1]
             * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "reserve_money"?: ((MoneyValuePreviousAttributes) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "balance.updated". */
    "event_type"?: "balance.updated";
});
export type BalancesListParams = {
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". */
    "currency"?: InputValue<string>;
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
/** A response containing `BlockFailedAttemptSignalsResult` data. */
export type BlockFailedAttemptSignalsResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Default block-list
     * result for a payment intent's failed attempt.
     */
    "data": BlockFailedAttemptSignalsResult;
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
/** Default block-list result for a payment intent's failed attempt. */
export type BlockFailedAttemptSignalsResult = {
    /**
     * Types of signals now on the default lists, including existing entries. Empty if the attempt
     * carried no blockable signals. [] (Value): string.
     */
    "block_list_item_types": Array<string>;
    /** The attempt whose retained signals were used. Example: "pia_01KEZF7C00CGGHWWR7KPCGNJRM". */
    "payment_attempt_id": string;
    /** The payment intent that owns the attempt. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
    "payment_intent_id": string;
};
/**
 * A merchant's branding settings: colors, corner radius, and font family. Checkout uses them as
 * its default theme.
 */
export type BrandingSettings = {
    /** A hex color in the form #RRGGBB, such as #1A73E8. */
    "accent_color"?: string;
    /** A hex color in the form #RRGGBB, such as #1A73E8. */
    "background_color"?: string;
    /** Corner radius in pixels, from 0 to 32. 0 is a square corner. Format: int32. */
    "corner_radius"?: number;
    /**
     * Typeface of hosted checkout and buyer pages. Without one, Flint uses `instrument_sans`.
     * Value enum: "instrument_sans", "system_sans", "system_serif", "monospace".
     */
    "font_family"?: "instrument_sans" | "system_sans" | "system_serif" | "monospace" | (string & {});
    /** A hex color in the form #RRGGBB, such as #1A73E8. */
    "primary_color"?: string;
    /** A hex color in the form #RRGGBB, such as #1A73E8. */
    "text_color"?: string;
};
/**
 * Branding values to change when updating settings. Send null for a color or `font_family` to
 * clear it.
 */
export type BrandingSettingsRequest = {
    /**
     * A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: 1.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "accent_color"?: string | null;
    /**
     * A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: 1.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "background_color"?: string | null;
    /**
     * Corner radius in pixels, from 0 to 32. 0 is a square corner. Format: int32. minimum: 0.
     * maximum: 32.
     */
    "corner_radius"?: number;
    /**
     * Typeface of hosted checkout and buyer pages. Without one, Flint uses `instrument_sans`. Send
     * null to clear it. Value enum: "instrument_sans", "system_sans", "system_serif", "monospace",
     * null.
     */
    "font_family"?: "instrument_sans" | "system_sans" | "system_serif" | "monospace" | null | (string & {}) | null;
    /**
     * A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: 1.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "primary_color"?: string | null;
    /**
     * A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: 1.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "text_color"?: string | null;
};
/**
 * Branding values to change when updating settings. Send null for a color or `font_family` to
 * clear it.
 */
export type BrandingSettingsRequestInput = {
    /**
     * A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: 1.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "accent_color"?: string | null;
    /**
     * A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: 1.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "background_color"?: string | null;
    /**
     * Corner radius in pixels, from 0 to 32. 0 is a square corner. Format: int32. minimum: 0.
     * maximum: 32.
     */
    "corner_radius"?: number;
    /**
     * Typeface of hosted checkout and buyer pages. Without one, Flint uses `instrument_sans`. Send
     * null to clear it. Value enum: "instrument_sans", "system_sans", "system_serif", "monospace",
     * null.
     */
    "font_family"?: "instrument_sans" | "system_sans" | "system_serif" | "monospace" | null;
    /**
     * A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: 1.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "primary_color"?: string | null;
    /**
     * A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: 1.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "text_color"?: string | null;
};
/**
 * Several variants sold as one line at the bundle's price. A bundle line takes its components'
 * shared taxability and tax category; all components must share both stored values. An unset
 * category uses the merchant default and equals only another unset category.
 */
export type Bundle = {
    /** Barcode assigned to this sellable item. */
    "barcode"?: string;
    /** Stable identifier of the bundle. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". */
    "bundle_id": string;
    /**
     * Always present. Empty collections are returned as []. [] (Value): {@link CategoryReference}.
     * A reference to a product category by ID, handle, and name.
     */
    "categories": Array<CategoryReference>;
    /** Number of components in the bundle. Format: int32. */
    "component_count": number;
    /**
     * The bundle's components in position order, on every bundle response including list rows. []
     * only when the bundle has no components. [] (Value): {@link BundleComponent}. An item
     * included in a bundle.
     */
    "components": Array<BundleComponent>;
    /**
     * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at"?: string;
    /**
     * Delivery readiness aggregated across the bundle's components. A bundle with no components
     * reports `not_applicable`. Value enum: "configured", "action_required", "not_applicable".
     */
    "delivery_configuration_status": "configured" | "action_required" | "not_applicable" | (string & {});
    /** Description of the bundle shown to buyers. */
    "description"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Images attached to this resource, in display order. The first image is primary. [] (Value):
     * {@link ImageAttachment}. An image attached to a resource, with its display properties and
     * attachment metadata.
     */
    "images": Array<ImageAttachment>;
    /**
     * Stock availability for one order line, returned on bundle reads and list rows.
     * `available_quantity` counts whole bundles, up to 9,999 bundles and 9,999 license keys on the
     * line. Flint routes tracked components together and checks each license key pool against the
     * total quantity its components need per bundle. Both generated and pool-backed keys count
     * toward the line's key limit. `status` is `routing_source_required` if tracked components
     * need a usable routing source, `not_tracked` if no component tracks inventory or uses a
     * license key pool, `out_of_stock` if the available quantity is zero, `low_stock` if at least
     * one bundle is available and any pool is at or below its low-stock threshold, and `in_stock`
     * otherwise. `inventory_routing_source` reports the source evaluated for tracked components
     * and is `null` when there are none. Reading availability holds no stock and has no effect on
     * `version`. Write responses and webhooks omit this field. See `is_available_for_sale` for
     * sale status. Routed inventory and license key stock for one order line, computed at read
     * time. Reads hold no stock.
     */
    "inventory_availability"?: InventoryAvailability;
    /**
     * Whether the bundle can be sold now: it is `active`, has at least one component, every
     * component's variant and product are `active`, and `delivery_configuration_status` isn't
     * `action_required`. Stock isn't considered.
     */
    "is_available_for_sale": boolean;
    /**
     * Identifier of the merchant that owns this resource. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     */
    "merchant_id"?: string;
    /**
     * Caller-owned metadata stored on this resource. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * Attached modifier set, included when expand=modifier_set is requested. Requires
     * commerce.catalog.read in addition to the resource's read scope. Present only when `expand`
     * includes `modifier_set`; `null` when expanded and there is no related modifier set. anyOf[1]
     * (Value): {@link ModifierSet}. A reusable collection of customization groups. anyOf[2]
     * (Value): null.
     */
    "modifier_set"?: ((ModifierSet) | (null));
    /**
     * ID of the modifier set attached to the bundle. `null` when no modifier set is attached.
     * Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id": string | null;
    /** Bundle name shown to buyers. */
    "name": string;
    /** Stock keeping unit assigned to this sellable item. */
    "sku"?: string;
    /**
     * Bundle lifecycle status. Archived bundles remain readable and cannot be edited. Value enum:
     * "active", "inactive", "archived".
     */
    "status": "active" | "inactive" | "archived" | (string & {});
    /**
     * Price charged for one unit, in the currency's smallest unit. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "unit_price_money": MoneyValue;
    /**
     * When this resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at"?: string;
    /**
     * Current resource version. Send it as expected_version to reject a write if the resource has
     * changed. Format: uint64. minimum: 0.
     */
    "version": number;
};
export type BundleArchivedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookBundle;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "barcode"?: ((string) | (null));
            "bundle_id"?: ((string) | (null));
            "categories"?: ((Array<CategoryReferencePreviousAttributes>) | (null));
            "component_count"?: ((number) | (null));
            "components"?: ((Array<BundleComponentPreviousAttributes>) | (null));
            "created_at"?: ((string) | (null));
            "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
            "description"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
            "is_available_for_sale"?: ((boolean) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "modifier_set_id"?: ((string) | (null));
            "name"?: ((string) | (null));
            "sku"?: ((string) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "bundle.archived";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookBundle;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "barcode"?: ((string) | (null));
            "bundle_id"?: ((string) | (null));
            "categories"?: ((Array<CategoryReferencePreviousAttributes>) | (null));
            "component_count"?: ((number) | (null));
            "components"?: ((Array<BundleComponentPreviousAttributes>) | (null));
            "created_at"?: ((string) | (null));
            "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
            "description"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
            "is_available_for_sale"?: ((boolean) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "modifier_set_id"?: ((string) | (null));
            "name"?: ((string) | (null));
            "sku"?: ((string) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "bundle.archived";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "bundle.archived";
});
/**
 * The `bundle.archived` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type BundleArchivedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookBundle}. The resource snapshot, without
     * expansions. Webhooks omit these fields: `modifier_set`, `inventory_availability`.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.barcode (Optional): string or null. Barcode assigned to this sellable
     * item. previous_attributes.barcode.anyOf[1] (Value): string. Barcode assigned to this
     * sellable item. previous_attributes.barcode.anyOf[2] (Value): null.
     * previous_attributes.bundle_id (Optional): string or null. Stable identifier of the bundle.
     * previous_attributes.bundle_id.anyOf[1] (Value): string. Stable identifier of the bundle.
     * Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". previous_attributes.bundle_id.anyOf[2] (Value):
     * null. previous_attributes.categories (Optional): Array of {@link
     * CategoryReferencePreviousAttributes} or null. Always present. Empty collections are returned
     * as []. previous_attributes.categories.anyOf[1] (Value): Array of {@link
     * CategoryReferencePreviousAttributes}. Always present. Empty collections are returned as [].
     * previous_attributes.categories.anyOf[1][] (Value): {@link
     * CategoryReferencePreviousAttributes}. previous_attributes.categories.anyOf[2] (Value): null.
     * previous_attributes.component_count (Optional): integer or null. Number of components in the
     * bundle. previous_attributes.component_count.anyOf[1] (Value): integer. Number of components
     * in the bundle. Format: int32. previous_attributes.component_count.anyOf[2] (Value): null.
     * previous_attributes.components (Optional): Array of {@link
     * BundleComponentPreviousAttributes} or null. The bundle's components in position order, on
     * every bundle response including list rows. [] only when the bundle has no components.
     * previous_attributes.components.anyOf[1] (Value): Array of {@link
     * BundleComponentPreviousAttributes}. The bundle's components in position order, on every
     * bundle response including list rows. [] only when the bundle has no components.
     * previous_attributes.components.anyOf[1][] (Value): {@link
     * BundleComponentPreviousAttributes}. previous_attributes.components.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When this resource was created,
     * as an RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value): string. When this
     * resource was created, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null.
     * previous_attributes.delivery_configuration_status (Optional): string or null. Delivery
     * readiness aggregated across the bundle's components. A bundle with no components reports
     * `not_applicable`. Value enum: "configured", "action_required", "not_applicable".
     * previous_attributes.delivery_configuration_status.anyOf[1] (Value): string. Delivery
     * readiness aggregated across the bundle's components. A bundle with no components reports
     * `not_applicable`. Value enum: "configured", "action_required", "not_applicable".
     * previous_attributes.delivery_configuration_status.anyOf[2] (Value): null.
     * previous_attributes.description (Optional): string or null. Description of the bundle shown
     * to buyers. previous_attributes.description.anyOf[1] (Value): string. Description of the
     * bundle shown to buyers. previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.images
     * (Optional): Array of {@link ImageAttachmentPreviousAttributes} or null. Images attached to
     * this resource, in display order. The first image is primary.
     * previous_attributes.images.anyOf[1] (Value): Array of {@link
     * ImageAttachmentPreviousAttributes}. Images attached to this resource, in display order. The
     * first image is primary. previous_attributes.images.anyOf[1][] (Value): {@link
     * ImageAttachmentPreviousAttributes}. previous_attributes.images.anyOf[2] (Value): null.
     * previous_attributes.is_available_for_sale (Optional): boolean or null. Whether the bundle
     * can be sold now: it is `active`, has at least one component, every component's variant and
     * product are `active`, and `delivery_configuration_status` isn't `action_required`. Stock
     * isn't considered. previous_attributes.is_available_for_sale.anyOf[1] (Value): boolean.
     * Whether the bundle can be sold now: it is `active`, has at least one component, every
     * component's variant and product are `active`, and `delivery_configuration_status` isn't
     * `action_required`. Stock isn't considered.
     * previous_attributes.is_available_for_sale.anyOf[2] (Value): null.
     * previous_attributes.merchant_id (Optional): string or null. Identifier of the merchant that
     * owns this resource. previous_attributes.merchant_id.anyOf[1] (Value): string. Identifier of
     * the merchant that owns this resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Caller-owned metadata stored on this resource.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.modifier_set_id
     * (Optional): string or null. ID of the modifier set attached to the bundle. `null` when no
     * modifier set is attached. previous_attributes.modifier_set_id.anyOf[1] (Value): string. ID
     * of the modifier set attached to the bundle. `null` when no modifier set is attached.
     * Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR". previous_attributes.modifier_set_id.anyOf[2]
     * (Value): null. previous_attributes.name (Optional): string or null. Bundle name shown to
     * buyers. previous_attributes.name.anyOf[1] (Value): string. Bundle name shown to buyers.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.sku (Optional): string
     * or null. Stock keeping unit assigned to this sellable item. previous_attributes.sku.anyOf[1]
     * (Value): string. Stock keeping unit assigned to this sellable item.
     * previous_attributes.sku.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Bundle lifecycle status. Archived bundles remain readable and cannot be
     * edited. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[1]
     * (Value): string. Bundle lifecycle status. Archived bundles remain readable and cannot be
     * edited. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.unit_price_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Price charged for one unit, in the currency's
     * smallest unit. previous_attributes.unit_price_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.unit_price_money.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When this resource last changed,
     * as an RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string. When this
     * resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Current resource version. Send it
     * as expected_version to reject a write if the resource has changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Current resource version. Send it as
     * expected_version to reject a write if the resource has changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `modifier_set`,
         * `inventory_availability`.
         */
        "object": WebhookBundle;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. barcode (Optional): string or null. Barcode
         * assigned to this sellable item. barcode.anyOf[1] (Value): string. Barcode assigned to
         * this sellable item. barcode.anyOf[2] (Value): null. bundle_id (Optional): string or
         * null. Stable identifier of the bundle. bundle_id.anyOf[1] (Value): string. Stable
         * identifier of the bundle. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". bundle_id.anyOf[2]
         * (Value): null. categories (Optional): Array of {@link
         * CategoryReferencePreviousAttributes} or null. Always present. Empty collections are
         * returned as []. categories.anyOf[1] (Value): Array of {@link
         * CategoryReferencePreviousAttributes}. Always present. Empty collections are returned as
         * []. categories.anyOf[1][] (Value): {@link CategoryReferencePreviousAttributes}.
         * categories.anyOf[2] (Value): null. component_count (Optional): integer or null. Number
         * of components in the bundle. component_count.anyOf[1] (Value): integer. Number of
         * components in the bundle. Format: int32. component_count.anyOf[2] (Value): null.
         * components (Optional): Array of {@link BundleComponentPreviousAttributes} or null. The
         * bundle's components in position order, on every bundle response including list rows. []
         * only when the bundle has no components. components.anyOf[1] (Value): Array of {@link
         * BundleComponentPreviousAttributes}. The bundle's components in position order, on every
         * bundle response including list rows. [] only when the bundle has no components.
         * components.anyOf[1][] (Value): {@link BundleComponentPreviousAttributes}.
         * components.anyOf[2] (Value): null. created_at (Optional): string or null. When this
         * resource was created, as an RFC3339 timestamp. created_at.anyOf[1] (Value): string. When
         * this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. delivery_configuration_status
         * (Optional): string or null. Delivery readiness aggregated across the bundle's
         * components. A bundle with no components reports `not_applicable`. Value enum:
         * "configured", "action_required", "not_applicable".
         * delivery_configuration_status.anyOf[1] (Value): string. Delivery readiness aggregated
         * across the bundle's components. A bundle with no components reports `not_applicable`.
         * Value enum: "configured", "action_required", "not_applicable".
         * delivery_configuration_status.anyOf[2] (Value): null. description (Optional): string or
         * null. Description of the bundle shown to buyers. description.anyOf[1] (Value): string.
         * Description of the bundle shown to buyers. description.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. images
         * (Optional): Array of {@link ImageAttachmentPreviousAttributes} or null. Images attached
         * to this resource, in display order. The first image is primary. images.anyOf[1] (Value):
         * Array of {@link ImageAttachmentPreviousAttributes}. Images attached to this resource, in
         * display order. The first image is primary. images.anyOf[1][] (Value): {@link
         * ImageAttachmentPreviousAttributes}. images.anyOf[2] (Value): null. is_available_for_sale
         * (Optional): boolean or null. Whether the bundle can be sold now: it is `active`, has at
         * least one component, every component's variant and product are `active`, and
         * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
         * is_available_for_sale.anyOf[1] (Value): boolean. Whether the bundle can be sold now: it
         * is `active`, has at least one component, every component's variant and product are
         * `active`, and `delivery_configuration_status` isn't `action_required`. Stock isn't
         * considered. is_available_for_sale.anyOf[2] (Value): null. merchant_id (Optional): string
         * or null. Identifier of the merchant that owns this resource. merchant_id.anyOf[1]
         * (Value): string. Identifier of the merchant that owns this resource. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Caller-owned metadata stored on this resource.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null.
         * modifier_set_id (Optional): string or null. ID of the modifier set attached to the
         * bundle. `null` when no modifier set is attached. modifier_set_id.anyOf[1] (Value):
         * string. ID of the modifier set attached to the bundle. `null` when no modifier set is
         * attached. Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR". modifier_set_id.anyOf[2] (Value):
         * null. name (Optional): string or null. Bundle name shown to buyers. name.anyOf[1]
         * (Value): string. Bundle name shown to buyers. name.anyOf[2] (Value): null. sku
         * (Optional): string or null. Stock keeping unit assigned to this sellable item.
         * sku.anyOf[1] (Value): string. Stock keeping unit assigned to this sellable item.
         * sku.anyOf[2] (Value): null. status (Optional): string or null. Bundle lifecycle status.
         * Archived bundles remain readable and cannot be edited. Value enum: "active", "inactive",
         * "archived". status.anyOf[1] (Value): string. Bundle lifecycle status. Archived bundles
         * remain readable and cannot be edited. Value enum: "active", "inactive", "archived".
         * status.anyOf[2] (Value): null. unit_price_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Price charged for one unit, in the currency's
         * smallest unit. unit_price_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * unit_price_money.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * this resource last changed, as an RFC3339 timestamp. updated_at.anyOf[1] (Value):
         * string. When this resource last changed, as an RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current resource version. Send it as expected_version to reject a write
         * if the resource has changed. version.anyOf[1] (Value): integer. Current resource
         * version. Send it as expected_version to reject a write if the resource has changed.
         * Format: uint64. minimum: 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Barcode assigned to this sellable item. anyOf[1] (Value): string. Barcode assigned
             * to this sellable item. anyOf[2] (Value): null.
             */
            "barcode"?: ((string) | (null));
            /**
             * Stable identifier of the bundle. anyOf[1] (Value): string. Stable identifier of the
             * bundle. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". anyOf[2] (Value): null.
             */
            "bundle_id"?: ((string) | (null));
            /**
             * Always present. Empty collections are returned as []. anyOf[1] (Value): Array of
             * {@link CategoryReferencePreviousAttributes}. Always present. Empty collections are
             * returned as []. anyOf[1][] (Value): {@link CategoryReferencePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "categories"?: ((Array<CategoryReferencePreviousAttributes>) | (null));
            /**
             * Number of components in the bundle. anyOf[1] (Value): integer. Number of components
             * in the bundle. Format: int32. anyOf[2] (Value): null.
             */
            "component_count"?: ((number) | (null));
            /**
             * The bundle's components in position order, on every bundle response including list
             * rows. [] only when the bundle has no components. anyOf[1] (Value): Array of {@link
             * BundleComponentPreviousAttributes}. The bundle's components in position order, on
             * every bundle response including list rows. [] only when the bundle has no
             * components. anyOf[1][] (Value): {@link BundleComponentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "components"?: ((Array<BundleComponentPreviousAttributes>) | (null));
            /**
             * When this resource was created, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Delivery readiness aggregated across the bundle's components. A bundle with no
             * components reports `not_applicable`. Value enum: "configured", "action_required",
             * "not_applicable". anyOf[1] (Value): string. Delivery readiness aggregated across the
             * bundle's components. A bundle with no components reports `not_applicable`. Value
             * enum: "configured", "action_required", "not_applicable". anyOf[2] (Value): null.
             */
            "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
            /**
             * Description of the bundle shown to buyers. anyOf[1] (Value): string. Description of
             * the bundle shown to buyers. anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Images attached to this resource, in display order. The first image is primary.
             * anyOf[1] (Value): Array of {@link ImageAttachmentPreviousAttributes}. Images
             * attached to this resource, in display order. The first image is primary. anyOf[1][]
             * (Value): {@link ImageAttachmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
            /**
             * Whether the bundle can be sold now: it is `active`, has at least one component,
             * every component's variant and product are `active`, and
             * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
             * anyOf[1] (Value): boolean. Whether the bundle can be sold now: it is `active`, has
             * at least one component, every component's variant and product are `active`, and
             * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
             * anyOf[2] (Value): null.
             */
            "is_available_for_sale"?: ((boolean) | (null));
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
             * ID of the modifier set attached to the bundle. `null` when no modifier set is
             * attached. anyOf[1] (Value): string. ID of the modifier set attached to the bundle.
             * `null` when no modifier set is attached. Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR".
             * anyOf[2] (Value): null.
             */
            "modifier_set_id"?: ((string) | (null));
            /**
             * Bundle name shown to buyers. anyOf[1] (Value): string. Bundle name shown to buyers.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Stock keeping unit assigned to this sellable item. anyOf[1] (Value): string. Stock
             * keeping unit assigned to this sellable item. anyOf[2] (Value): null.
             */
            "sku"?: ((string) | (null));
            /**
             * Bundle lifecycle status. Archived bundles remain readable and cannot be edited.
             * Value enum: "active", "inactive", "archived". anyOf[1] (Value): string. Bundle
             * lifecycle status. Archived bundles remain readable and cannot be edited. Value enum:
             * "active", "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * Price charged for one unit, in the currency's smallest unit. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When this resource last changed, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource last changed, as an RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current resource version. Send it as expected_version to reject a write if the
             * resource has changed. anyOf[1] (Value): integer. Current resource version. Send it
             * as expected_version to reject a write if the resource has changed. Format: uint64.
             * minimum: 0. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "bundle.archived". */
    "event_type"?: "bundle.archived";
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
 * The `bundle.archived` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type BundleArchivedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookBundle}. The resource snapshot, without
     * expansions. Webhooks omit these fields: `modifier_set`, `inventory_availability`.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.barcode (Optional): string or null. Barcode assigned to this sellable
     * item. previous_attributes.barcode.anyOf[1] (Value): string. Barcode assigned to this
     * sellable item. previous_attributes.barcode.anyOf[2] (Value): null.
     * previous_attributes.bundle_id (Optional): string or null. Stable identifier of the bundle.
     * previous_attributes.bundle_id.anyOf[1] (Value): string. Stable identifier of the bundle.
     * Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". previous_attributes.bundle_id.anyOf[2] (Value):
     * null. previous_attributes.categories (Optional): Array of {@link
     * CategoryReferencePreviousAttributes} or null. Always present. Empty collections are returned
     * as []. previous_attributes.categories.anyOf[1] (Value): Array of {@link
     * CategoryReferencePreviousAttributes}. Always present. Empty collections are returned as [].
     * previous_attributes.categories.anyOf[1][] (Value): {@link
     * CategoryReferencePreviousAttributes}. previous_attributes.categories.anyOf[2] (Value): null.
     * previous_attributes.component_count (Optional): integer or null. Number of components in the
     * bundle. previous_attributes.component_count.anyOf[1] (Value): integer. Number of components
     * in the bundle. Format: int32. previous_attributes.component_count.anyOf[2] (Value): null.
     * previous_attributes.components (Optional): Array of {@link
     * BundleComponentPreviousAttributes} or null. The bundle's components in position order, on
     * every bundle response including list rows. [] only when the bundle has no components.
     * previous_attributes.components.anyOf[1] (Value): Array of {@link
     * BundleComponentPreviousAttributes}. The bundle's components in position order, on every
     * bundle response including list rows. [] only when the bundle has no components.
     * previous_attributes.components.anyOf[1][] (Value): {@link
     * BundleComponentPreviousAttributes}. previous_attributes.components.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When this resource was created,
     * as an RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value): string. When this
     * resource was created, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null.
     * previous_attributes.delivery_configuration_status (Optional): string or null. Delivery
     * readiness aggregated across the bundle's components. A bundle with no components reports
     * `not_applicable`. Value enum: "configured", "action_required", "not_applicable".
     * previous_attributes.delivery_configuration_status.anyOf[1] (Value): string. Delivery
     * readiness aggregated across the bundle's components. A bundle with no components reports
     * `not_applicable`. Value enum: "configured", "action_required", "not_applicable".
     * previous_attributes.delivery_configuration_status.anyOf[2] (Value): null.
     * previous_attributes.description (Optional): string or null. Description of the bundle shown
     * to buyers. previous_attributes.description.anyOf[1] (Value): string. Description of the
     * bundle shown to buyers. previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.images
     * (Optional): Array of {@link ImageAttachmentPreviousAttributes} or null. Images attached to
     * this resource, in display order. The first image is primary.
     * previous_attributes.images.anyOf[1] (Value): Array of {@link
     * ImageAttachmentPreviousAttributes}. Images attached to this resource, in display order. The
     * first image is primary. previous_attributes.images.anyOf[1][] (Value): {@link
     * ImageAttachmentPreviousAttributes}. previous_attributes.images.anyOf[2] (Value): null.
     * previous_attributes.is_available_for_sale (Optional): boolean or null. Whether the bundle
     * can be sold now: it is `active`, has at least one component, every component's variant and
     * product are `active`, and `delivery_configuration_status` isn't `action_required`. Stock
     * isn't considered. previous_attributes.is_available_for_sale.anyOf[1] (Value): boolean.
     * Whether the bundle can be sold now: it is `active`, has at least one component, every
     * component's variant and product are `active`, and `delivery_configuration_status` isn't
     * `action_required`. Stock isn't considered.
     * previous_attributes.is_available_for_sale.anyOf[2] (Value): null.
     * previous_attributes.merchant_id (Optional): string or null. Identifier of the merchant that
     * owns this resource. previous_attributes.merchant_id.anyOf[1] (Value): string. Identifier of
     * the merchant that owns this resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Caller-owned metadata stored on this resource.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.modifier_set_id
     * (Optional): string or null. ID of the modifier set attached to the bundle. `null` when no
     * modifier set is attached. previous_attributes.modifier_set_id.anyOf[1] (Value): string. ID
     * of the modifier set attached to the bundle. `null` when no modifier set is attached.
     * Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR". previous_attributes.modifier_set_id.anyOf[2]
     * (Value): null. previous_attributes.name (Optional): string or null. Bundle name shown to
     * buyers. previous_attributes.name.anyOf[1] (Value): string. Bundle name shown to buyers.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.sku (Optional): string
     * or null. Stock keeping unit assigned to this sellable item. previous_attributes.sku.anyOf[1]
     * (Value): string. Stock keeping unit assigned to this sellable item.
     * previous_attributes.sku.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Bundle lifecycle status. Archived bundles remain readable and cannot be
     * edited. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[1]
     * (Value): string. Bundle lifecycle status. Archived bundles remain readable and cannot be
     * edited. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.unit_price_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Price charged for one unit, in the currency's
     * smallest unit. previous_attributes.unit_price_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.unit_price_money.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When this resource last changed,
     * as an RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string. When this
     * resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Current resource version. Send it
     * as expected_version to reject a write if the resource has changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Current resource version. Send it as
     * expected_version to reject a write if the resource has changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `modifier_set`,
         * `inventory_availability`.
         */
        "object": WebhookBundle;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. barcode (Optional): string or null. Barcode
         * assigned to this sellable item. barcode.anyOf[1] (Value): string. Barcode assigned to
         * this sellable item. barcode.anyOf[2] (Value): null. bundle_id (Optional): string or
         * null. Stable identifier of the bundle. bundle_id.anyOf[1] (Value): string. Stable
         * identifier of the bundle. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". bundle_id.anyOf[2]
         * (Value): null. categories (Optional): Array of {@link
         * CategoryReferencePreviousAttributes} or null. Always present. Empty collections are
         * returned as []. categories.anyOf[1] (Value): Array of {@link
         * CategoryReferencePreviousAttributes}. Always present. Empty collections are returned as
         * []. categories.anyOf[1][] (Value): {@link CategoryReferencePreviousAttributes}.
         * categories.anyOf[2] (Value): null. component_count (Optional): integer or null. Number
         * of components in the bundle. component_count.anyOf[1] (Value): integer. Number of
         * components in the bundle. Format: int32. component_count.anyOf[2] (Value): null.
         * components (Optional): Array of {@link BundleComponentPreviousAttributes} or null. The
         * bundle's components in position order, on every bundle response including list rows. []
         * only when the bundle has no components. components.anyOf[1] (Value): Array of {@link
         * BundleComponentPreviousAttributes}. The bundle's components in position order, on every
         * bundle response including list rows. [] only when the bundle has no components.
         * components.anyOf[1][] (Value): {@link BundleComponentPreviousAttributes}.
         * components.anyOf[2] (Value): null. created_at (Optional): string or null. When this
         * resource was created, as an RFC3339 timestamp. created_at.anyOf[1] (Value): string. When
         * this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. delivery_configuration_status
         * (Optional): string or null. Delivery readiness aggregated across the bundle's
         * components. A bundle with no components reports `not_applicable`. Value enum:
         * "configured", "action_required", "not_applicable".
         * delivery_configuration_status.anyOf[1] (Value): string. Delivery readiness aggregated
         * across the bundle's components. A bundle with no components reports `not_applicable`.
         * Value enum: "configured", "action_required", "not_applicable".
         * delivery_configuration_status.anyOf[2] (Value): null. description (Optional): string or
         * null. Description of the bundle shown to buyers. description.anyOf[1] (Value): string.
         * Description of the bundle shown to buyers. description.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. images
         * (Optional): Array of {@link ImageAttachmentPreviousAttributes} or null. Images attached
         * to this resource, in display order. The first image is primary. images.anyOf[1] (Value):
         * Array of {@link ImageAttachmentPreviousAttributes}. Images attached to this resource, in
         * display order. The first image is primary. images.anyOf[1][] (Value): {@link
         * ImageAttachmentPreviousAttributes}. images.anyOf[2] (Value): null. is_available_for_sale
         * (Optional): boolean or null. Whether the bundle can be sold now: it is `active`, has at
         * least one component, every component's variant and product are `active`, and
         * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
         * is_available_for_sale.anyOf[1] (Value): boolean. Whether the bundle can be sold now: it
         * is `active`, has at least one component, every component's variant and product are
         * `active`, and `delivery_configuration_status` isn't `action_required`. Stock isn't
         * considered. is_available_for_sale.anyOf[2] (Value): null. merchant_id (Optional): string
         * or null. Identifier of the merchant that owns this resource. merchant_id.anyOf[1]
         * (Value): string. Identifier of the merchant that owns this resource. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Caller-owned metadata stored on this resource.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null.
         * modifier_set_id (Optional): string or null. ID of the modifier set attached to the
         * bundle. `null` when no modifier set is attached. modifier_set_id.anyOf[1] (Value):
         * string. ID of the modifier set attached to the bundle. `null` when no modifier set is
         * attached. Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR". modifier_set_id.anyOf[2] (Value):
         * null. name (Optional): string or null. Bundle name shown to buyers. name.anyOf[1]
         * (Value): string. Bundle name shown to buyers. name.anyOf[2] (Value): null. sku
         * (Optional): string or null. Stock keeping unit assigned to this sellable item.
         * sku.anyOf[1] (Value): string. Stock keeping unit assigned to this sellable item.
         * sku.anyOf[2] (Value): null. status (Optional): string or null. Bundle lifecycle status.
         * Archived bundles remain readable and cannot be edited. Value enum: "active", "inactive",
         * "archived". status.anyOf[1] (Value): string. Bundle lifecycle status. Archived bundles
         * remain readable and cannot be edited. Value enum: "active", "inactive", "archived".
         * status.anyOf[2] (Value): null. unit_price_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Price charged for one unit, in the currency's
         * smallest unit. unit_price_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * unit_price_money.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * this resource last changed, as an RFC3339 timestamp. updated_at.anyOf[1] (Value):
         * string. When this resource last changed, as an RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current resource version. Send it as expected_version to reject a write
         * if the resource has changed. version.anyOf[1] (Value): integer. Current resource
         * version. Send it as expected_version to reject a write if the resource has changed.
         * Format: uint64. minimum: 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Barcode assigned to this sellable item. anyOf[1] (Value): string. Barcode assigned
             * to this sellable item. anyOf[2] (Value): null.
             */
            "barcode"?: ((string) | (null));
            /**
             * Stable identifier of the bundle. anyOf[1] (Value): string. Stable identifier of the
             * bundle. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". anyOf[2] (Value): null.
             */
            "bundle_id"?: ((string) | (null));
            /**
             * Always present. Empty collections are returned as []. anyOf[1] (Value): Array of
             * {@link CategoryReferencePreviousAttributes}. Always present. Empty collections are
             * returned as []. anyOf[1][] (Value): {@link CategoryReferencePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "categories"?: ((Array<CategoryReferencePreviousAttributes>) | (null));
            /**
             * Number of components in the bundle. anyOf[1] (Value): integer. Number of components
             * in the bundle. Format: int32. anyOf[2] (Value): null.
             */
            "component_count"?: ((number) | (null));
            /**
             * The bundle's components in position order, on every bundle response including list
             * rows. [] only when the bundle has no components. anyOf[1] (Value): Array of {@link
             * BundleComponentPreviousAttributes}. The bundle's components in position order, on
             * every bundle response including list rows. [] only when the bundle has no
             * components. anyOf[1][] (Value): {@link BundleComponentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "components"?: ((Array<BundleComponentPreviousAttributes>) | (null));
            /**
             * When this resource was created, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Delivery readiness aggregated across the bundle's components. A bundle with no
             * components reports `not_applicable`. Value enum: "configured", "action_required",
             * "not_applicable". anyOf[1] (Value): string. Delivery readiness aggregated across the
             * bundle's components. A bundle with no components reports `not_applicable`. Value
             * enum: "configured", "action_required", "not_applicable". anyOf[2] (Value): null.
             */
            "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
            /**
             * Description of the bundle shown to buyers. anyOf[1] (Value): string. Description of
             * the bundle shown to buyers. anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Images attached to this resource, in display order. The first image is primary.
             * anyOf[1] (Value): Array of {@link ImageAttachmentPreviousAttributes}. Images
             * attached to this resource, in display order. The first image is primary. anyOf[1][]
             * (Value): {@link ImageAttachmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
            /**
             * Whether the bundle can be sold now: it is `active`, has at least one component,
             * every component's variant and product are `active`, and
             * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
             * anyOf[1] (Value): boolean. Whether the bundle can be sold now: it is `active`, has
             * at least one component, every component's variant and product are `active`, and
             * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
             * anyOf[2] (Value): null.
             */
            "is_available_for_sale"?: ((boolean) | (null));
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
             * ID of the modifier set attached to the bundle. `null` when no modifier set is
             * attached. anyOf[1] (Value): string. ID of the modifier set attached to the bundle.
             * `null` when no modifier set is attached. Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR".
             * anyOf[2] (Value): null.
             */
            "modifier_set_id"?: ((string) | (null));
            /**
             * Bundle name shown to buyers. anyOf[1] (Value): string. Bundle name shown to buyers.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Stock keeping unit assigned to this sellable item. anyOf[1] (Value): string. Stock
             * keeping unit assigned to this sellable item. anyOf[2] (Value): null.
             */
            "sku"?: ((string) | (null));
            /**
             * Bundle lifecycle status. Archived bundles remain readable and cannot be edited.
             * Value enum: "active", "inactive", "archived". anyOf[1] (Value): string. Bundle
             * lifecycle status. Archived bundles remain readable and cannot be edited. Value enum:
             * "active", "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * Price charged for one unit, in the currency's smallest unit. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When this resource last changed, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource last changed, as an RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current resource version. Send it as expected_version to reject a write if the
             * resource has changed. anyOf[1] (Value): integer. Current resource version. Send it
             * as expected_version to reject a write if the resource has changed. Format: uint64.
             * minimum: 0. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "bundle.archived". */
    "event_type"?: "bundle.archived";
});
/** An item included in a bundle. */
export type BundleComponent = {
    /**
     * Stable identifier of this component within its bundle. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id": string;
    /**
     * Reason the component's delivery configuration needs attention. Value enum:
     * "delivery_profile_missing", "delivery_profile_inactive".
     */
    "delivery_configuration_reason"?: "delivery_profile_missing" | "delivery_profile_inactive" | (string & {});
    /**
     * Whether the component's delivery configuration is ready, needs attention, or does not apply.
     * Value enum: "configured", "action_required", "not_applicable".
     */
    "delivery_configuration_status": "configured" | "action_required" | "not_applicable" | (string & {});
    /**
     * Delivery profile used for this component, including any component override. Example:
     * "dprof_01KEZF7C0020J13FQYNY9854R0".
     */
    "delivery_profile_id"?: string;
    /** Display order among the bundle's components, starting at zero. Format: int32. */
    "position": number;
    /**
     * Identifier of the product the component's variant belongs to. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id"?: string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int32. */
    "quantity": number;
    /**
     * Summary of the component's variant and its selected options. A summary of the variant that
     * fills a bundle component: its names, SKU, selected options, and whether it is available for
     * sale.
     */
    "variant"?: BundleComponentVariantSummary;
    /**
     * Identifier of the product variant included in the bundle. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id": string;
};
/** A page of `BundleComponent` objects. */
export type BundleComponentListResponse = {
    /**
     * The requested bundle component data. [] (Value): {@link BundleComponent}. An item included
     * in a bundle.
     */
    "data": Array<BundleComponent>;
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
export type BundleComponentPreviousAttributes = {
    /**
     * Stable identifier of this component within its bundle. anyOf[1] (Value): string. Stable
     * identifier of this component within its bundle. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * anyOf[2] (Value): null.
     */
    "bundle_component_id"?: ((string) | (null));
    /**
     * Reason the component's delivery configuration needs attention. Value enum:
     * "delivery_profile_missing", "delivery_profile_inactive". anyOf[1] (Value): string. Reason
     * the component's delivery configuration needs attention. Value enum:
     * "delivery_profile_missing", "delivery_profile_inactive". anyOf[2] (Value): null.
     */
    "delivery_configuration_reason"?: (("delivery_profile_missing" | "delivery_profile_inactive" | (string & {})) | (null));
    /**
     * Whether the component's delivery configuration is ready, needs attention, or does not apply.
     * Value enum: "configured", "action_required", "not_applicable". anyOf[1] (Value): string.
     * Whether the component's delivery configuration is ready, needs attention, or does not apply.
     * Value enum: "configured", "action_required", "not_applicable". anyOf[2] (Value): null.
     */
    "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
    /**
     * Delivery profile used for this component, including any component override. anyOf[1]
     * (Value): string. Delivery profile used for this component, including any component override.
     * Example: "dprof_01KEZF7C0020J13FQYNY9854R0". anyOf[2] (Value): null.
     */
    "delivery_profile_id"?: ((string) | (null));
    /**
     * Display order among the bundle's components, starting at zero. anyOf[1] (Value): integer.
     * Display order among the bundle's components, starting at zero. Format: int32. anyOf[2]
     * (Value): null.
     */
    "position"?: ((number) | (null));
    /**
     * Identifier of the product the component's variant belongs to. anyOf[1] (Value): string.
     * Identifier of the product the component's variant belongs to. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
     */
    "product_id"?: ((string) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. anyOf[2]
     * (Value): null.
     */
    "quantity"?: ((number) | (null));
    /**
     * Summary of the component's variant and its selected options. anyOf[1] (Value): {@link
     * BundleComponentVariantSummaryPreviousAttributes}. anyOf[2] (Value): null.
     */
    "variant"?: ((BundleComponentVariantSummaryPreviousAttributes) | (null));
    /**
     * Identifier of the product variant included in the bundle. anyOf[1] (Value): string.
     * Identifier of the product variant included in the bundle. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2] (Value): null.
     */
    "variant_id"?: ((string) | (null));
};
/**
 * A summary of the variant that fills a bundle component: its names, SKU, selected options, and
 * whether it is available for sale.
 */
export type BundleComponentVariantSummary = {
    /** Whether the component's variant and its product are both active. */
    "is_available_for_sale": boolean;
    /** Name of the component's variant, when set. */
    "name"?: string;
    /**
     * Identifier of the product this component variant belongs to. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id": string;
    /** Name of the product the variant belongs to. */
    "product_name"?: string;
    /**
     * Option names and values selected by the component's variant. [] (Value): {@link
     * SelectedProductOption}. An option and value chosen for a product variant, such as size
     * Large.
     */
    "selected_options"?: Array<SelectedProductOption>;
    /** Stock keeping unit assigned to the component's variant, when set. */
    "sku"?: string;
    /**
     * Identifier of the product variant included in the component. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id": string;
};
export type BundleComponentVariantSummaryPreviousAttributes = {
    /**
     * Whether the component's variant and its product are both active. anyOf[1] (Value): boolean.
     * Whether the component's variant and its product are both active. anyOf[2] (Value): null.
     */
    "is_available_for_sale"?: ((boolean) | (null));
    /**
     * Name of the component's variant, when set. anyOf[1] (Value): string. Name of the component's
     * variant, when set. anyOf[2] (Value): null.
     */
    "name"?: ((string) | (null));
    /**
     * Identifier of the product this component variant belongs to. anyOf[1] (Value): string.
     * Identifier of the product this component variant belongs to. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
     */
    "product_id"?: ((string) | (null));
    /**
     * Name of the product the variant belongs to. anyOf[1] (Value): string. Name of the product
     * the variant belongs to. anyOf[2] (Value): null.
     */
    "product_name"?: ((string) | (null));
    /**
     * Option names and values selected by the component's variant. anyOf[1] (Value): Array of
     * {@link SelectedProductOptionPreviousAttributes}. Option names and values selected by the
     * component's variant. anyOf[1][] (Value): {@link SelectedProductOptionPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "selected_options"?: ((Array<SelectedProductOptionPreviousAttributes>) | (null));
    /**
     * Stock keeping unit assigned to the component's variant, when set. anyOf[1] (Value): string.
     * Stock keeping unit assigned to the component's variant, when set. anyOf[2] (Value): null.
     */
    "sku"?: ((string) | (null));
    /**
     * Identifier of the product variant included in the component. anyOf[1] (Value): string.
     * Identifier of the product variant included in the component. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2] (Value): null.
     */
    "variant_id"?: ((string) | (null));
};
export type BundleCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookBundle;
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "bundle.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookBundle;
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "bundle.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "bundle.created";
});
/**
 * The `bundle.created` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type BundleCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookBundle}. The resource snapshot, without
     * expansions. Webhooks omit these fields: `modifier_set`, `inventory_availability`.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `modifier_set`,
         * `inventory_availability`.
         */
        "object": WebhookBundle;
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "bundle.created". */
    "event_type"?: "bundle.created";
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
 * The `bundle.created` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type BundleCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookBundle}. The resource snapshot, without
     * expansions. Webhooks omit these fields: `modifier_set`, `inventory_availability`.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `modifier_set`,
         * `inventory_availability`.
         */
        "object": WebhookBundle;
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "bundle.created". */
    "event_type"?: "bundle.created";
});
/** A page of `Bundle` objects. */
export type BundleListResponse = {
    /**
     * The requested bundle data. [] (Value): {@link Bundle}. Several variants sold as one line at
     * the bundle's price. A bundle line takes its components' shared taxability and tax category;
     * all components must share both stored values. An unset category uses the merchant default
     * and equals only another unset category.
     */
    "data": Array<Bundle>;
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
/** A response containing `Bundle` data. */
export type BundleResponse = {
    /**
     * The requested bundle data. Several variants sold as one line at the bundle's price. A bundle
     * line takes its components' shared taxability and tax category; all components must share
     * both stored values. An unset category uses the merchant default and equals only another
     * unset category.
     */
    "data": Bundle;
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
export type BundleUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookBundle;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "barcode"?: ((string) | (null));
            "bundle_id"?: ((string) | (null));
            "categories"?: ((Array<CategoryReferencePreviousAttributes>) | (null));
            "component_count"?: ((number) | (null));
            "components"?: ((Array<BundleComponentPreviousAttributes>) | (null));
            "created_at"?: ((string) | (null));
            "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
            "description"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
            "is_available_for_sale"?: ((boolean) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "modifier_set_id"?: ((string) | (null));
            "name"?: ((string) | (null));
            "sku"?: ((string) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "bundle.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookBundle;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "barcode"?: ((string) | (null));
            "bundle_id"?: ((string) | (null));
            "categories"?: ((Array<CategoryReferencePreviousAttributes>) | (null));
            "component_count"?: ((number) | (null));
            "components"?: ((Array<BundleComponentPreviousAttributes>) | (null));
            "created_at"?: ((string) | (null));
            "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
            "description"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
            "is_available_for_sale"?: ((boolean) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "modifier_set_id"?: ((string) | (null));
            "name"?: ((string) | (null));
            "sku"?: ((string) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "bundle.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "bundle.updated";
});
/**
 * The `bundle.updated` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type BundleUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookBundle}. The resource snapshot, without
     * expansions. Webhooks omit these fields: `modifier_set`, `inventory_availability`.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.barcode (Optional): string or null. Barcode assigned to this sellable
     * item. previous_attributes.barcode.anyOf[1] (Value): string. Barcode assigned to this
     * sellable item. previous_attributes.barcode.anyOf[2] (Value): null.
     * previous_attributes.bundle_id (Optional): string or null. Stable identifier of the bundle.
     * previous_attributes.bundle_id.anyOf[1] (Value): string. Stable identifier of the bundle.
     * Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". previous_attributes.bundle_id.anyOf[2] (Value):
     * null. previous_attributes.categories (Optional): Array of {@link
     * CategoryReferencePreviousAttributes} or null. Always present. Empty collections are returned
     * as []. previous_attributes.categories.anyOf[1] (Value): Array of {@link
     * CategoryReferencePreviousAttributes}. Always present. Empty collections are returned as [].
     * previous_attributes.categories.anyOf[1][] (Value): {@link
     * CategoryReferencePreviousAttributes}. previous_attributes.categories.anyOf[2] (Value): null.
     * previous_attributes.component_count (Optional): integer or null. Number of components in the
     * bundle. previous_attributes.component_count.anyOf[1] (Value): integer. Number of components
     * in the bundle. Format: int32. previous_attributes.component_count.anyOf[2] (Value): null.
     * previous_attributes.components (Optional): Array of {@link
     * BundleComponentPreviousAttributes} or null. The bundle's components in position order, on
     * every bundle response including list rows. [] only when the bundle has no components.
     * previous_attributes.components.anyOf[1] (Value): Array of {@link
     * BundleComponentPreviousAttributes}. The bundle's components in position order, on every
     * bundle response including list rows. [] only when the bundle has no components.
     * previous_attributes.components.anyOf[1][] (Value): {@link
     * BundleComponentPreviousAttributes}. previous_attributes.components.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When this resource was created,
     * as an RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value): string. When this
     * resource was created, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null.
     * previous_attributes.delivery_configuration_status (Optional): string or null. Delivery
     * readiness aggregated across the bundle's components. A bundle with no components reports
     * `not_applicable`. Value enum: "configured", "action_required", "not_applicable".
     * previous_attributes.delivery_configuration_status.anyOf[1] (Value): string. Delivery
     * readiness aggregated across the bundle's components. A bundle with no components reports
     * `not_applicable`. Value enum: "configured", "action_required", "not_applicable".
     * previous_attributes.delivery_configuration_status.anyOf[2] (Value): null.
     * previous_attributes.description (Optional): string or null. Description of the bundle shown
     * to buyers. previous_attributes.description.anyOf[1] (Value): string. Description of the
     * bundle shown to buyers. previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.images
     * (Optional): Array of {@link ImageAttachmentPreviousAttributes} or null. Images attached to
     * this resource, in display order. The first image is primary.
     * previous_attributes.images.anyOf[1] (Value): Array of {@link
     * ImageAttachmentPreviousAttributes}. Images attached to this resource, in display order. The
     * first image is primary. previous_attributes.images.anyOf[1][] (Value): {@link
     * ImageAttachmentPreviousAttributes}. previous_attributes.images.anyOf[2] (Value): null.
     * previous_attributes.is_available_for_sale (Optional): boolean or null. Whether the bundle
     * can be sold now: it is `active`, has at least one component, every component's variant and
     * product are `active`, and `delivery_configuration_status` isn't `action_required`. Stock
     * isn't considered. previous_attributes.is_available_for_sale.anyOf[1] (Value): boolean.
     * Whether the bundle can be sold now: it is `active`, has at least one component, every
     * component's variant and product are `active`, and `delivery_configuration_status` isn't
     * `action_required`. Stock isn't considered.
     * previous_attributes.is_available_for_sale.anyOf[2] (Value): null.
     * previous_attributes.merchant_id (Optional): string or null. Identifier of the merchant that
     * owns this resource. previous_attributes.merchant_id.anyOf[1] (Value): string. Identifier of
     * the merchant that owns this resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Caller-owned metadata stored on this resource.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.modifier_set_id
     * (Optional): string or null. ID of the modifier set attached to the bundle. `null` when no
     * modifier set is attached. previous_attributes.modifier_set_id.anyOf[1] (Value): string. ID
     * of the modifier set attached to the bundle. `null` when no modifier set is attached.
     * Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR". previous_attributes.modifier_set_id.anyOf[2]
     * (Value): null. previous_attributes.name (Optional): string or null. Bundle name shown to
     * buyers. previous_attributes.name.anyOf[1] (Value): string. Bundle name shown to buyers.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.sku (Optional): string
     * or null. Stock keeping unit assigned to this sellable item. previous_attributes.sku.anyOf[1]
     * (Value): string. Stock keeping unit assigned to this sellable item.
     * previous_attributes.sku.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Bundle lifecycle status. Archived bundles remain readable and cannot be
     * edited. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[1]
     * (Value): string. Bundle lifecycle status. Archived bundles remain readable and cannot be
     * edited. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.unit_price_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Price charged for one unit, in the currency's
     * smallest unit. previous_attributes.unit_price_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.unit_price_money.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When this resource last changed,
     * as an RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string. When this
     * resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Current resource version. Send it
     * as expected_version to reject a write if the resource has changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Current resource version. Send it as
     * expected_version to reject a write if the resource has changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `modifier_set`,
         * `inventory_availability`.
         */
        "object": WebhookBundle;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. barcode (Optional): string or null. Barcode
         * assigned to this sellable item. barcode.anyOf[1] (Value): string. Barcode assigned to
         * this sellable item. barcode.anyOf[2] (Value): null. bundle_id (Optional): string or
         * null. Stable identifier of the bundle. bundle_id.anyOf[1] (Value): string. Stable
         * identifier of the bundle. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". bundle_id.anyOf[2]
         * (Value): null. categories (Optional): Array of {@link
         * CategoryReferencePreviousAttributes} or null. Always present. Empty collections are
         * returned as []. categories.anyOf[1] (Value): Array of {@link
         * CategoryReferencePreviousAttributes}. Always present. Empty collections are returned as
         * []. categories.anyOf[1][] (Value): {@link CategoryReferencePreviousAttributes}.
         * categories.anyOf[2] (Value): null. component_count (Optional): integer or null. Number
         * of components in the bundle. component_count.anyOf[1] (Value): integer. Number of
         * components in the bundle. Format: int32. component_count.anyOf[2] (Value): null.
         * components (Optional): Array of {@link BundleComponentPreviousAttributes} or null. The
         * bundle's components in position order, on every bundle response including list rows. []
         * only when the bundle has no components. components.anyOf[1] (Value): Array of {@link
         * BundleComponentPreviousAttributes}. The bundle's components in position order, on every
         * bundle response including list rows. [] only when the bundle has no components.
         * components.anyOf[1][] (Value): {@link BundleComponentPreviousAttributes}.
         * components.anyOf[2] (Value): null. created_at (Optional): string or null. When this
         * resource was created, as an RFC3339 timestamp. created_at.anyOf[1] (Value): string. When
         * this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. delivery_configuration_status
         * (Optional): string or null. Delivery readiness aggregated across the bundle's
         * components. A bundle with no components reports `not_applicable`. Value enum:
         * "configured", "action_required", "not_applicable".
         * delivery_configuration_status.anyOf[1] (Value): string. Delivery readiness aggregated
         * across the bundle's components. A bundle with no components reports `not_applicable`.
         * Value enum: "configured", "action_required", "not_applicable".
         * delivery_configuration_status.anyOf[2] (Value): null. description (Optional): string or
         * null. Description of the bundle shown to buyers. description.anyOf[1] (Value): string.
         * Description of the bundle shown to buyers. description.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. images
         * (Optional): Array of {@link ImageAttachmentPreviousAttributes} or null. Images attached
         * to this resource, in display order. The first image is primary. images.anyOf[1] (Value):
         * Array of {@link ImageAttachmentPreviousAttributes}. Images attached to this resource, in
         * display order. The first image is primary. images.anyOf[1][] (Value): {@link
         * ImageAttachmentPreviousAttributes}. images.anyOf[2] (Value): null. is_available_for_sale
         * (Optional): boolean or null. Whether the bundle can be sold now: it is `active`, has at
         * least one component, every component's variant and product are `active`, and
         * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
         * is_available_for_sale.anyOf[1] (Value): boolean. Whether the bundle can be sold now: it
         * is `active`, has at least one component, every component's variant and product are
         * `active`, and `delivery_configuration_status` isn't `action_required`. Stock isn't
         * considered. is_available_for_sale.anyOf[2] (Value): null. merchant_id (Optional): string
         * or null. Identifier of the merchant that owns this resource. merchant_id.anyOf[1]
         * (Value): string. Identifier of the merchant that owns this resource. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Caller-owned metadata stored on this resource.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null.
         * modifier_set_id (Optional): string or null. ID of the modifier set attached to the
         * bundle. `null` when no modifier set is attached. modifier_set_id.anyOf[1] (Value):
         * string. ID of the modifier set attached to the bundle. `null` when no modifier set is
         * attached. Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR". modifier_set_id.anyOf[2] (Value):
         * null. name (Optional): string or null. Bundle name shown to buyers. name.anyOf[1]
         * (Value): string. Bundle name shown to buyers. name.anyOf[2] (Value): null. sku
         * (Optional): string or null. Stock keeping unit assigned to this sellable item.
         * sku.anyOf[1] (Value): string. Stock keeping unit assigned to this sellable item.
         * sku.anyOf[2] (Value): null. status (Optional): string or null. Bundle lifecycle status.
         * Archived bundles remain readable and cannot be edited. Value enum: "active", "inactive",
         * "archived". status.anyOf[1] (Value): string. Bundle lifecycle status. Archived bundles
         * remain readable and cannot be edited. Value enum: "active", "inactive", "archived".
         * status.anyOf[2] (Value): null. unit_price_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Price charged for one unit, in the currency's
         * smallest unit. unit_price_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * unit_price_money.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * this resource last changed, as an RFC3339 timestamp. updated_at.anyOf[1] (Value):
         * string. When this resource last changed, as an RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current resource version. Send it as expected_version to reject a write
         * if the resource has changed. version.anyOf[1] (Value): integer. Current resource
         * version. Send it as expected_version to reject a write if the resource has changed.
         * Format: uint64. minimum: 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Barcode assigned to this sellable item. anyOf[1] (Value): string. Barcode assigned
             * to this sellable item. anyOf[2] (Value): null.
             */
            "barcode"?: ((string) | (null));
            /**
             * Stable identifier of the bundle. anyOf[1] (Value): string. Stable identifier of the
             * bundle. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". anyOf[2] (Value): null.
             */
            "bundle_id"?: ((string) | (null));
            /**
             * Always present. Empty collections are returned as []. anyOf[1] (Value): Array of
             * {@link CategoryReferencePreviousAttributes}. Always present. Empty collections are
             * returned as []. anyOf[1][] (Value): {@link CategoryReferencePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "categories"?: ((Array<CategoryReferencePreviousAttributes>) | (null));
            /**
             * Number of components in the bundle. anyOf[1] (Value): integer. Number of components
             * in the bundle. Format: int32. anyOf[2] (Value): null.
             */
            "component_count"?: ((number) | (null));
            /**
             * The bundle's components in position order, on every bundle response including list
             * rows. [] only when the bundle has no components. anyOf[1] (Value): Array of {@link
             * BundleComponentPreviousAttributes}. The bundle's components in position order, on
             * every bundle response including list rows. [] only when the bundle has no
             * components. anyOf[1][] (Value): {@link BundleComponentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "components"?: ((Array<BundleComponentPreviousAttributes>) | (null));
            /**
             * When this resource was created, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Delivery readiness aggregated across the bundle's components. A bundle with no
             * components reports `not_applicable`. Value enum: "configured", "action_required",
             * "not_applicable". anyOf[1] (Value): string. Delivery readiness aggregated across the
             * bundle's components. A bundle with no components reports `not_applicable`. Value
             * enum: "configured", "action_required", "not_applicable". anyOf[2] (Value): null.
             */
            "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
            /**
             * Description of the bundle shown to buyers. anyOf[1] (Value): string. Description of
             * the bundle shown to buyers. anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Images attached to this resource, in display order. The first image is primary.
             * anyOf[1] (Value): Array of {@link ImageAttachmentPreviousAttributes}. Images
             * attached to this resource, in display order. The first image is primary. anyOf[1][]
             * (Value): {@link ImageAttachmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
            /**
             * Whether the bundle can be sold now: it is `active`, has at least one component,
             * every component's variant and product are `active`, and
             * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
             * anyOf[1] (Value): boolean. Whether the bundle can be sold now: it is `active`, has
             * at least one component, every component's variant and product are `active`, and
             * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
             * anyOf[2] (Value): null.
             */
            "is_available_for_sale"?: ((boolean) | (null));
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
             * ID of the modifier set attached to the bundle. `null` when no modifier set is
             * attached. anyOf[1] (Value): string. ID of the modifier set attached to the bundle.
             * `null` when no modifier set is attached. Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR".
             * anyOf[2] (Value): null.
             */
            "modifier_set_id"?: ((string) | (null));
            /**
             * Bundle name shown to buyers. anyOf[1] (Value): string. Bundle name shown to buyers.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Stock keeping unit assigned to this sellable item. anyOf[1] (Value): string. Stock
             * keeping unit assigned to this sellable item. anyOf[2] (Value): null.
             */
            "sku"?: ((string) | (null));
            /**
             * Bundle lifecycle status. Archived bundles remain readable and cannot be edited.
             * Value enum: "active", "inactive", "archived". anyOf[1] (Value): string. Bundle
             * lifecycle status. Archived bundles remain readable and cannot be edited. Value enum:
             * "active", "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * Price charged for one unit, in the currency's smallest unit. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When this resource last changed, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource last changed, as an RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current resource version. Send it as expected_version to reject a write if the
             * resource has changed. anyOf[1] (Value): integer. Current resource version. Send it
             * as expected_version to reject a write if the resource has changed. Format: uint64.
             * minimum: 0. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "bundle.updated". */
    "event_type"?: "bundle.updated";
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
 * The `bundle.updated` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type BundleUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookBundle}. The resource snapshot, without
     * expansions. Webhooks omit these fields: `modifier_set`, `inventory_availability`.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.barcode (Optional): string or null. Barcode assigned to this sellable
     * item. previous_attributes.barcode.anyOf[1] (Value): string. Barcode assigned to this
     * sellable item. previous_attributes.barcode.anyOf[2] (Value): null.
     * previous_attributes.bundle_id (Optional): string or null. Stable identifier of the bundle.
     * previous_attributes.bundle_id.anyOf[1] (Value): string. Stable identifier of the bundle.
     * Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". previous_attributes.bundle_id.anyOf[2] (Value):
     * null. previous_attributes.categories (Optional): Array of {@link
     * CategoryReferencePreviousAttributes} or null. Always present. Empty collections are returned
     * as []. previous_attributes.categories.anyOf[1] (Value): Array of {@link
     * CategoryReferencePreviousAttributes}. Always present. Empty collections are returned as [].
     * previous_attributes.categories.anyOf[1][] (Value): {@link
     * CategoryReferencePreviousAttributes}. previous_attributes.categories.anyOf[2] (Value): null.
     * previous_attributes.component_count (Optional): integer or null. Number of components in the
     * bundle. previous_attributes.component_count.anyOf[1] (Value): integer. Number of components
     * in the bundle. Format: int32. previous_attributes.component_count.anyOf[2] (Value): null.
     * previous_attributes.components (Optional): Array of {@link
     * BundleComponentPreviousAttributes} or null. The bundle's components in position order, on
     * every bundle response including list rows. [] only when the bundle has no components.
     * previous_attributes.components.anyOf[1] (Value): Array of {@link
     * BundleComponentPreviousAttributes}. The bundle's components in position order, on every
     * bundle response including list rows. [] only when the bundle has no components.
     * previous_attributes.components.anyOf[1][] (Value): {@link
     * BundleComponentPreviousAttributes}. previous_attributes.components.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When this resource was created,
     * as an RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value): string. When this
     * resource was created, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null.
     * previous_attributes.delivery_configuration_status (Optional): string or null. Delivery
     * readiness aggregated across the bundle's components. A bundle with no components reports
     * `not_applicable`. Value enum: "configured", "action_required", "not_applicable".
     * previous_attributes.delivery_configuration_status.anyOf[1] (Value): string. Delivery
     * readiness aggregated across the bundle's components. A bundle with no components reports
     * `not_applicable`. Value enum: "configured", "action_required", "not_applicable".
     * previous_attributes.delivery_configuration_status.anyOf[2] (Value): null.
     * previous_attributes.description (Optional): string or null. Description of the bundle shown
     * to buyers. previous_attributes.description.anyOf[1] (Value): string. Description of the
     * bundle shown to buyers. previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.images
     * (Optional): Array of {@link ImageAttachmentPreviousAttributes} or null. Images attached to
     * this resource, in display order. The first image is primary.
     * previous_attributes.images.anyOf[1] (Value): Array of {@link
     * ImageAttachmentPreviousAttributes}. Images attached to this resource, in display order. The
     * first image is primary. previous_attributes.images.anyOf[1][] (Value): {@link
     * ImageAttachmentPreviousAttributes}. previous_attributes.images.anyOf[2] (Value): null.
     * previous_attributes.is_available_for_sale (Optional): boolean or null. Whether the bundle
     * can be sold now: it is `active`, has at least one component, every component's variant and
     * product are `active`, and `delivery_configuration_status` isn't `action_required`. Stock
     * isn't considered. previous_attributes.is_available_for_sale.anyOf[1] (Value): boolean.
     * Whether the bundle can be sold now: it is `active`, has at least one component, every
     * component's variant and product are `active`, and `delivery_configuration_status` isn't
     * `action_required`. Stock isn't considered.
     * previous_attributes.is_available_for_sale.anyOf[2] (Value): null.
     * previous_attributes.merchant_id (Optional): string or null. Identifier of the merchant that
     * owns this resource. previous_attributes.merchant_id.anyOf[1] (Value): string. Identifier of
     * the merchant that owns this resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Caller-owned metadata stored on this resource.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.modifier_set_id
     * (Optional): string or null. ID of the modifier set attached to the bundle. `null` when no
     * modifier set is attached. previous_attributes.modifier_set_id.anyOf[1] (Value): string. ID
     * of the modifier set attached to the bundle. `null` when no modifier set is attached.
     * Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR". previous_attributes.modifier_set_id.anyOf[2]
     * (Value): null. previous_attributes.name (Optional): string or null. Bundle name shown to
     * buyers. previous_attributes.name.anyOf[1] (Value): string. Bundle name shown to buyers.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.sku (Optional): string
     * or null. Stock keeping unit assigned to this sellable item. previous_attributes.sku.anyOf[1]
     * (Value): string. Stock keeping unit assigned to this sellable item.
     * previous_attributes.sku.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Bundle lifecycle status. Archived bundles remain readable and cannot be
     * edited. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[1]
     * (Value): string. Bundle lifecycle status. Archived bundles remain readable and cannot be
     * edited. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.unit_price_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Price charged for one unit, in the currency's
     * smallest unit. previous_attributes.unit_price_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.unit_price_money.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When this resource last changed,
     * as an RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string. When this
     * resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Current resource version. Send it
     * as expected_version to reject a write if the resource has changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Current resource version. Send it as
     * expected_version to reject a write if the resource has changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `modifier_set`,
         * `inventory_availability`.
         */
        "object": WebhookBundle;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. barcode (Optional): string or null. Barcode
         * assigned to this sellable item. barcode.anyOf[1] (Value): string. Barcode assigned to
         * this sellable item. barcode.anyOf[2] (Value): null. bundle_id (Optional): string or
         * null. Stable identifier of the bundle. bundle_id.anyOf[1] (Value): string. Stable
         * identifier of the bundle. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". bundle_id.anyOf[2]
         * (Value): null. categories (Optional): Array of {@link
         * CategoryReferencePreviousAttributes} or null. Always present. Empty collections are
         * returned as []. categories.anyOf[1] (Value): Array of {@link
         * CategoryReferencePreviousAttributes}. Always present. Empty collections are returned as
         * []. categories.anyOf[1][] (Value): {@link CategoryReferencePreviousAttributes}.
         * categories.anyOf[2] (Value): null. component_count (Optional): integer or null. Number
         * of components in the bundle. component_count.anyOf[1] (Value): integer. Number of
         * components in the bundle. Format: int32. component_count.anyOf[2] (Value): null.
         * components (Optional): Array of {@link BundleComponentPreviousAttributes} or null. The
         * bundle's components in position order, on every bundle response including list rows. []
         * only when the bundle has no components. components.anyOf[1] (Value): Array of {@link
         * BundleComponentPreviousAttributes}. The bundle's components in position order, on every
         * bundle response including list rows. [] only when the bundle has no components.
         * components.anyOf[1][] (Value): {@link BundleComponentPreviousAttributes}.
         * components.anyOf[2] (Value): null. created_at (Optional): string or null. When this
         * resource was created, as an RFC3339 timestamp. created_at.anyOf[1] (Value): string. When
         * this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. delivery_configuration_status
         * (Optional): string or null. Delivery readiness aggregated across the bundle's
         * components. A bundle with no components reports `not_applicable`. Value enum:
         * "configured", "action_required", "not_applicable".
         * delivery_configuration_status.anyOf[1] (Value): string. Delivery readiness aggregated
         * across the bundle's components. A bundle with no components reports `not_applicable`.
         * Value enum: "configured", "action_required", "not_applicable".
         * delivery_configuration_status.anyOf[2] (Value): null. description (Optional): string or
         * null. Description of the bundle shown to buyers. description.anyOf[1] (Value): string.
         * Description of the bundle shown to buyers. description.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. images
         * (Optional): Array of {@link ImageAttachmentPreviousAttributes} or null. Images attached
         * to this resource, in display order. The first image is primary. images.anyOf[1] (Value):
         * Array of {@link ImageAttachmentPreviousAttributes}. Images attached to this resource, in
         * display order. The first image is primary. images.anyOf[1][] (Value): {@link
         * ImageAttachmentPreviousAttributes}. images.anyOf[2] (Value): null. is_available_for_sale
         * (Optional): boolean or null. Whether the bundle can be sold now: it is `active`, has at
         * least one component, every component's variant and product are `active`, and
         * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
         * is_available_for_sale.anyOf[1] (Value): boolean. Whether the bundle can be sold now: it
         * is `active`, has at least one component, every component's variant and product are
         * `active`, and `delivery_configuration_status` isn't `action_required`. Stock isn't
         * considered. is_available_for_sale.anyOf[2] (Value): null. merchant_id (Optional): string
         * or null. Identifier of the merchant that owns this resource. merchant_id.anyOf[1]
         * (Value): string. Identifier of the merchant that owns this resource. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Caller-owned metadata stored on this resource.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null.
         * modifier_set_id (Optional): string or null. ID of the modifier set attached to the
         * bundle. `null` when no modifier set is attached. modifier_set_id.anyOf[1] (Value):
         * string. ID of the modifier set attached to the bundle. `null` when no modifier set is
         * attached. Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR". modifier_set_id.anyOf[2] (Value):
         * null. name (Optional): string or null. Bundle name shown to buyers. name.anyOf[1]
         * (Value): string. Bundle name shown to buyers. name.anyOf[2] (Value): null. sku
         * (Optional): string or null. Stock keeping unit assigned to this sellable item.
         * sku.anyOf[1] (Value): string. Stock keeping unit assigned to this sellable item.
         * sku.anyOf[2] (Value): null. status (Optional): string or null. Bundle lifecycle status.
         * Archived bundles remain readable and cannot be edited. Value enum: "active", "inactive",
         * "archived". status.anyOf[1] (Value): string. Bundle lifecycle status. Archived bundles
         * remain readable and cannot be edited. Value enum: "active", "inactive", "archived".
         * status.anyOf[2] (Value): null. unit_price_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Price charged for one unit, in the currency's
         * smallest unit. unit_price_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * unit_price_money.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * this resource last changed, as an RFC3339 timestamp. updated_at.anyOf[1] (Value):
         * string. When this resource last changed, as an RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current resource version. Send it as expected_version to reject a write
         * if the resource has changed. version.anyOf[1] (Value): integer. Current resource
         * version. Send it as expected_version to reject a write if the resource has changed.
         * Format: uint64. minimum: 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Barcode assigned to this sellable item. anyOf[1] (Value): string. Barcode assigned
             * to this sellable item. anyOf[2] (Value): null.
             */
            "barcode"?: ((string) | (null));
            /**
             * Stable identifier of the bundle. anyOf[1] (Value): string. Stable identifier of the
             * bundle. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". anyOf[2] (Value): null.
             */
            "bundle_id"?: ((string) | (null));
            /**
             * Always present. Empty collections are returned as []. anyOf[1] (Value): Array of
             * {@link CategoryReferencePreviousAttributes}. Always present. Empty collections are
             * returned as []. anyOf[1][] (Value): {@link CategoryReferencePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "categories"?: ((Array<CategoryReferencePreviousAttributes>) | (null));
            /**
             * Number of components in the bundle. anyOf[1] (Value): integer. Number of components
             * in the bundle. Format: int32. anyOf[2] (Value): null.
             */
            "component_count"?: ((number) | (null));
            /**
             * The bundle's components in position order, on every bundle response including list
             * rows. [] only when the bundle has no components. anyOf[1] (Value): Array of {@link
             * BundleComponentPreviousAttributes}. The bundle's components in position order, on
             * every bundle response including list rows. [] only when the bundle has no
             * components. anyOf[1][] (Value): {@link BundleComponentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "components"?: ((Array<BundleComponentPreviousAttributes>) | (null));
            /**
             * When this resource was created, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Delivery readiness aggregated across the bundle's components. A bundle with no
             * components reports `not_applicable`. Value enum: "configured", "action_required",
             * "not_applicable". anyOf[1] (Value): string. Delivery readiness aggregated across the
             * bundle's components. A bundle with no components reports `not_applicable`. Value
             * enum: "configured", "action_required", "not_applicable". anyOf[2] (Value): null.
             */
            "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
            /**
             * Description of the bundle shown to buyers. anyOf[1] (Value): string. Description of
             * the bundle shown to buyers. anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Images attached to this resource, in display order. The first image is primary.
             * anyOf[1] (Value): Array of {@link ImageAttachmentPreviousAttributes}. Images
             * attached to this resource, in display order. The first image is primary. anyOf[1][]
             * (Value): {@link ImageAttachmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
            /**
             * Whether the bundle can be sold now: it is `active`, has at least one component,
             * every component's variant and product are `active`, and
             * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
             * anyOf[1] (Value): boolean. Whether the bundle can be sold now: it is `active`, has
             * at least one component, every component's variant and product are `active`, and
             * `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
             * anyOf[2] (Value): null.
             */
            "is_available_for_sale"?: ((boolean) | (null));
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
             * ID of the modifier set attached to the bundle. `null` when no modifier set is
             * attached. anyOf[1] (Value): string. ID of the modifier set attached to the bundle.
             * `null` when no modifier set is attached. Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR".
             * anyOf[2] (Value): null.
             */
            "modifier_set_id"?: ((string) | (null));
            /**
             * Bundle name shown to buyers. anyOf[1] (Value): string. Bundle name shown to buyers.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Stock keeping unit assigned to this sellable item. anyOf[1] (Value): string. Stock
             * keeping unit assigned to this sellable item. anyOf[2] (Value): null.
             */
            "sku"?: ((string) | (null));
            /**
             * Bundle lifecycle status. Archived bundles remain readable and cannot be edited.
             * Value enum: "active", "inactive", "archived". anyOf[1] (Value): string. Bundle
             * lifecycle status. Archived bundles remain readable and cannot be edited. Value enum:
             * "active", "inactive", "archived". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * Price charged for one unit, in the currency's smallest unit. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When this resource last changed, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When this resource last changed, as an RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current resource version. Send it as expected_version to reject a write if the
             * resource has changed. anyOf[1] (Value): integer. Current resource version. Send it
             * as expected_version to reject a write if the resource has changed. Format: uint64.
             * minimum: 0. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "bundle.updated". */
    "event_type"?: "bundle.updated";
});
export type BundlesCreateParams = (InputValue<CreateBundleRequestInput>)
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
export type BundlesDeleteParams = {
    /**
     * Optional bundle version last read by the caller. Format: uint64. minimum: 1. maximum:
     * 9007199254740991.
     */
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
export type BundlesGetParams = {
    /**
     * Include related objects in the response. Supported expansions: modifier_set. Expand the
     * attached modifier set. Limits: at most 10 unique expand paths per request. [] enum:
     * "modifier_set". Value enum: "modifier_set". anyOf[1] (Value): Array of string. [] enum:
     * "modifier_set". anyOf[1][] (Value): string. Value enum: "modifier_set". anyOf[2] (Value):
     * string. Value enum: "modifier_set".
     */
    "expand"?: InputValue<("modifier_set") | readonly ("modifier_set")[]>;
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
export type BundlesListComponentsParams = {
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
     * Filter by assigned delivery profile ID. pattern: ^dprof_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "dprof_01KEZF7C0020J13FQYNY9854R0".
     */
    "delivery_profile_id"?: InputValue<string>;
    /**
     * Filter by delivery readiness. Values are trimmed and deduplicated in first-seen order; empty
     * or unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "configured", "action_required", "not_applicable". Value enum: "configured",
     * "action_required", "not_applicable". anyOf[1] (Value): Array of string. minItems: 1. []
     * enum: "configured", "action_required", "not_applicable". anyOf[1][] (Value): string. Value
     * enum: "configured", "action_required", "not_applicable". anyOf[2] (Value): string. Value
     * enum: "configured", "action_required", "not_applicable".
     */
    "delivery_configuration_status"?: InputValue<("configured" | "action_required" | "not_applicable")
        | readonly ("configured" | "action_required" | "not_applicable")[]>;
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
export type BundlesListParams = {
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
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /** Filter by whole SKU, ignoring surrounding whitespace, case, and accents. maxLength: 100. */
    "sku"?: InputValue<string>;
    /**
     * Search across bundle ID, external reference ID, name, description, SKU, and barcode. Text
     * fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards.
     * IDs match from the start and need the type prefix, such as bun_01.
     */
    "query"?: InputValue<string>;
    /** Filter by category handle. maxLength: 100. pattern: ^[a-z0-9]+(-[a-z0-9]+)*$. */
    "category_handle"?: InputValue<string>;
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
     * Field to sort by. Defaults to created_at; ties are broken by bundle_id. Default:
     * "created_at". Value enum: "created_at", "updated_at", "name".
     */
    "sort_by"?: InputValue<"created_at" | "updated_at" | "name">;
    /** Sort direction. Defaults to desc. Default: "desc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
    /**
     * Filter bundles with at least one component assigned to this delivery profile. pattern:
     * ^dprof_[0-9A-HJKMNP-TV-Z]{26}$. Example: "dprof_01KEZF7C0020J13FQYNY9854R0".
     */
    "delivery_profile_id"?: InputValue<string>;
    /**
     * Filter by aggregated delivery readiness across bundle components. Values are trimmed and
     * deduplicated in first-seen order; empty or unknown entries are rejected. Values within this
     * filter are ORed; separate filters are ANDed. [] enum: "configured", "action_required",
     * "not_applicable". Value enum: "configured", "action_required", "not_applicable". anyOf[1]
     * (Value): Array of string. minItems: 1. [] enum: "configured", "action_required",
     * "not_applicable". anyOf[1][] (Value): string. Value enum: "configured", "action_required",
     * "not_applicable". anyOf[2] (Value): string. Value enum: "configured", "action_required",
     * "not_applicable".
     */
    "delivery_configuration_status"?: InputValue<("configured" | "action_required" | "not_applicable")
        | readonly ("configured" | "action_required" | "not_applicable")[]>;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_before"?: InputValue<string | globalThis.Date>;
    /**
     * Include related objects in the response. Supported expansions: modifier_set. Include the
     * requested related resources using scoped batch reads for this page. Each relationship
     * requires its existing target read scopes. Expansion changes the representation without
     * changing pagination tokens. Limits: at most 10 unique expand paths per request. [] enum:
     * "modifier_set". Value enum: "modifier_set". anyOf[1] (Value): Array of string. [] enum:
     * "modifier_set". anyOf[1][] (Value): string. Value enum: "modifier_set". anyOf[2] (Value):
     * string. Value enum: "modifier_set".
     */
    "expand"?: InputValue<("modifier_set") | readonly ("modifier_set")[]>;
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
export type BundlesUpdateParams = (InputValue<UpdateBundleRequestInput>)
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
 * One thing a buyer can do with an order, subscription, invoice or return they read through
 * /v1/me. Show the actions with is_required as what needs the buyer's attention, and the first
 * available action as the primary action on the resource's page in your account.
 */
export type BuyerAction = {
    /**
     * Present only on an available cancel action. The cancellation choices this subscription
     * accepts from its buyer.
     */
    "cancel"?: BuyerCancelActionOptions;
    /**
     * When the buyer needs to act by. Omitted when the action has no deadline, or when the
     * resource's state or the store's policy doesn't allow it. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "due_at"?: string;
    /** Whether this session can take the action now. */
    "is_available": boolean;
    /**
     * Whether the store needs the buyer to take the action, such as paying a due invoice. It stays
     * true when the only thing in the way is signing in.
     */
    "is_required": boolean;
    /**
     * What the action is. Each resource lists its own kinds in a fixed order. New kinds may be
     * added. Ignore kinds you don't recognize. Value enum: "start_return", "resend_receipt",
     * "cancel", "pause", "resume", "reactivate", "update_payment_method", "pay", "withdraw",
     * "ship_items", "pay_balance", "retry_payment", "update_delivery", "skip",
     * "update_billing_interval", "update_quantity", "swap_items", "renew", "change_plan",
     * "cancel_plan_change", "resend", "release".
     */
    "kind": "start_return"
        | "resend_receipt"
        | "cancel"
        | "pause"
        | "resume"
        | "reactivate"
        | "update_payment_method"
        | "pay"
        | "withdraw"
        | "ship_items"
        | "pay_balance"
        | "retry_payment"
        | "update_delivery"
        | "skip"
        | "update_billing_interval"
        | "update_quantity"
        | "swap_items"
        | "renew"
        | "change_plan"
        | "cancel_plan_change"
        | "resend"
        | "release"
        | (string & {});
    /**
     * Present only on an available pause action. The pause lengths this subscription accepts from
     * its buyer.
     */
    "pause"?: BuyerPauseActionOptions;
    /**
     * Present only on an available pay_balance action. The return resolutions the buyer can pay
     * now.
     */
    "pay_balance"?: BuyerPayBalanceActionOptions;
    /**
     * How many payment retries the buyer has left this billing period, and the retry that is
     * running. Present while the subscription is past due, including when the action is
     * unavailable. How many payment retries the buyer has left this billing period, and the retry
     * that is running.
     */
    "retry_payment"?: BuyerRetryPaymentActionOptions;
    /**
     * Why the action can't be taken now. Present exactly when is_available is false. New reasons
     * may be added; show a general message for a reason you don't recognize. Value enum:
     * "sign_in_required", "store_policy", "not_in_state", "window_closed", "nothing_to_return",
     * "collection_unavailable", "limit_reached", "delivery_hold", "in_progress".
     */
    "unavailable_reason"?: "sign_in_required"
        | "store_policy"
        | "not_in_state"
        | "window_closed"
        | "nothing_to_return"
        | "collection_unavailable"
        | "limit_reached"
        | "delivery_hold"
        | "in_progress"
        | (string & {});
};
/** The cancellation choices this subscription accepts from its buyer. */
export type BuyerCancelActionOptions = {
    /**
     * Reasons to offer, in the store's order. Empty means do not ask. Sending a reason is always
     * optional. [] enum: "too_expensive", "missing_features", "switched_service", "unused",
     * "customer_service", "too_complex", "low_quality", "other". [] (Value): string. Value enum:
     * "too_expensive", "missing_features", "switched_service", "unused", "customer_service",
     * "too_complex", "low_quality", "other".
     */
    "cancellation_reasons": Array<"too_expensive"
        | "missing_features"
        | "switched_service"
        | "unused"
        | "customer_service"
        | "too_complex"
        | "low_quality"
        | "other"
        | (string & {})>;
    /**
     * An available pause the buyer may accept instead of canceling, using POST
     * /v1/me/subscriptions/{subscription_id}/pause. The buyer may always decline and cancel. An
     * optional alternative to cancellation that this subscription can accept.
     */
    "retention_offer"?: BuyerCancelRetentionOffer;
    /**
     * The cancellation timing accepted by this subscription. New values may be added. Value enum:
     * "end_of_period", "immediately", "buyer_chooses".
     */
    "timing": "end_of_period" | "immediately" | "buyer_chooses" | (string & {});
};
/** An optional alternative to cancellation that this subscription can accept. */
export type BuyerCancelRetentionOffer = {
    /** The alternative offered. Ignore kinds you do not recognize. Value enum: "pause_instead". */
    "kind": "pause_instead" | (string & {});
    /**
     * Send this pause_duration_cycles to accept the offer. Format: int32. minimum: 1. maximum: 12.
     */
    "pause_duration_cycles": number;
};
/**
 * Withdraw a requested Return belonging to the current buyer. An omitted reason defaults to
 * buyer_request.
 */
export type BuyerCancelReturnRequest = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * The buyer withdrew the Return request. Defaults to buyer_request when omitted. Default:
     * "buyer_request". Value enum: "buyer_request".
     */
    "reason"?: "buyer_request" | (string & {});
    /** Optional detail about why the buyer withdrew the Return. minLength: 1. */
    "reason_message"?: string;
};
/**
 * Withdraw a requested Return belonging to the current buyer. An omitted reason defaults to
 * buyer_request.
 */
export type BuyerCancelReturnRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * The buyer withdrew the Return request. Defaults to buyer_request when omitted. Default:
     * "buyer_request". Value enum: "buyer_request".
     */
    "reason"?: "buyer_request";
    /** Optional detail about why the buyer withdrew the Return. minLength: 1. */
    "reason_message"?: string;
};
/** What a store lets buyers do to their own subscriptions. minProperties: 1. */
export type BuyerCapabilities = {
    /**
     * Whether buyers may change the shipping address and delivery method of their physical
     * subscriptions. Default: true.
     */
    "can_update_delivery"?: boolean;
    /**
     * Reasons a buyer is asked to choose from when canceling, in the order shown. Empty: the buyer
     * is not asked. When the list is not empty, a buyer's cancellation_reason_code must be one of
     * them. maxItems: 8. uniqueItems: true. Default: []. [] enum: "too_expensive",
     * "missing_features", "switched_service", "unused", "customer_service", "too_complex",
     * "low_quality", "other". [] (Value): string. Value enum: "too_expensive", "missing_features",
     * "switched_service", "unused", "customer_service", "too_complex", "low_quality", "other".
     */
    "cancellation_reasons"?: Array<"too_expensive"
        | "missing_features"
        | "switched_service"
        | "unused"
        | "customer_service"
        | "too_complex"
        | "low_quality"
        | "other"
        | (string & {})>;
    /**
     * When a subscription a buyer cancels ends. end_of_period: at trial_end_at while trialing,
     * current_period_end_at while active, or next_retry_at while past_due. buyer_chooses: the
     * buyer picks the scheduled time or right away. When no scheduled cancellation time is
     * available, including scheduled, incomplete, paused, and past_due without next_retry_at, the
     * buyer may send cancel_immediately: true under either policy. Default: "end_of_period". Value
     * enum: "end_of_period", "buyer_chooses".
     */
    "cancellation_timing"?: "end_of_period" | "buyer_chooses" | (string & {});
    /**
     * Replaced as a whole: send every field you want to keep. Whether buyers may pause, and for
     * how long. Omit it to let buyers pause with no limit. Whether buyers may pause their own
     * subscriptions. Send at least one field. minProperties: 1.
     */
    "pause"?: BuyerPauseCapability;
    /**
     * Replaced as a whole: send every field you want to keep. The offer a buyer sees before
     * canceling. The buyer can always decline it and cancel. Omit it for no offer. The offer a
     * buyer sees before canceling. Send at least one field. minProperties: 1.
     */
    "retention_offer"?: BuyerRetentionOffer;
    /**
     * Replaced as a whole: send every field you want to keep. Whether buyers may skip renewals.
     * Omit it to allow skipping with no consecutive limit. Whether buyers may skip renewals. Send
     * at least one field. minProperties: 1.
     */
    "skip"?: BuyerSkipCapability;
};
/** What a store lets buyers do to their own subscriptions. minProperties: 1. */
export type BuyerCapabilitiesRequestInput = {
    /**
     * Whether buyers may change the shipping address and delivery method of their physical
     * subscriptions. Default: true.
     */
    "can_update_delivery"?: boolean;
    /**
     * Reasons a buyer is asked to choose from when canceling, in the order shown. Empty: the buyer
     * is not asked. When the list is not empty, a buyer's cancellation_reason_code must be one of
     * them. maxItems: 8. uniqueItems: true. Default: []. [] enum: "too_expensive",
     * "missing_features", "switched_service", "unused", "customer_service", "too_complex",
     * "low_quality", "other". [] (Value): string. Value enum: "too_expensive", "missing_features",
     * "switched_service", "unused", "customer_service", "too_complex", "low_quality", "other".
     */
    "cancellation_reasons"?: Array<"too_expensive"
        | "missing_features"
        | "switched_service"
        | "unused"
        | "customer_service"
        | "too_complex"
        | "low_quality"
        | "other">;
    /**
     * When a subscription a buyer cancels ends. end_of_period: at trial_end_at while trialing,
     * current_period_end_at while active, or next_retry_at while past_due. buyer_chooses: the
     * buyer picks the scheduled time or right away. When no scheduled cancellation time is
     * available, including scheduled, incomplete, paused, and past_due without next_retry_at, the
     * buyer may send cancel_immediately: true under either policy. Default: "end_of_period". Value
     * enum: "end_of_period", "buyer_chooses".
     */
    "cancellation_timing"?: "end_of_period" | "buyer_chooses";
    /**
     * Replaced as a whole: send every field you want to keep. Whether buyers may pause, and for
     * how long. Omit it to let buyers pause with no limit. Whether buyers may pause their own
     * subscriptions. Send at least one field. minProperties: 1.
     */
    "pause"?: BuyerPauseCapabilityInput;
    /**
     * Replaced as a whole: send every field you want to keep. The offer a buyer sees before
     * canceling. The buyer can always decline it and cancel. Omit it for no offer. The offer a
     * buyer sees before canceling. Send at least one field. minProperties: 1.
     */
    "retention_offer"?: BuyerRetentionOfferRequestInput;
    /**
     * Replaced as a whole: send every field you want to keep. Whether buyers may skip renewals.
     * Omit it to allow skipping with no consecutive limit. Whether buyers may skip renewals. Send
     * at least one field. minProperties: 1.
     */
    "skip"?: BuyerSkipCapabilityInput;
};
/**
 * A checkout problem shown to the buyer, including whether it blocks completion and how to resolve
 * it.
 */
export type BuyerCheckoutProblemResource = {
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
     * Guidance for recovering from a payment error: whether and how to retry (`retry`), and
     * optional next steps.
     */
    "remediation"?: BuyerErrorRemediation;
    /** How serious the problem is. Value enum: "error". */
    "severity": "error" | (string & {});
};
