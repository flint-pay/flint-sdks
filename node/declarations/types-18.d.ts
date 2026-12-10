import type { Address, AddressPreviousAttributes } from './types-0.js';
import type {
    ExpandedPaymentMethodSummary,
    ErrorResourceReference,
    ErrorResourceReferencePreviousAttributes,
    ExpandedPaymentMethodSummaryPreviousAttributes
} from './types-28.js';
import type { MarketingConsent, MarketingConsentPreviousAttributes } from './types-45.js';
import type { MerchantWebhookEnvelope, MetadataMap, MoneyValue, MoneyValuePreviousAttributes } from './types-48.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { ReturnActor, ResponseMeta } from './types-68.js';
import type { TaxIdentity, TaxIdentityPreviousAttributes } from './types-80.js';
import type { InputValue } from '../runtime.js';
import type { CreateCustomerDeletionRequestInput, CreateCustomerRequest, CreateCustomerRequestInput } from './types-9.js';
import type { ResolveCustomerDeletionRequestInput } from './types-67.js';
import type { ImportEntryRejection, ImportEntryRejectionInput } from './types-33.js';
import type { Customer } from './types-17.js';
import type { CreateCustomerSessionRequestInput } from './types-10.js';
import type { RefreshCustomerSessionRequestInput } from './types-65.js';
export type CustomerDeletedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "billing_address": ((Address) | (null));
            "created_at": string;
            "customer_id": string;
            "customer_since_at"?: string | null;
            "default_invoice_payment_term_id"?: string;
            "default_payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
            "default_payment_method_id": string | null;
            "email": string | null;
            "external_reference_id": string | null;
            "internal_note": string | null;
            "is_merchant_verified"?: boolean;
            "marketing_consent"?: MarketingConsent;
            "merchant_id": string;
            "metadata"?: MetadataMap;
            "name": string | null;
            "on_account"?: CustomerOnAccount;
            "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
            "phone": string | null;
            "price_list_id": string | null;
            "purchases"?: CustomerPurchases;
            "receivables"?: CustomerReceivables;
            "segment": string | null;
            "shipping_address": ((Address) | (null));
            "status": "active" | "deletion_processing" | "deleted" | (string & {});
            "tax_exempt"?: boolean;
            "tax_identity": ((TaxIdentity) | (null));
            "test_clock_id"?: string;
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "customer.deleted";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "billing_address": ((Address) | (null));
            "created_at": string;
            "customer_id": string;
            "customer_since_at"?: string | null;
            "default_invoice_payment_term_id"?: string;
            "default_payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
            "default_payment_method_id": string | null;
            "email": string | null;
            "external_reference_id": string | null;
            "internal_note": string | null;
            "is_merchant_verified"?: boolean;
            "marketing_consent"?: MarketingConsent;
            "merchant_id": string;
            "metadata"?: MetadataMap;
            "name": string | null;
            "on_account"?: CustomerOnAccount;
            "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
            "phone": string | null;
            "price_list_id": string | null;
            "purchases"?: CustomerPurchases;
            "receivables"?: CustomerReceivables;
            "segment": string | null;
            "shipping_address": ((Address) | (null));
            "status": "active" | "deletion_processing" | "deleted" | (string & {});
            "tax_exempt"?: boolean;
            "tax_identity": ((TaxIdentity) | (null));
            "test_clock_id"?: string;
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "customer.deleted";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "customer.deleted";
});
/**
 * The `customer.deleted` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type CustomerDeletedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.billing_address (Required): {@link Address} or null. The
     * customer's default billing address: a copy of the address of the saved address marked
     * is_default_billing. Read-only; change it through /v1/customers/{customer_id}/addresses.
     * Flint taxes orders with no other tax location at this address. `null` when no saved address
     * is the billing default. object.billing_address.anyOf[1] (Value): {@link Address}. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     * object.billing_address.anyOf[2] (Value): null. object.created_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id
     * (Required): string. Unique identifier for this customer, prefixed `cus_`. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.customer_since_at (Optional): string or null. When
     * this person became your customer. Null when unset. Available on merchant responses. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.default_invoice_payment_term_id
     * (Optional): string. ID of the invoice payment term that applies to this customer's invoices
     * created with `payment_due.type` set to `customer_default`. Absent when none is set. Example:
     * "ipt_01KEZF7C0064N1V301BBMQ37R4". object.default_payment_method (Optional): {@link
     * ExpandedPaymentMethodSummary} or null. Present only when `expand` includes
     * `default_payment_method`; `null` when expanded and there is no related payment method.
     * object.default_payment_method.anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A
     * payment method's summary fields, including type, status, and card details, returned when the
     * payment method is expanded. object.default_payment_method.anyOf[2] (Value): null.
     * object.default_payment_method_id (Required): string or null. ID of the customer's default
     * off-session payment method. Existing subscriptions keep their own payment_method_id when the
     * default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * object.email (Required): string or null. Customer email. `null` when the customer has none.
     * Unique among the environment's customers. object.external_reference_id (Required): string or
     * null. Caller-owned identifier for this customer in an external system. `null` when none is
     * set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
     * "warehouse-1842". object.internal_note (Required): string or null. Internal note about this
     * customer. `null` when none is set. Not returned to customer sessions.
     * object.is_merchant_verified (Optional): boolean. Flag you set on the customer, for example
     * after checking ID in store. Promotion and delivery rules can match it. Flint does not set
     * it; it is unrelated to customer verifications, which prove a buyer controls an email
     * address. object.marketing_consent (Optional): {@link MarketingConsent}. Current consent to
     * receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal
     * retains the grant evidence. The buyer's recorded consent to receive marketing email at a
     * specific address. object.merchant_id (Required): string. ID of the merchant this resource
     * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.metadata (Optional): {@link
     * MetadataMap}. Stored caller-owned key-value data. See `MetadataInput` for key, value, and
     * size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are
     * reserved for Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string or null. Customer name. `null` when none is set. object.on_account
     * (Optional): {@link CustomerOnAccount}. The customer’s approval and credit limit for orders
     * placed on account. The customer's on-account approval and credit limit. object.origin
     * (Optional): string. `flint` for a customer created in Flint, or `imported` for a customer
     * imported from your payment provider account. Value enum: "flint", "provider_dashboard",
     * "imported". object.phone (Required): string or null. Customer phone number. `null` when none
     * is set. object.price_list_id (Required): string or null. ID of the customer's direct
     * wholesale price list. `null` when none is set. An inactive list can be assigned but does not
     * apply. Not returned to customer sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "prl_01KEZF7C00EH39P59GN3XMGS2Q". object.purchases (Optional): {@link CustomerPurchases}.
     * Paid order counts, most recent purchase, and settlement totals computed when read. Present
     * when expand includes purchases. A customer’s paid order activity and settlement totals,
     * computed when read. object.receivables (Optional): {@link CustomerReceivables}. What this
     * customer owes you on invoices: the outstanding and overdue amounts, one balance per
     * currency. Present only when `expand` includes `receivables`. A customer's receivable
     * balances by currency and when they were observed. object.segment (Required): string or null.
     * Free-form label you assign, such as wholesale, so promotion and delivery rules can match
     * groups of customers. It is not an ID; Flint does not check it against any resource. `null`
     * when none is set. Not returned to customer sessions. object.shipping_address (Required):
     * {@link Address} or null. The customer's default shipping address: a copy of the address of
     * the saved address marked is_default_shipping. Read-only; change it through
     * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved address is
     * the shipping default. object.shipping_address.anyOf[1] (Value): {@link Address}. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     * object.shipping_address.anyOf[2] (Value): null. object.status (Required): string. Where the
     * customer is in the deletion lifecycle. Value enum: "active", "deletion_processing",
     * "deleted". object.tax_exempt (Optional): boolean. Whether Flint treats this customer as
     * exempt from tax on their orders, so it skips tax calculation for them. Not returned to
     * customer sessions. object.tax_identity (Required): {@link TaxIdentity} or null. Legal name,
     * registered address and tax IDs printed on this customer's invoices and credit notes. `null`
     * when none is set. Always `null` for customer sessions. object.tax_identity.anyOf[1] (Value):
     * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit
     * notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU,
     * GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do
     * not change tax treatment. Tax IDs are an owned collection in display order; replacing the
     * array requires the parent's expected_version. Existing entries retain their document_tax_id;
     * omit an entry to remove it, or omit its ID to add one. object.tax_identity.anyOf[2] (Value):
     * null. object.test_clock_id (Optional): string. ID of the test clock the customer was created
     * on. The customer and its subscriptions read the clock's `frozen_at` as the current time.
     * Present only for customers created on a test clock. Not returned to customer sessions.
     * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current version of this resource's owned state. Send it as `expected_version` when
     * changing the resource to reject a stale write. Format: uint64. minimum: 1.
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
         * billing_address (Required): {@link Address} or null. The customer's default billing
         * address: a copy of the address of the saved address marked is_default_billing.
         * Read-only; change it through /v1/customers/{customer_id}/addresses. Flint taxes orders
         * with no other tax location at this address. `null` when no saved address is the billing
         * default. billing_address.anyOf[1] (Value): {@link Address}. A postal address. Every
         * address has country. Addresses Flint checked as complete (customer and saved addresses,
         * merchant, location, invoice, order delivery destination, tax identity, fulfillment
         * recipient and pickup addresses) always have line1 and city, and US ones always have
         * state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
         * locations hold only what was provided, such as postal_code and country.
         * billing_address.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer_id (Required):
         * string. Unique identifier for this customer, prefixed `cus_`. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_since_at (Optional): string or null. When
         * this person became your customer. Null when unset. Available on merchant responses.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". default_invoice_payment_term_id
         * (Optional): string. ID of the invoice payment term that applies to this customer's
         * invoices created with `payment_due.type` set to `customer_default`. Absent when none is
         * set. Example: "ipt_01KEZF7C0064N1V301BBMQ37R4". default_payment_method (Optional):
         * {@link ExpandedPaymentMethodSummary} or null. Present only when `expand` includes
         * `default_payment_method`; `null` when expanded and there is no related payment method.
         * default_payment_method.anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A payment
         * method's summary fields, including type, status, and card details, returned when the
         * payment method is expanded. default_payment_method.anyOf[2] (Value): null.
         * default_payment_method_id (Required): string or null. ID of the customer's default
         * off-session payment method. Existing subscriptions keep their own payment_method_id when
         * the default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * email (Required): string or null. Customer email. `null` when the customer has none.
         * Unique among the environment's customers. external_reference_id (Required): string or
         * null. Caller-owned identifier for this customer in an external system. `null` when none
         * is set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
         * "warehouse-1842". internal_note (Required): string or null. Internal note about this
         * customer. `null` when none is set. Not returned to customer sessions.
         * is_merchant_verified (Optional): boolean. Flag you set on the customer, for example
         * after checking ID in store. Promotion and delivery rules can match it. Flint does not
         * set it; it is unrelated to customer verifications, which prove a buyer controls an email
         * address. marketing_consent (Optional): {@link MarketingConsent}. Current consent to
         * receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal
         * retains the grant evidence. The buyer's recorded consent to receive marketing email at a
         * specific address. merchant_id (Required): string. ID of the merchant this resource
         * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". metadata (Optional): {@link
         * MetadataMap}. Stored caller-owned key-value data. See `MetadataInput` for key, value,
         * and size rules. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string or null. Customer name. `null` when none is set.
         * on_account (Optional): {@link CustomerOnAccount}. The customer’s approval and credit
         * limit for orders placed on account. The customer's on-account approval and credit limit.
         * origin (Optional): string. `flint` for a customer created in Flint, or `imported` for a
         * customer imported from your payment provider account. Value enum: "flint",
         * "provider_dashboard", "imported". phone (Required): string or null. Customer phone
         * number. `null` when none is set. price_list_id (Required): string or null. ID of the
         * customer's direct wholesale price list. `null` when none is set. An inactive list can be
         * assigned but does not apply. Not returned to customer sessions. pattern:
         * ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q". purchases
         * (Optional): {@link CustomerPurchases}. Paid order counts, most recent purchase, and
         * settlement totals computed when read. Present when expand includes purchases. A
         * customer’s paid order activity and settlement totals, computed when read. receivables
         * (Optional): {@link CustomerReceivables}. What this customer owes you on invoices: the
         * outstanding and overdue amounts, one balance per currency. Present only when `expand`
         * includes `receivables`. A customer's receivable balances by currency and when they were
         * observed. segment (Required): string or null. Free-form label you assign, such as
         * wholesale, so promotion and delivery rules can match groups of customers. It is not an
         * ID; Flint does not check it against any resource. `null` when none is set. Not returned
         * to customer sessions. shipping_address (Required): {@link Address} or null. The
         * customer's default shipping address: a copy of the address of the saved address marked
         * is_default_shipping. Read-only; change it through /v1/customers/{customer_id}/addresses.
         * Checkout prefills it. `null` when no saved address is the shipping default.
         * shipping_address.anyOf[1] (Value): {@link Address}. A postal address. Every address has
         * country. Addresses Flint checked as complete (customer and saved addresses, merchant,
         * location, invoice, order delivery destination, tax identity, fulfillment recipient and
         * pickup addresses) always have line1 and city, and US ones always have state and
         * postal_code. Delivery quote destinations, buyer locations and postal-code tax locations
         * hold only what was provided, such as postal_code and country. shipping_address.anyOf[2]
         * (Value): null. status (Required): string. Where the customer is in the deletion
         * lifecycle. Value enum: "active", "deletion_processing", "deleted". tax_exempt
         * (Optional): boolean. Whether Flint treats this customer as exempt from tax on their
         * orders, so it skips tax calculation for them. Not returned to customer sessions.
         * tax_identity (Required): {@link TaxIdentity} or null. Legal name, registered address and
         * tax IDs printed on this customer's invoices and credit notes. `null` when none is set.
         * Always `null` for customer sessions. tax_identity.anyOf[1] (Value): {@link TaxIdentity}.
         * Merchant-provided legal identity displayed on invoices and credit notes. Flint does not
         * verify IDs. On a customer, automatic tax sends the tax ID for an EU, GB, AU or NZ
         * destination to its tax provider, which can apply a reverse charge; other IDs do not
         * change tax treatment. Tax IDs are an owned collection in display order; replacing the
         * array requires the parent's expected_version. Existing entries retain their
         * document_tax_id; omit an entry to remove it, or omit its ID to add one.
         * tax_identity.anyOf[2] (Value): null. test_clock_id (Optional): string. ID of the test
         * clock the customer was created on. The customer and its subscriptions read the clock's
         * `frozen_at` as the current time. Present only for customers created on a test clock. Not
         * returned to customer sessions. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * The customer's default billing address: a copy of the address of the saved address
             * marked is_default_billing. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location
             * at this address. `null` when no saved address is the billing default. anyOf[1]
             * (Value): {@link Address}. A postal address. Every address has country. Addresses
             * Flint checked as complete (customer and saved addresses, merchant, location,
             * invoice, order delivery destination, tax identity, fulfillment recipient and pickup
             * addresses) always have line1 and city, and US ones always have state and
             * postal_code. Delivery quote destinations, buyer locations and postal-code tax
             * locations hold only what was provided, such as postal_code and country. anyOf[2]
             * (Value): null.
             */
            "billing_address": ((Address) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Unique identifier for this customer, prefixed `cus_`. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * When this person became your customer. Null when unset. Available on merchant
             * responses. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "customer_since_at"?: string | null;
            /**
             * ID of the invoice payment term that applies to this customer's invoices created with
             * `payment_due.type` set to `customer_default`. Absent when none is set. Example:
             * "ipt_01KEZF7C0064N1V301BBMQ37R4".
             */
            "default_invoice_payment_term_id"?: string;
            /**
             * Present only when `expand` includes `default_payment_method`; `null` when expanded
             * and there is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummary}. A payment method's summary fields, including type,
             * status, and card details, returned when the payment method is expanded. anyOf[2]
             * (Value): null.
             */
            "default_payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
            /**
             * ID of the customer's default off-session payment method. Existing subscriptions keep
             * their own payment_method_id when the default changes. `null` when none is set.
             * Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "default_payment_method_id": string | null;
            /**
             * Customer email. `null` when the customer has none. Unique among the environment's
             * customers.
             */
            "email": string | null;
            /**
             * Caller-owned identifier for this customer in an external system. `null` when none is
             * set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
             * "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Internal note about this customer. `null` when none is set. Not returned to customer
             * sessions.
             */
            "internal_note": string | null;
            /**
             * Flag you set on the customer, for example after checking ID in store. Promotion and
             * delivery rules can match it. Flint does not set it; it is unrelated to customer
             * verifications, which prove a buyer controls an email address.
             */
            "is_merchant_verified"?: boolean;
            /**
             * Current consent to receive the merchant’s marketing email. Absent until a grant is
             * recorded. A withdrawal retains the grant evidence. The buyer's recorded consent to
             * receive marketing email at a specific address.
             */
            "marketing_consent"?: MarketingConsent;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Customer name. `null` when none is set. */
            "name": string | null;
            /**
             * The customer’s approval and credit limit for orders placed on account. The
             * customer's on-account approval and credit limit.
             */
            "on_account"?: CustomerOnAccount;
            /**
             * `flint` for a customer created in Flint, or `imported` for a customer imported from
             * your payment provider account. Value enum: "flint", "provider_dashboard",
             * "imported".
             */
            "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
            /** Customer phone number. `null` when none is set. */
            "phone": string | null;
            /**
             * ID of the customer's direct wholesale price list. `null` when none is set. An
             * inactive list can be assigned but does not apply. Not returned to customer sessions.
             * pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q".
             */
            "price_list_id": string | null;
            /**
             * Paid order counts, most recent purchase, and settlement totals computed when read.
             * Present when expand includes purchases. A customer’s paid order activity and
             * settlement totals, computed when read.
             */
            "purchases"?: CustomerPurchases;
            /**
             * What this customer owes you on invoices: the outstanding and overdue amounts, one
             * balance per currency. Present only when `expand` includes `receivables`. A
             * customer's receivable balances by currency and when they were observed.
             */
            "receivables"?: CustomerReceivables;
            /**
             * Free-form label you assign, such as wholesale, so promotion and delivery rules can
             * match groups of customers. It is not an ID; Flint does not check it against any
             * resource. `null` when none is set. Not returned to customer sessions.
             */
            "segment": string | null;
            /**
             * The customer's default shipping address: a copy of the address of the saved address
             * marked is_default_shipping. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved
             * address is the shipping default. anyOf[1] (Value): {@link Address}. A postal
             * address. Every address has country. Addresses Flint checked as complete (customer
             * and saved addresses, merchant, location, invoice, order delivery destination, tax
             * identity, fulfillment recipient and pickup addresses) always have line1 and city,
             * and US ones always have state and postal_code. Delivery quote destinations, buyer
             * locations and postal-code tax locations hold only what was provided, such as
             * postal_code and country. anyOf[2] (Value): null.
             */
            "shipping_address": ((Address) | (null));
            /**
             * Where the customer is in the deletion lifecycle. Value enum: "active",
             * "deletion_processing", "deleted".
             */
            "status": "active" | "deletion_processing" | "deleted" | (string & {});
            /**
             * Whether Flint treats this customer as exempt from tax on their orders, so it skips
             * tax calculation for them. Not returned to customer sessions.
             */
            "tax_exempt"?: boolean;
            /**
             * Legal name, registered address and tax IDs printed on this customer's invoices and
             * credit notes. `null` when none is set. Always `null` for customer sessions. anyOf[1]
             * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices
             * and credit notes. Flint does not verify IDs. On a customer, automatic tax sends the
             * tax ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "tax_identity": ((TaxIdentity) | (null));
            /**
             * ID of the test clock the customer was created on. The customer and its subscriptions
             * read the clock's `frozen_at` as the current time. Present only for customers created
             * on a test clock. Not returned to customer sessions. Example:
             * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
             */
            "test_clock_id"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: uint64. minimum: 1.
             */
            "version": number;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "customer.deleted". */
    "event_type"?: "customer.deleted";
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
 * The `customer.deleted` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type CustomerDeletedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.billing_address (Required): {@link Address} or null. The
     * customer's default billing address: a copy of the address of the saved address marked
     * is_default_billing. Read-only; change it through /v1/customers/{customer_id}/addresses.
     * Flint taxes orders with no other tax location at this address. `null` when no saved address
     * is the billing default. object.billing_address.anyOf[1] (Value): {@link Address}. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     * object.billing_address.anyOf[2] (Value): null. object.created_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id
     * (Required): string. Unique identifier for this customer, prefixed `cus_`. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.customer_since_at (Optional): string or null. When
     * this person became your customer. Null when unset. Available on merchant responses. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.default_invoice_payment_term_id
     * (Optional): string. ID of the invoice payment term that applies to this customer's invoices
     * created with `payment_due.type` set to `customer_default`. Absent when none is set. Example:
     * "ipt_01KEZF7C0064N1V301BBMQ37R4". object.default_payment_method (Optional): {@link
     * ExpandedPaymentMethodSummary} or null. Present only when `expand` includes
     * `default_payment_method`; `null` when expanded and there is no related payment method.
     * object.default_payment_method.anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A
     * payment method's summary fields, including type, status, and card details, returned when the
     * payment method is expanded. object.default_payment_method.anyOf[2] (Value): null.
     * object.default_payment_method_id (Required): string or null. ID of the customer's default
     * off-session payment method. Existing subscriptions keep their own payment_method_id when the
     * default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * object.email (Required): string or null. Customer email. `null` when the customer has none.
     * Unique among the environment's customers. object.external_reference_id (Required): string or
     * null. Caller-owned identifier for this customer in an external system. `null` when none is
     * set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
     * "warehouse-1842". object.internal_note (Required): string or null. Internal note about this
     * customer. `null` when none is set. Not returned to customer sessions.
     * object.is_merchant_verified (Optional): boolean. Flag you set on the customer, for example
     * after checking ID in store. Promotion and delivery rules can match it. Flint does not set
     * it; it is unrelated to customer verifications, which prove a buyer controls an email
     * address. object.marketing_consent (Optional): {@link MarketingConsent}. Current consent to
     * receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal
     * retains the grant evidence. The buyer's recorded consent to receive marketing email at a
     * specific address. object.merchant_id (Required): string. ID of the merchant this resource
     * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.metadata (Optional): {@link
     * MetadataMap}. Stored caller-owned key-value data. See `MetadataInput` for key, value, and
     * size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are
     * reserved for Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string or null. Customer name. `null` when none is set. object.on_account
     * (Optional): {@link CustomerOnAccount}. The customer’s approval and credit limit for orders
     * placed on account. The customer's on-account approval and credit limit. object.origin
     * (Optional): string. `flint` for a customer created in Flint, or `imported` for a customer
     * imported from your payment provider account. Value enum: "flint", "provider_dashboard",
     * "imported". object.phone (Required): string or null. Customer phone number. `null` when none
     * is set. object.price_list_id (Required): string or null. ID of the customer's direct
     * wholesale price list. `null` when none is set. An inactive list can be assigned but does not
     * apply. Not returned to customer sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "prl_01KEZF7C00EH39P59GN3XMGS2Q". object.purchases (Optional): {@link CustomerPurchases}.
     * Paid order counts, most recent purchase, and settlement totals computed when read. Present
     * when expand includes purchases. A customer’s paid order activity and settlement totals,
     * computed when read. object.receivables (Optional): {@link CustomerReceivables}. What this
     * customer owes you on invoices: the outstanding and overdue amounts, one balance per
     * currency. Present only when `expand` includes `receivables`. A customer's receivable
     * balances by currency and when they were observed. object.segment (Required): string or null.
     * Free-form label you assign, such as wholesale, so promotion and delivery rules can match
     * groups of customers. It is not an ID; Flint does not check it against any resource. `null`
     * when none is set. Not returned to customer sessions. object.shipping_address (Required):
     * {@link Address} or null. The customer's default shipping address: a copy of the address of
     * the saved address marked is_default_shipping. Read-only; change it through
     * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved address is
     * the shipping default. object.shipping_address.anyOf[1] (Value): {@link Address}. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     * object.shipping_address.anyOf[2] (Value): null. object.status (Required): string. Where the
     * customer is in the deletion lifecycle. Value enum: "active", "deletion_processing",
     * "deleted". object.tax_exempt (Optional): boolean. Whether Flint treats this customer as
     * exempt from tax on their orders, so it skips tax calculation for them. Not returned to
     * customer sessions. object.tax_identity (Required): {@link TaxIdentity} or null. Legal name,
     * registered address and tax IDs printed on this customer's invoices and credit notes. `null`
     * when none is set. Always `null` for customer sessions. object.tax_identity.anyOf[1] (Value):
     * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit
     * notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU,
     * GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do
     * not change tax treatment. Tax IDs are an owned collection in display order; replacing the
     * array requires the parent's expected_version. Existing entries retain their document_tax_id;
     * omit an entry to remove it, or omit its ID to add one. object.tax_identity.anyOf[2] (Value):
     * null. object.test_clock_id (Optional): string. ID of the test clock the customer was created
     * on. The customer and its subscriptions read the clock's `frozen_at` as the current time.
     * Present only for customers created on a test clock. Not returned to customer sessions.
     * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current version of this resource's owned state. Send it as `expected_version` when
     * changing the resource to reject a stale write. Format: uint64. minimum: 1.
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
         * billing_address (Required): {@link Address} or null. The customer's default billing
         * address: a copy of the address of the saved address marked is_default_billing.
         * Read-only; change it through /v1/customers/{customer_id}/addresses. Flint taxes orders
         * with no other tax location at this address. `null` when no saved address is the billing
         * default. billing_address.anyOf[1] (Value): {@link Address}. A postal address. Every
         * address has country. Addresses Flint checked as complete (customer and saved addresses,
         * merchant, location, invoice, order delivery destination, tax identity, fulfillment
         * recipient and pickup addresses) always have line1 and city, and US ones always have
         * state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
         * locations hold only what was provided, such as postal_code and country.
         * billing_address.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer_id (Required):
         * string. Unique identifier for this customer, prefixed `cus_`. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_since_at (Optional): string or null. When
         * this person became your customer. Null when unset. Available on merchant responses.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". default_invoice_payment_term_id
         * (Optional): string. ID of the invoice payment term that applies to this customer's
         * invoices created with `payment_due.type` set to `customer_default`. Absent when none is
         * set. Example: "ipt_01KEZF7C0064N1V301BBMQ37R4". default_payment_method (Optional):
         * {@link ExpandedPaymentMethodSummary} or null. Present only when `expand` includes
         * `default_payment_method`; `null` when expanded and there is no related payment method.
         * default_payment_method.anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A payment
         * method's summary fields, including type, status, and card details, returned when the
         * payment method is expanded. default_payment_method.anyOf[2] (Value): null.
         * default_payment_method_id (Required): string or null. ID of the customer's default
         * off-session payment method. Existing subscriptions keep their own payment_method_id when
         * the default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * email (Required): string or null. Customer email. `null` when the customer has none.
         * Unique among the environment's customers. external_reference_id (Required): string or
         * null. Caller-owned identifier for this customer in an external system. `null` when none
         * is set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
         * "warehouse-1842". internal_note (Required): string or null. Internal note about this
         * customer. `null` when none is set. Not returned to customer sessions.
         * is_merchant_verified (Optional): boolean. Flag you set on the customer, for example
         * after checking ID in store. Promotion and delivery rules can match it. Flint does not
         * set it; it is unrelated to customer verifications, which prove a buyer controls an email
         * address. marketing_consent (Optional): {@link MarketingConsent}. Current consent to
         * receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal
         * retains the grant evidence. The buyer's recorded consent to receive marketing email at a
         * specific address. merchant_id (Required): string. ID of the merchant this resource
         * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". metadata (Optional): {@link
         * MetadataMap}. Stored caller-owned key-value data. See `MetadataInput` for key, value,
         * and size rules. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string or null. Customer name. `null` when none is set.
         * on_account (Optional): {@link CustomerOnAccount}. The customer’s approval and credit
         * limit for orders placed on account. The customer's on-account approval and credit limit.
         * origin (Optional): string. `flint` for a customer created in Flint, or `imported` for a
         * customer imported from your payment provider account. Value enum: "flint",
         * "provider_dashboard", "imported". phone (Required): string or null. Customer phone
         * number. `null` when none is set. price_list_id (Required): string or null. ID of the
         * customer's direct wholesale price list. `null` when none is set. An inactive list can be
         * assigned but does not apply. Not returned to customer sessions. pattern:
         * ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q". purchases
         * (Optional): {@link CustomerPurchases}. Paid order counts, most recent purchase, and
         * settlement totals computed when read. Present when expand includes purchases. A
         * customer’s paid order activity and settlement totals, computed when read. receivables
         * (Optional): {@link CustomerReceivables}. What this customer owes you on invoices: the
         * outstanding and overdue amounts, one balance per currency. Present only when `expand`
         * includes `receivables`. A customer's receivable balances by currency and when they were
         * observed. segment (Required): string or null. Free-form label you assign, such as
         * wholesale, so promotion and delivery rules can match groups of customers. It is not an
         * ID; Flint does not check it against any resource. `null` when none is set. Not returned
         * to customer sessions. shipping_address (Required): {@link Address} or null. The
         * customer's default shipping address: a copy of the address of the saved address marked
         * is_default_shipping. Read-only; change it through /v1/customers/{customer_id}/addresses.
         * Checkout prefills it. `null` when no saved address is the shipping default.
         * shipping_address.anyOf[1] (Value): {@link Address}. A postal address. Every address has
         * country. Addresses Flint checked as complete (customer and saved addresses, merchant,
         * location, invoice, order delivery destination, tax identity, fulfillment recipient and
         * pickup addresses) always have line1 and city, and US ones always have state and
         * postal_code. Delivery quote destinations, buyer locations and postal-code tax locations
         * hold only what was provided, such as postal_code and country. shipping_address.anyOf[2]
         * (Value): null. status (Required): string. Where the customer is in the deletion
         * lifecycle. Value enum: "active", "deletion_processing", "deleted". tax_exempt
         * (Optional): boolean. Whether Flint treats this customer as exempt from tax on their
         * orders, so it skips tax calculation for them. Not returned to customer sessions.
         * tax_identity (Required): {@link TaxIdentity} or null. Legal name, registered address and
         * tax IDs printed on this customer's invoices and credit notes. `null` when none is set.
         * Always `null` for customer sessions. tax_identity.anyOf[1] (Value): {@link TaxIdentity}.
         * Merchant-provided legal identity displayed on invoices and credit notes. Flint does not
         * verify IDs. On a customer, automatic tax sends the tax ID for an EU, GB, AU or NZ
         * destination to its tax provider, which can apply a reverse charge; other IDs do not
         * change tax treatment. Tax IDs are an owned collection in display order; replacing the
         * array requires the parent's expected_version. Existing entries retain their
         * document_tax_id; omit an entry to remove it, or omit its ID to add one.
         * tax_identity.anyOf[2] (Value): null. test_clock_id (Optional): string. ID of the test
         * clock the customer was created on. The customer and its subscriptions read the clock's
         * `frozen_at` as the current time. Present only for customers created on a test clock. Not
         * returned to customer sessions. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * The customer's default billing address: a copy of the address of the saved address
             * marked is_default_billing. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location
             * at this address. `null` when no saved address is the billing default. anyOf[1]
             * (Value): {@link Address}. A postal address. Every address has country. Addresses
             * Flint checked as complete (customer and saved addresses, merchant, location,
             * invoice, order delivery destination, tax identity, fulfillment recipient and pickup
             * addresses) always have line1 and city, and US ones always have state and
             * postal_code. Delivery quote destinations, buyer locations and postal-code tax
             * locations hold only what was provided, such as postal_code and country. anyOf[2]
             * (Value): null.
             */
            "billing_address": ((Address) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Unique identifier for this customer, prefixed `cus_`. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * When this person became your customer. Null when unset. Available on merchant
             * responses. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "customer_since_at"?: string | null;
            /**
             * ID of the invoice payment term that applies to this customer's invoices created with
             * `payment_due.type` set to `customer_default`. Absent when none is set. Example:
             * "ipt_01KEZF7C0064N1V301BBMQ37R4".
             */
            "default_invoice_payment_term_id"?: string;
            /**
             * Present only when `expand` includes `default_payment_method`; `null` when expanded
             * and there is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummary}. A payment method's summary fields, including type,
             * status, and card details, returned when the payment method is expanded. anyOf[2]
             * (Value): null.
             */
            "default_payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
            /**
             * ID of the customer's default off-session payment method. Existing subscriptions keep
             * their own payment_method_id when the default changes. `null` when none is set.
             * Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "default_payment_method_id": string | null;
            /**
             * Customer email. `null` when the customer has none. Unique among the environment's
             * customers.
             */
            "email": string | null;
            /**
             * Caller-owned identifier for this customer in an external system. `null` when none is
             * set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
             * "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Internal note about this customer. `null` when none is set. Not returned to customer
             * sessions.
             */
            "internal_note": string | null;
            /**
             * Flag you set on the customer, for example after checking ID in store. Promotion and
             * delivery rules can match it. Flint does not set it; it is unrelated to customer
             * verifications, which prove a buyer controls an email address.
             */
            "is_merchant_verified"?: boolean;
            /**
             * Current consent to receive the merchant’s marketing email. Absent until a grant is
             * recorded. A withdrawal retains the grant evidence. The buyer's recorded consent to
             * receive marketing email at a specific address.
             */
            "marketing_consent"?: MarketingConsent;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Customer name. `null` when none is set. */
            "name": string | null;
            /**
             * The customer’s approval and credit limit for orders placed on account. The
             * customer's on-account approval and credit limit.
             */
            "on_account"?: CustomerOnAccount;
            /**
             * `flint` for a customer created in Flint, or `imported` for a customer imported from
             * your payment provider account. Value enum: "flint", "provider_dashboard",
             * "imported".
             */
            "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
            /** Customer phone number. `null` when none is set. */
            "phone": string | null;
            /**
             * ID of the customer's direct wholesale price list. `null` when none is set. An
             * inactive list can be assigned but does not apply. Not returned to customer sessions.
             * pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q".
             */
            "price_list_id": string | null;
            /**
             * Paid order counts, most recent purchase, and settlement totals computed when read.
             * Present when expand includes purchases. A customer’s paid order activity and
             * settlement totals, computed when read.
             */
            "purchases"?: CustomerPurchases;
            /**
             * What this customer owes you on invoices: the outstanding and overdue amounts, one
             * balance per currency. Present only when `expand` includes `receivables`. A
             * customer's receivable balances by currency and when they were observed.
             */
            "receivables"?: CustomerReceivables;
            /**
             * Free-form label you assign, such as wholesale, so promotion and delivery rules can
             * match groups of customers. It is not an ID; Flint does not check it against any
             * resource. `null` when none is set. Not returned to customer sessions.
             */
            "segment": string | null;
            /**
             * The customer's default shipping address: a copy of the address of the saved address
             * marked is_default_shipping. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved
             * address is the shipping default. anyOf[1] (Value): {@link Address}. A postal
             * address. Every address has country. Addresses Flint checked as complete (customer
             * and saved addresses, merchant, location, invoice, order delivery destination, tax
             * identity, fulfillment recipient and pickup addresses) always have line1 and city,
             * and US ones always have state and postal_code. Delivery quote destinations, buyer
             * locations and postal-code tax locations hold only what was provided, such as
             * postal_code and country. anyOf[2] (Value): null.
             */
            "shipping_address": ((Address) | (null));
            /**
             * Where the customer is in the deletion lifecycle. Value enum: "active",
             * "deletion_processing", "deleted".
             */
            "status": "active" | "deletion_processing" | "deleted" | (string & {});
            /**
             * Whether Flint treats this customer as exempt from tax on their orders, so it skips
             * tax calculation for them. Not returned to customer sessions.
             */
            "tax_exempt"?: boolean;
            /**
             * Legal name, registered address and tax IDs printed on this customer's invoices and
             * credit notes. `null` when none is set. Always `null` for customer sessions. anyOf[1]
             * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices
             * and credit notes. Flint does not verify IDs. On a customer, automatic tax sends the
             * tax ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "tax_identity": ((TaxIdentity) | (null));
            /**
             * ID of the test clock the customer was created on. The customer and its subscriptions
             * read the clock's `frozen_at` as the current time. Present only for customers created
             * on a test clock. Not returned to customer sessions. Example:
             * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
             */
            "test_clock_id"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: uint64. minimum: 1.
             */
            "version": number;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "customer.deleted". */
    "event_type"?: "customer.deleted";
});
/** A request to delete a customer's personal information. */
export type CustomerDeletionRequest = {
    /**
     * Total resources currently blocking deletion, including resources beyond the
     * blocking_resources cap. Included when reading a pending_review or failed request, with zero
     * when there are no blockers. Format: int64. minimum: 0.
     */
    "blocking_resource_count"?: number;
    /**
     * Current non-canceled subscriptions and active or pending payment methods, ordered by
     * resource_type then resource_id and capped at 25 of each type. Included when reading a
     * pending_review or failed request, with an empty array when there are no blockers. List the
     * customer's subscriptions and payment methods to find the remaining resources when
     * blocking_resource_count exceeds this array's length. Approval rechecks the blockers. Saved
     * cascade options can clear matching resources before erasure. [] (Value): {@link
     * ErrorResourceReference}. A reference to a public resource named in an error, with its type,
     * ID, and current status when available.
     */
    "blocking_resources"?: Array<ErrorResourceReference>;
    /**
     * Subscription IDs whose immediate cancellation completed for this request, sorted by ID.
     * Empty when none have completed. Read the request again while processing to see progress. []
     * (Value): string. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "canceled_subscription_ids": Array<string>;
    /**
     * Stable ID of the tracked deletion request. Use it to retrieve the review and erasure status.
     * Example: "cdel_01KEZF7C009P94WEXW5RMRFXAY".
     */
    "customer_deletion_request_id": string;
    /** ID of the customer the request would erase. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id": string;
    /**
     * Time of the most recent approve or reject decision. `null` when the request is
     * pending_review or when a pre-existing decision time cannot be determined. Approval sets this
     * before asynchronous erasure finishes; retry approval sets it again. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "decided_at": string | null;
    /**
     * Merchant's plain-text explanation for rejecting the request, visible to the buyer. `null`
     * when no reason was provided or the customer's personal data has since been erased.
     */
    "decision_reason": string | null;
    /**
     * Machine-readable reason the deletion failed. Present only when status is failed. A failure
     * without a more specific reason uses processing_failed. Value enum:
     * "blocking_resources_added", "payment_method_removal_failed",
     * "payment_provider_deletion_failed", "processing_failed", "subscription_cancellation_failed".
     */
    "failure_code"?: "blocking_resources_added"
        | "payment_method_removal_failed"
        | "payment_provider_deletion_failed"
        | "processing_failed"
        | "subscription_cancellation_failed"
        | (string & {});
    /**
     * Flint's explanation and recovery instructions for failure_code. Present only when status is
     * failed.
     */
    "failure_message"?: string;
    /**
     * Payment method IDs whose archival completed for this request, sorted by ID. Empty when none
     * have completed. Read the request again while processing to see progress. [] (Value): string.
     * Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "removed_payment_method_ids": Array<string>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "requested_at": string;
    /**
     * Who opened the request. Import removal opens a request with requested_by set to import.
     * `null` when the source of a pre-existing request cannot be determined. Value enum: "buyer",
     * "merchant", "import", null.
     */
    "requested_by": "buyer" | "merchant" | "import" | null | (string & {}) | null;
    /**
     * Unlike decided_at, which records the merchant's decision, this is the time of the most
     * recent resolved outcome: rejected, completed, or failed. Absent while pending_review or
     * processing. Cleared when a failed request is approved again. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "resolved_at"?: string;
    /**
     * Requested time plus one calendar month in UTC, clamped to the last day of that month. This
     * is the deadline for responding to the buyer's request. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "response_due_at": string;
    /**
     * What deletion keeps. `retain_required_commerce_records`: orders, invoices, credit notes,
     * payments, and refunds stay for accounting, tax, and disputes, without the customer's email
     * address or phone number. Issued invoices and credit notes keep the buyer name, billing
     * address, and tax ID they were issued with, because tax law requires them. Orders keep the
     * delivery recipient's name and address. Contact copies created while deletion is finishing
     * are erased within minutes, with another check about 24 hours later. Value enum:
     * "retain_required_commerce_records".
     */
    "retention_policy": "retain_required_commerce_records" | (string & {});
    /**
     * Where the request is in review and erasure. Value enum: "pending_review", "processing",
     * "completed", "rejected", "failed".
     */
    "status": "pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {});
    /**
     * Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains
     * resolve while awaiting review, during processing, and when retrying a failed deletion. Empty
     * for completed and rejected requests. Repeating the original decision still succeeds; an
     * opposite decision is refused with field_locked at decision. [] enum: "resolve". [] (Value):
     * string. Value enum: "resolve".
     */
    "supported_actions": Array<"resolve" | (string & {})>;
};
export type CustomerDeletionRequestCompletedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "blocking_resource_count"?: number;
            "blocking_resources"?: Array<ErrorResourceReference>;
            "canceled_subscription_ids": Array<string>;
            "customer_deletion_request_id": string;
            "customer_id": string;
            "decided_at": string | null;
            "decision_reason": string | null;
            "failure_code"?: "blocking_resources_added"
                | "payment_method_removal_failed"
                | "payment_provider_deletion_failed"
                | "processing_failed"
                | "subscription_cancellation_failed"
                | (string & {});
            "failure_message"?: string;
            "removed_payment_method_ids": Array<string>;
            "requested_at": string;
            "requested_by": "buyer" | "merchant" | "import" | null | (string & {}) | null;
            "resolved_at"?: string;
            "response_due_at": string;
            "retention_policy": "retain_required_commerce_records" | (string & {});
            "status": "pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {});
            "supported_actions": Array<"resolve" | (string & {})>;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "blocking_resource_count"?: ((number) | (null));
            "blocking_resources"?: ((Array<ErrorResourceReferencePreviousAttributes>) | (null));
            "canceled_subscription_ids"?: ((Array<string>) | (null));
            "customer_deletion_request_id"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "decided_at"?: ((string) | (null));
            "decision_reason"?: ((string) | (null));
            "failure_code"?: (("blocking_resources_added"
                | "payment_method_removal_failed"
                | "payment_provider_deletion_failed"
                | "processing_failed"
                | "subscription_cancellation_failed"
                | (string & {}))
                | (null));
            "failure_message"?: ((string) | (null));
            "removed_payment_method_ids"?: ((Array<string>) | (null));
            "requested_at"?: ((string) | (null));
            "requested_by"?: (("buyer" | "merchant" | "import" | null | (string & {})) | (null));
            "resolved_at"?: ((string) | (null));
            "response_due_at"?: ((string) | (null));
            "retention_policy"?: (("retain_required_commerce_records" | (string & {})) | (null));
            "status"?: (("pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"resolve" | (string & {})>) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "customer_deletion_request.completed";
})
    & {
    "event_type": "customer_deletion_request.completed";
});
export type CustomerDeletionRequestCreatedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "blocking_resource_count"?: number;
            "blocking_resources"?: Array<ErrorResourceReference>;
            "canceled_subscription_ids": Array<string>;
            "customer_deletion_request_id": string;
            "customer_id": string;
            "decided_at": string | null;
            "decision_reason": string | null;
            "failure_code"?: "blocking_resources_added"
                | "payment_method_removal_failed"
                | "payment_provider_deletion_failed"
                | "processing_failed"
                | "subscription_cancellation_failed"
                | (string & {});
            "failure_message"?: string;
            "removed_payment_method_ids": Array<string>;
            "requested_at": string;
            "requested_by": "buyer" | "merchant" | "import" | null | (string & {}) | null;
            "resolved_at"?: string;
            "response_due_at": string;
            "retention_policy": "retain_required_commerce_records" | (string & {});
            "status": "pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {});
            "supported_actions": Array<"resolve" | (string & {})>;
        };
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "customer_deletion_request.created";
})
    & {
    "event_type": "customer_deletion_request.created";
});
export type CustomerDeletionRequestFailedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "blocking_resource_count"?: number;
            "blocking_resources"?: Array<ErrorResourceReference>;
            "canceled_subscription_ids": Array<string>;
            "customer_deletion_request_id": string;
            "customer_id": string;
            "decided_at": string | null;
            "decision_reason": string | null;
            "failure_code"?: "blocking_resources_added"
                | "payment_method_removal_failed"
                | "payment_provider_deletion_failed"
                | "processing_failed"
                | "subscription_cancellation_failed"
                | (string & {});
            "failure_message"?: string;
            "removed_payment_method_ids": Array<string>;
            "requested_at": string;
            "requested_by": "buyer" | "merchant" | "import" | null | (string & {}) | null;
            "resolved_at"?: string;
            "response_due_at": string;
            "retention_policy": "retain_required_commerce_records" | (string & {});
            "status": "pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {});
            "supported_actions": Array<"resolve" | (string & {})>;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "blocking_resource_count"?: ((number) | (null));
            "blocking_resources"?: ((Array<ErrorResourceReferencePreviousAttributes>) | (null));
            "canceled_subscription_ids"?: ((Array<string>) | (null));
            "customer_deletion_request_id"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "decided_at"?: ((string) | (null));
            "decision_reason"?: ((string) | (null));
            "failure_code"?: (("blocking_resources_added"
                | "payment_method_removal_failed"
                | "payment_provider_deletion_failed"
                | "processing_failed"
                | "subscription_cancellation_failed"
                | (string & {}))
                | (null));
            "failure_message"?: ((string) | (null));
            "removed_payment_method_ids"?: ((Array<string>) | (null));
            "requested_at"?: ((string) | (null));
            "requested_by"?: (("buyer" | "merchant" | "import" | null | (string & {})) | (null));
            "resolved_at"?: ((string) | (null));
            "response_due_at"?: ((string) | (null));
            "retention_policy"?: (("retain_required_commerce_records" | (string & {})) | (null));
            "status"?: (("pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"resolve" | (string & {})>) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "customer_deletion_request.failed";
})
    & {
    "event_type": "customer_deletion_request.failed";
});
/** A page of tracked customer deletion requests. */
export type CustomerDeletionRequestListResponse = {
    /**
     * Deletion requests matching the supplied filters, in the published list order. [] (Value):
     * {@link CustomerDeletionRequest}. A request to delete a customer's personal information.
     */
    "data": Array<CustomerDeletionRequest>;
    /**
     * Metadata about this response, including warnings when present. Metadata returned with a
     * response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any
     * warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque cursor to pass as page_token to fetch the next page. Omitted when no more results
     * remain.
     */
    "next_page_token"?: string;
    /**
     * ID of this API request. Include it when asking Flint to investigate the response. maxLength:
     * 128. pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
export type CustomerDeletionRequestProcessingEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "blocking_resource_count"?: number;
            "blocking_resources"?: Array<ErrorResourceReference>;
            "canceled_subscription_ids": Array<string>;
            "customer_deletion_request_id": string;
            "customer_id": string;
            "decided_at": string | null;
            "decision_reason": string | null;
            "failure_code"?: "blocking_resources_added"
                | "payment_method_removal_failed"
                | "payment_provider_deletion_failed"
                | "processing_failed"
                | "subscription_cancellation_failed"
                | (string & {});
            "failure_message"?: string;
            "removed_payment_method_ids": Array<string>;
            "requested_at": string;
            "requested_by": "buyer" | "merchant" | "import" | null | (string & {}) | null;
            "resolved_at"?: string;
            "response_due_at": string;
            "retention_policy": "retain_required_commerce_records" | (string & {});
            "status": "pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {});
            "supported_actions": Array<"resolve" | (string & {})>;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "blocking_resource_count"?: ((number) | (null));
            "blocking_resources"?: ((Array<ErrorResourceReferencePreviousAttributes>) | (null));
            "canceled_subscription_ids"?: ((Array<string>) | (null));
            "customer_deletion_request_id"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "decided_at"?: ((string) | (null));
            "decision_reason"?: ((string) | (null));
            "failure_code"?: (("blocking_resources_added"
                | "payment_method_removal_failed"
                | "payment_provider_deletion_failed"
                | "processing_failed"
                | "subscription_cancellation_failed"
                | (string & {}))
                | (null));
            "failure_message"?: ((string) | (null));
            "removed_payment_method_ids"?: ((Array<string>) | (null));
            "requested_at"?: ((string) | (null));
            "requested_by"?: (("buyer" | "merchant" | "import" | null | (string & {})) | (null));
            "resolved_at"?: ((string) | (null));
            "response_due_at"?: ((string) | (null));
            "retention_policy"?: (("retain_required_commerce_records" | (string & {})) | (null));
            "status"?: (("pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"resolve" | (string & {})>) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "customer_deletion_request.processing";
})
    & {
    "event_type": "customer_deletion_request.processing";
});
export type CustomerDeletionRequestRejectedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "blocking_resource_count"?: number;
            "blocking_resources"?: Array<ErrorResourceReference>;
            "canceled_subscription_ids": Array<string>;
            "customer_deletion_request_id": string;
            "customer_id": string;
            "decided_at": string | null;
            "decision_reason": string | null;
            "failure_code"?: "blocking_resources_added"
                | "payment_method_removal_failed"
                | "payment_provider_deletion_failed"
                | "processing_failed"
                | "subscription_cancellation_failed"
                | (string & {});
            "failure_message"?: string;
            "removed_payment_method_ids": Array<string>;
            "requested_at": string;
            "requested_by": "buyer" | "merchant" | "import" | null | (string & {}) | null;
            "resolved_at"?: string;
            "response_due_at": string;
            "retention_policy": "retain_required_commerce_records" | (string & {});
            "status": "pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {});
            "supported_actions": Array<"resolve" | (string & {})>;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "blocking_resource_count"?: ((number) | (null));
            "blocking_resources"?: ((Array<ErrorResourceReferencePreviousAttributes>) | (null));
            "canceled_subscription_ids"?: ((Array<string>) | (null));
            "customer_deletion_request_id"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "decided_at"?: ((string) | (null));
            "decision_reason"?: ((string) | (null));
            "failure_code"?: (("blocking_resources_added"
                | "payment_method_removal_failed"
                | "payment_provider_deletion_failed"
                | "processing_failed"
                | "subscription_cancellation_failed"
                | (string & {}))
                | (null));
            "failure_message"?: ((string) | (null));
            "removed_payment_method_ids"?: ((Array<string>) | (null));
            "requested_at"?: ((string) | (null));
            "requested_by"?: (("buyer" | "merchant" | "import" | null | (string & {})) | (null));
            "resolved_at"?: ((string) | (null));
            "response_due_at"?: ((string) | (null));
            "retention_policy"?: (("retain_required_commerce_records" | (string & {})) | (null));
            "status"?: (("pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"resolve" | (string & {})>) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "customer_deletion_request.rejected";
})
    & {
    "event_type": "customer_deletion_request.rejected";
});
/** A tracked deletion request and metadata about the API response. */
export type CustomerDeletionRequestResponse = {
    /**
     * The tracked request to review and erase this customer's personal data. A request to delete a
     * customer's personal information.
     */
    "data": CustomerDeletionRequest;
    /**
     * Metadata about this response, including idempotency replay and warnings when present.
     * Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent
     * request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * ID of this API request. Include it when asking Flint to investigate the response. maxLength:
     * 128. pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
export type CustomerDeletionRequestsCreateParams = (InputValue<CreateCustomerDeletionRequestInput>);
export type CustomerDeletionRequestsGetParams = {};
export type CustomerDeletionRequestsListParams = {
    /**
     * Only return requests in this lifecycle state. Values are trimmed and deduplicated in
     * first-seen order; empty or unknown entries are rejected. Values within this filter are ORed;
     * separate filters are ANDed. [] enum: "pending_review", "processing", "completed",
     * "rejected", "failed". Value enum: "pending_review", "processing", "completed", "rejected",
     * "failed". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "pending_review",
     * "processing", "completed", "rejected", "failed". anyOf[1][] (Value): string. Value enum:
     * "pending_review", "processing", "completed", "rejected", "failed". anyOf[2] (Value): string.
     * Value enum: "pending_review", "processing", "completed", "rejected", "failed".
     */
    "status"?: InputValue<("pending_review" | "processing" | "completed" | "rejected" | "failed")
        | readonly ("pending_review" | "processing" | "completed" | "rejected" | "failed")[]>;
    /**
     * Only return requests for this Flint customer ID. pattern: ^cus_[0-9A-HJKMNP-TV-Z]{26}$.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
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
};
export type CustomerDeletionRequestsResolveParams = (InputValue<ResolveCustomerDeletionRequestInput>);
/** For each kind of customer email, whether Flint sends it or the merchant sends it. */
export type CustomerEmailDeliverySettings = {
    /**
     * Who sends the buyer emails when a subscription becomes past due or a payment retry fails.
     * When you send them, use the `subscription.past_due` and `subscription_payment_retry.failed`
     * webhook events. Value enum: "flint_sends", "merchant_sends".
     */
    "dunning"?: "flint_sends" | "merchant_sends" | (string & {});
    /**
     * Who sends the buyer updates when a fulfillment, shipment, or package changes, and when a
     * paid line's `expected_ship_date` changes. When you send them, use the `fulfillment.*`,
     * `shipment.*`, and `package.*` webhook events, and `order.updated` for ship date changes.
     * Value enum: "flint_sends", "merchant_sends".
     */
    "fulfillment_updates"?: "flint_sends" | "merchant_sends" | (string & {});
    /**
     * Who sends invoice emails, reminders, late fee notices, credit note emails, and failed bank
     * debit notices for invoice payments. Explicit email issue and scheduling require flint_sends.
     * When you send these emails, use invoice.*, invoice_delivery_attempt.*, and
     * invoice_payment_attempt.* webhook events. Value enum: "flint_sends", "merchant_sends".
     */
    "invoices"?: "flint_sends" | "merchant_sends" | (string & {});
    /**
     * Who sends payment and refund receipts for orders, invoices, and payments without an order,
     * plus failed bank debit notices for orders. When you send them, use order.paid (or
     * payment_intent.succeeded for payments without an order), refund.succeeded, and
     * refund.partially_succeeded. For failed bank debits on orders, use
     * payment_intent.payment_failed. Value enum: "flint_sends", "merchant_sends".
     */
    "order_receipts"?: "flint_sends" | "merchant_sends" | (string & {});
    /**
     * Who sends the buyer emails as a return is created, decided, canceled, reopened, or
     * completed. When you send them, use the `return.*` webhook events. Value enum: "flint_sends",
     * "merchant_sends".
     */
    "returns"?: "flint_sends" | "merchant_sends" | (string & {});
    /**
     * Who sends the buyer emails when a subscription is created, activated, paused, resumed,
     * canceled, or changes plan, and for its trial ending and skipped cycles. When you send them,
     * use the `subscription.*` webhook events. Value enum: "flint_sends", "merchant_sends".
     */
    "subscription_lifecycle"?: "flint_sends" | "merchant_sends" | (string & {});
};
/** For each kind of customer email, whether Flint sends it or the merchant sends it. */
export type CustomerEmailDeliverySettingsRequestInput = {
    /**
     * Who sends the buyer emails when a subscription becomes past due or a payment retry fails.
     * When you send them, use the `subscription.past_due` and `subscription_payment_retry.failed`
     * webhook events. Value enum: "flint_sends", "merchant_sends".
     */
    "dunning"?: "flint_sends" | "merchant_sends";
    /**
     * Who sends the buyer updates when a fulfillment, shipment, or package changes, and when a
     * paid line's `expected_ship_date` changes. When you send them, use the `fulfillment.*`,
     * `shipment.*`, and `package.*` webhook events, and `order.updated` for ship date changes.
     * Value enum: "flint_sends", "merchant_sends".
     */
    "fulfillment_updates"?: "flint_sends" | "merchant_sends";
    /**
     * Who sends invoice emails, reminders, late fee notices, credit note emails, and failed bank
     * debit notices for invoice payments. Explicit email issue and scheduling require flint_sends.
     * When you send these emails, use invoice.*, invoice_delivery_attempt.*, and
     * invoice_payment_attempt.* webhook events. Value enum: "flint_sends", "merchant_sends".
     */
    "invoices"?: "flint_sends" | "merchant_sends";
    /**
     * Who sends payment and refund receipts for orders, invoices, and payments without an order,
     * plus failed bank debit notices for orders. When you send them, use order.paid (or
     * payment_intent.succeeded for payments without an order), refund.succeeded, and
     * refund.partially_succeeded. For failed bank debits on orders, use
     * payment_intent.payment_failed. Value enum: "flint_sends", "merchant_sends".
     */
    "order_receipts"?: "flint_sends" | "merchant_sends";
    /**
     * Who sends the buyer emails as a return is created, decided, canceled, reopened, or
     * completed. When you send them, use the `return.*` webhook events. Value enum: "flint_sends",
     * "merchant_sends".
     */
    "returns"?: "flint_sends" | "merchant_sends";
    /**
     * Who sends the buyer emails when a subscription is created, activated, paused, resumed,
     * canceled, or changes plan, and for its trial ending and skipped cycles. When you send them,
     * use the `subscription.*` webhook events. Value enum: "flint_sends", "merchant_sends".
     */
    "subscription_lifecycle"?: "flint_sends" | "merchant_sends";
};
/**
 * The optional email categories an address receives from a merchant, with its current customer and
 * preference version when available.
 */
export type CustomerEmailPreferences = {
    /**
     * A reminder after leaving checkout without paying. `true` unless the buyer turned it off.
     * Flint stops sending this email when it is `false`; if you send this kind of email yourself,
     * do not send it either.
     */
    "checkout_reminders": boolean;
    /**
     * ID of the customer whose current email address these preferences belong to. `null` when the
     * address has no current customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string | null;
    /**
     * The customer's current email address. The preferences belong to this address, so they also
     * apply to guest checkouts and other customers with the same address, and they change when the
     * customer's email changes. On address lookup, the address as sent, trimmed.
     */
    "email": string;
    /**
     * Emails about shipments and deliveries. `true` unless the buyer turned them off. Flint stops
     * sending this email when it is `false`; if you send this kind of email yourself, do not send
     * it either.
     */
    "shipping_updates": boolean;
    /**
     * The customer's preference version. Advances when either category changes for this address or
     * the customer's email address changes. `null` when the address has no current customer.
     * Format: uint64. minimum: 1.
     */
    "version": number | null;
};
/** A response containing `CustomerEmailPreferences` data. */
export type CustomerEmailPreferencesResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The optional email
     * categories an address receives from a merchant, with its current customer and preference
     * version when available.
     */
    "data": CustomerEmailPreferences;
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
export type CustomerEmailPreferencesUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "checkout_reminders": boolean;
            "customer_id": string | null;
            "email": string;
            "shipping_updates": boolean;
            "version": number | null;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "checkout_reminders"?: ((boolean) | (null));
            "customer_id"?: ((string) | (null));
            "email"?: ((string) | (null));
            "shipping_updates"?: ((boolean) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "customer_email_preferences.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "checkout_reminders": boolean;
            "customer_id": string | null;
            "email": string;
            "shipping_updates": boolean;
            "version": number | null;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "checkout_reminders"?: ((boolean) | (null));
            "customer_id"?: ((string) | (null));
            "email"?: ((string) | (null));
            "shipping_updates"?: ((boolean) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "customer_email_preferences.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "customer_email_preferences.updated";
});
/**
 * The `customer_email_preferences.updated` webhook payload for the `installed_merchants` event
 * source. Fields shared by partner webhook payloads.
 */
export type CustomerEmailPreferencesUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.checkout_reminders (Required): boolean. A reminder after leaving
     * checkout without paying. `true` unless the buyer turned it off. Flint stops sending this
     * email when it is `false`; if you send this kind of email yourself, do not send it either.
     * object.customer_id (Required): string or null. ID of the customer whose current email
     * address these preferences belong to. `null` when the address has no current customer.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.email (Required): string. The customer's
     * current email address. The preferences belong to this address, so they also apply to guest
     * checkouts and other customers with the same address, and they change when the customer's
     * email changes. On address lookup, the address as sent, trimmed. object.shipping_updates
     * (Required): boolean. Emails about shipments and deliveries. `true` unless the buyer turned
     * them off. Flint stops sending this email when it is `false`; if you send this kind of email
     * yourself, do not send it either. object.version (Required): integer or null. The customer's
     * preference version. Advances when either category changes for this address or the customer's
     * email address changes. `null` when the address has no current customer. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.checkout_reminders (Optional): boolean or null. A reminder after leaving
     * checkout without paying. `true` unless the buyer turned it off. Flint stops sending this
     * email when it is `false`; if you send this kind of email yourself, do not send it either.
     * previous_attributes.checkout_reminders.anyOf[1] (Value): boolean. A reminder after leaving
     * checkout without paying. `true` unless the buyer turned it off. Flint stops sending this
     * email when it is `false`; if you send this kind of email yourself, do not send it either.
     * previous_attributes.checkout_reminders.anyOf[2] (Value): null.
     * previous_attributes.customer_id (Optional): string or null. ID of the customer whose current
     * email address these preferences belong to. `null` when the address has no current customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. ID of the customer whose current
     * email address these preferences belong to. `null` when the address has no current customer.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value):
     * null. previous_attributes.email (Optional): string or null. The customer's current email
     * address. The preferences belong to this address, so they also apply to guest checkouts and
     * other customers with the same address, and they change when the customer's email changes. On
     * address lookup, the address as sent, trimmed. previous_attributes.email.anyOf[1] (Value):
     * string. The customer's current email address. The preferences belong to this address, so
     * they also apply to guest checkouts and other customers with the same address, and they
     * change when the customer's email changes. On address lookup, the address as sent, trimmed.
     * previous_attributes.email.anyOf[2] (Value): null. previous_attributes.shipping_updates
     * (Optional): boolean or null. Emails about shipments and deliveries. `true` unless the buyer
     * turned them off. Flint stops sending this email when it is `false`; if you send this kind of
     * email yourself, do not send it either. previous_attributes.shipping_updates.anyOf[1]
     * (Value): boolean. Emails about shipments and deliveries. `true` unless the buyer turned them
     * off. Flint stops sending this email when it is `false`; if you send this kind of email
     * yourself, do not send it either. previous_attributes.shipping_updates.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. The customer's preference
     * version. Advances when either category changes for this address or the customer's email
     * address changes. `null` when the address has no current customer.
     * previous_attributes.version.anyOf[1] (Value): integer. The customer's preference version.
     * Advances when either category changes for this address or the customer's email address
     * changes. `null` when the address has no current customer. Format: uint64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * checkout_reminders (Required): boolean. A reminder after leaving checkout without
         * paying. `true` unless the buyer turned it off. Flint stops sending this email when it is
         * `false`; if you send this kind of email yourself, do not send it either. customer_id
         * (Required): string or null. ID of the customer whose current email address these
         * preferences belong to. `null` when the address has no current customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". email (Required): string. The customer's current email
         * address. The preferences belong to this address, so they also apply to guest checkouts
         * and other customers with the same address, and they change when the customer's email
         * changes. On address lookup, the address as sent, trimmed. shipping_updates (Required):
         * boolean. Emails about shipments and deliveries. `true` unless the buyer turned them off.
         * Flint stops sending this email when it is `false`; if you send this kind of email
         * yourself, do not send it either. version (Required): integer or null. The customer's
         * preference version. Advances when either category changes for this address or the
         * customer's email address changes. `null` when the address has no current customer.
         * Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * A reminder after leaving checkout without paying. `true` unless the buyer turned it
             * off. Flint stops sending this email when it is `false`; if you send this kind of
             * email yourself, do not send it either.
             */
            "checkout_reminders": boolean;
            /**
             * ID of the customer whose current email address these preferences belong to. `null`
             * when the address has no current customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * The customer's current email address. The preferences belong to this address, so
             * they also apply to guest checkouts and other customers with the same address, and
             * they change when the customer's email changes. On address lookup, the address as
             * sent, trimmed.
             */
            "email": string;
            /**
             * Emails about shipments and deliveries. `true` unless the buyer turned them off.
             * Flint stops sending this email when it is `false`; if you send this kind of email
             * yourself, do not send it either.
             */
            "shipping_updates": boolean;
            /**
             * The customer's preference version. Advances when either category changes for this
             * address or the customer's email address changes. `null` when the address has no
             * current customer. Format: uint64. minimum: 1.
             */
            "version": number | null;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. checkout_reminders (Optional): boolean or null.
         * A reminder after leaving checkout without paying. `true` unless the buyer turned it off.
         * Flint stops sending this email when it is `false`; if you send this kind of email
         * yourself, do not send it either. checkout_reminders.anyOf[1] (Value): boolean. A
         * reminder after leaving checkout without paying. `true` unless the buyer turned it off.
         * Flint stops sending this email when it is `false`; if you send this kind of email
         * yourself, do not send it either. checkout_reminders.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer whose current email address these
         * preferences belong to. `null` when the address has no current customer.
         * customer_id.anyOf[1] (Value): string. ID of the customer whose current email address
         * these preferences belong to. `null` when the address has no current customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. email (Optional):
         * string or null. The customer's current email address. The preferences belong to this
         * address, so they also apply to guest checkouts and other customers with the same
         * address, and they change when the customer's email changes. On address lookup, the
         * address as sent, trimmed. email.anyOf[1] (Value): string. The customer's current email
         * address. The preferences belong to this address, so they also apply to guest checkouts
         * and other customers with the same address, and they change when the customer's email
         * changes. On address lookup, the address as sent, trimmed. email.anyOf[2] (Value): null.
         * shipping_updates (Optional): boolean or null. Emails about shipments and deliveries.
         * `true` unless the buyer turned them off. Flint stops sending this email when it is
         * `false`; if you send this kind of email yourself, do not send it either.
         * shipping_updates.anyOf[1] (Value): boolean. Emails about shipments and deliveries.
         * `true` unless the buyer turned them off. Flint stops sending this email when it is
         * `false`; if you send this kind of email yourself, do not send it either.
         * shipping_updates.anyOf[2] (Value): null. version (Optional): integer or null. The
         * customer's preference version. Advances when either category changes for this address or
         * the customer's email address changes. `null` when the address has no current customer.
         * version.anyOf[1] (Value): integer. The customer's preference version. Advances when
         * either category changes for this address or the customer's email address changes. `null`
         * when the address has no current customer. Format: uint64. minimum: 1. version.anyOf[2]
         * (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * A reminder after leaving checkout without paying. `true` unless the buyer turned it
             * off. Flint stops sending this email when it is `false`; if you send this kind of
             * email yourself, do not send it either. anyOf[1] (Value): boolean. A reminder after
             * leaving checkout without paying. `true` unless the buyer turned it off. Flint stops
             * sending this email when it is `false`; if you send this kind of email yourself, do
             * not send it either. anyOf[2] (Value): null.
             */
            "checkout_reminders"?: ((boolean) | (null));
            /**
             * ID of the customer whose current email address these preferences belong to. `null`
             * when the address has no current customer. anyOf[1] (Value): string. ID of the
             * customer whose current email address these preferences belong to. `null` when the
             * address has no current customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * The customer's current email address. The preferences belong to this address, so
             * they also apply to guest checkouts and other customers with the same address, and
             * they change when the customer's email changes. On address lookup, the address as
             * sent, trimmed. anyOf[1] (Value): string. The customer's current email address. The
             * preferences belong to this address, so they also apply to guest checkouts and other
             * customers with the same address, and they change when the customer's email changes.
             * On address lookup, the address as sent, trimmed. anyOf[2] (Value): null.
             */
            "email"?: ((string) | (null));
            /**
             * Emails about shipments and deliveries. `true` unless the buyer turned them off.
             * Flint stops sending this email when it is `false`; if you send this kind of email
             * yourself, do not send it either. anyOf[1] (Value): boolean. Emails about shipments
             * and deliveries. `true` unless the buyer turned them off. Flint stops sending this
             * email when it is `false`; if you send this kind of email yourself, do not send it
             * either. anyOf[2] (Value): null.
             */
            "shipping_updates"?: ((boolean) | (null));
            /**
             * The customer's preference version. Advances when either category changes for this
             * address or the customer's email address changes. `null` when the address has no
             * current customer. anyOf[1] (Value): integer. The customer's preference version.
             * Advances when either category changes for this address or the customer's email
             * address changes. `null` when the address has no current customer. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "customer_email_preferences.updated". */
    "event_type"?: "customer_email_preferences.updated";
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
 * The `customer_email_preferences.updated` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type CustomerEmailPreferencesUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.checkout_reminders (Required): boolean. A reminder after leaving
     * checkout without paying. `true` unless the buyer turned it off. Flint stops sending this
     * email when it is `false`; if you send this kind of email yourself, do not send it either.
     * object.customer_id (Required): string or null. ID of the customer whose current email
     * address these preferences belong to. `null` when the address has no current customer.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.email (Required): string. The customer's
     * current email address. The preferences belong to this address, so they also apply to guest
     * checkouts and other customers with the same address, and they change when the customer's
     * email changes. On address lookup, the address as sent, trimmed. object.shipping_updates
     * (Required): boolean. Emails about shipments and deliveries. `true` unless the buyer turned
     * them off. Flint stops sending this email when it is `false`; if you send this kind of email
     * yourself, do not send it either. object.version (Required): integer or null. The customer's
     * preference version. Advances when either category changes for this address or the customer's
     * email address changes. `null` when the address has no current customer. Format: uint64.
     * minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level
     * fields in data.object, at this delivery's API version. Nested changes include the whole
     * previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.checkout_reminders (Optional): boolean or null. A reminder after leaving
     * checkout without paying. `true` unless the buyer turned it off. Flint stops sending this
     * email when it is `false`; if you send this kind of email yourself, do not send it either.
     * previous_attributes.checkout_reminders.anyOf[1] (Value): boolean. A reminder after leaving
     * checkout without paying. `true` unless the buyer turned it off. Flint stops sending this
     * email when it is `false`; if you send this kind of email yourself, do not send it either.
     * previous_attributes.checkout_reminders.anyOf[2] (Value): null.
     * previous_attributes.customer_id (Optional): string or null. ID of the customer whose current
     * email address these preferences belong to. `null` when the address has no current customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. ID of the customer whose current
     * email address these preferences belong to. `null` when the address has no current customer.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value):
     * null. previous_attributes.email (Optional): string or null. The customer's current email
     * address. The preferences belong to this address, so they also apply to guest checkouts and
     * other customers with the same address, and they change when the customer's email changes. On
     * address lookup, the address as sent, trimmed. previous_attributes.email.anyOf[1] (Value):
     * string. The customer's current email address. The preferences belong to this address, so
     * they also apply to guest checkouts and other customers with the same address, and they
     * change when the customer's email changes. On address lookup, the address as sent, trimmed.
     * previous_attributes.email.anyOf[2] (Value): null. previous_attributes.shipping_updates
     * (Optional): boolean or null. Emails about shipments and deliveries. `true` unless the buyer
     * turned them off. Flint stops sending this email when it is `false`; if you send this kind of
     * email yourself, do not send it either. previous_attributes.shipping_updates.anyOf[1]
     * (Value): boolean. Emails about shipments and deliveries. `true` unless the buyer turned them
     * off. Flint stops sending this email when it is `false`; if you send this kind of email
     * yourself, do not send it either. previous_attributes.shipping_updates.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. The customer's preference
     * version. Advances when either category changes for this address or the customer's email
     * address changes. `null` when the address has no current customer.
     * previous_attributes.version.anyOf[1] (Value): integer. The customer's preference version.
     * Advances when either category changes for this address or the customer's email address
     * changes. `null` when the address has no current customer. Format: uint64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * checkout_reminders (Required): boolean. A reminder after leaving checkout without
         * paying. `true` unless the buyer turned it off. Flint stops sending this email when it is
         * `false`; if you send this kind of email yourself, do not send it either. customer_id
         * (Required): string or null. ID of the customer whose current email address these
         * preferences belong to. `null` when the address has no current customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". email (Required): string. The customer's current email
         * address. The preferences belong to this address, so they also apply to guest checkouts
         * and other customers with the same address, and they change when the customer's email
         * changes. On address lookup, the address as sent, trimmed. shipping_updates (Required):
         * boolean. Emails about shipments and deliveries. `true` unless the buyer turned them off.
         * Flint stops sending this email when it is `false`; if you send this kind of email
         * yourself, do not send it either. version (Required): integer or null. The customer's
         * preference version. Advances when either category changes for this address or the
         * customer's email address changes. `null` when the address has no current customer.
         * Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * A reminder after leaving checkout without paying. `true` unless the buyer turned it
             * off. Flint stops sending this email when it is `false`; if you send this kind of
             * email yourself, do not send it either.
             */
            "checkout_reminders": boolean;
            /**
             * ID of the customer whose current email address these preferences belong to. `null`
             * when the address has no current customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * The customer's current email address. The preferences belong to this address, so
             * they also apply to guest checkouts and other customers with the same address, and
             * they change when the customer's email changes. On address lookup, the address as
             * sent, trimmed.
             */
            "email": string;
            /**
             * Emails about shipments and deliveries. `true` unless the buyer turned them off.
             * Flint stops sending this email when it is `false`; if you send this kind of email
             * yourself, do not send it either.
             */
            "shipping_updates": boolean;
            /**
             * The customer's preference version. Advances when either category changes for this
             * address or the customer's email address changes. `null` when the address has no
             * current customer. Format: uint64. minimum: 1.
             */
            "version": number | null;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. checkout_reminders (Optional): boolean or null.
         * A reminder after leaving checkout without paying. `true` unless the buyer turned it off.
         * Flint stops sending this email when it is `false`; if you send this kind of email
         * yourself, do not send it either. checkout_reminders.anyOf[1] (Value): boolean. A
         * reminder after leaving checkout without paying. `true` unless the buyer turned it off.
         * Flint stops sending this email when it is `false`; if you send this kind of email
         * yourself, do not send it either. checkout_reminders.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer whose current email address these
         * preferences belong to. `null` when the address has no current customer.
         * customer_id.anyOf[1] (Value): string. ID of the customer whose current email address
         * these preferences belong to. `null` when the address has no current customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. email (Optional):
         * string or null. The customer's current email address. The preferences belong to this
         * address, so they also apply to guest checkouts and other customers with the same
         * address, and they change when the customer's email changes. On address lookup, the
         * address as sent, trimmed. email.anyOf[1] (Value): string. The customer's current email
         * address. The preferences belong to this address, so they also apply to guest checkouts
         * and other customers with the same address, and they change when the customer's email
         * changes. On address lookup, the address as sent, trimmed. email.anyOf[2] (Value): null.
         * shipping_updates (Optional): boolean or null. Emails about shipments and deliveries.
         * `true` unless the buyer turned them off. Flint stops sending this email when it is
         * `false`; if you send this kind of email yourself, do not send it either.
         * shipping_updates.anyOf[1] (Value): boolean. Emails about shipments and deliveries.
         * `true` unless the buyer turned them off. Flint stops sending this email when it is
         * `false`; if you send this kind of email yourself, do not send it either.
         * shipping_updates.anyOf[2] (Value): null. version (Optional): integer or null. The
         * customer's preference version. Advances when either category changes for this address or
         * the customer's email address changes. `null` when the address has no current customer.
         * version.anyOf[1] (Value): integer. The customer's preference version. Advances when
         * either category changes for this address or the customer's email address changes. `null`
         * when the address has no current customer. Format: uint64. minimum: 1. version.anyOf[2]
         * (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * A reminder after leaving checkout without paying. `true` unless the buyer turned it
             * off. Flint stops sending this email when it is `false`; if you send this kind of
             * email yourself, do not send it either. anyOf[1] (Value): boolean. A reminder after
             * leaving checkout without paying. `true` unless the buyer turned it off. Flint stops
             * sending this email when it is `false`; if you send this kind of email yourself, do
             * not send it either. anyOf[2] (Value): null.
             */
            "checkout_reminders"?: ((boolean) | (null));
            /**
             * ID of the customer whose current email address these preferences belong to. `null`
             * when the address has no current customer. anyOf[1] (Value): string. ID of the
             * customer whose current email address these preferences belong to. `null` when the
             * address has no current customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * The customer's current email address. The preferences belong to this address, so
             * they also apply to guest checkouts and other customers with the same address, and
             * they change when the customer's email changes. On address lookup, the address as
             * sent, trimmed. anyOf[1] (Value): string. The customer's current email address. The
             * preferences belong to this address, so they also apply to guest checkouts and other
             * customers with the same address, and they change when the customer's email changes.
             * On address lookup, the address as sent, trimmed. anyOf[2] (Value): null.
             */
            "email"?: ((string) | (null));
            /**
             * Emails about shipments and deliveries. `true` unless the buyer turned them off.
             * Flint stops sending this email when it is `false`; if you send this kind of email
             * yourself, do not send it either. anyOf[1] (Value): boolean. Emails about shipments
             * and deliveries. `true` unless the buyer turned them off. Flint stops sending this
             * email when it is `false`; if you send this kind of email yourself, do not send it
             * either. anyOf[2] (Value): null.
             */
            "shipping_updates"?: ((boolean) | (null));
            /**
             * The customer's preference version. Advances when either category changes for this
             * address or the customer's email address changes. `null` when the address has no
             * current customer. anyOf[1] (Value): integer. The customer's preference version.
             * Advances when either category changes for this address or the customer's email
             * address changes. `null` when the address has no current customer. Format: uint64.
             * minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "customer_email_preferences.updated". */
    "event_type"?: "customer_email_preferences.updated";
});
/** A customer to import or a row the caller rejected. */
export type CustomerImportEntryRequest = ({
    /** The customer to create. The request body for: Create customer. */
    "customer"?: CreateCustomerRequest;
    /**
     * The source record key. Matching is byte for byte. Keep personal data out of this field.
     * minLength: 1. maxLength: 255.
     */
    "key": string;
    /**
     * Why the caller rejected the row before importing it. Why the caller rejected a row before
     * importing it.
     */
    "rejection"?: ImportEntryRejection;
    /** Where the entry came from, such as a file line. minLength: 1. maxLength: 255. */
    "source_reference"?: string;
})
    & ((({
    /** The customer to create. The request body for: Create customer. */
    "customer": CreateCustomerRequest;
}))
    | (({
    /**
     * Why the caller rejected the row before importing it. Why the caller rejected a row before
     * importing it.
     */
    "rejection": ImportEntryRejection;
}))
    | (Record<string, unknown>));
/** A customer to import or a row the caller rejected. */
export type CustomerImportEntryRequestInput = ({
    /** The customer to create. The request body for: Create customer. */
    "customer"?: CreateCustomerRequestInput;
    /**
     * The source record key. Matching is byte for byte. Keep personal data out of this field.
     * minLength: 1. maxLength: 255.
     */
    "key": string;
    /**
     * Why the caller rejected the row before importing it. Why the caller rejected a row before
     * importing it.
     */
    "rejection"?: ImportEntryRejectionInput;
    /** Where the entry came from, such as a file line. minLength: 1. maxLength: 255. */
    "source_reference"?: string;
})
    & ((({
    /** The customer to create. The request body for: Create customer. */
    "customer": CreateCustomerRequestInput;
})
    & ({
    "rejection"?: never;
}))
    | (({
    /**
     * Why the caller rejected the row before importing it. Why the caller rejected a row before
     * importing it.
     */
    "rejection": ImportEntryRejectionInput;
})
    & ({
    "customer"?: never;
})));
/** A page of `Customer` objects. */
export type CustomerListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * Customer}. A merchant's customer profile.
     */
    "data": Array<Customer>;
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
/** The customer's on-account approval and credit limit. */
export type CustomerOnAccount = {
    /**
     * The most this customer's open invoice balance can reach through on-account checkout orders,
     * in this currency. Null when the customer has no limit. anyOf[1] (Value): {@link MoneyValue}.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code. anyOf[2]
     * (Value): null.
     */
    "credit_limit_money": ((MoneyValue) | (null));
    /** Whether this customer can place orders on account at checkouts that offer it. */
    "enabled": boolean;
};
export type CustomerOnAccountPreviousAttributes = {
    /**
     * The most this customer's open invoice balance can reach through on-account checkout orders,
     * in this currency. Null when the customer has no limit. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "credit_limit_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Whether this customer can place orders on account at checkouts that offer it. anyOf[1]
     * (Value): boolean. Whether this customer can place orders on account at checkouts that offer
     * it. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
};
/** Patch object. Fields you send are applied. Fields you omit are unchanged. */
export type CustomerOnAccountRequest = {
    /**
     * The most this customer's open invoice balance can reach through on-account checkout orders,
     * in this currency. Null when the customer has no limit. Send null to clear it. amount
     * (Required): integer string. Positive amount in minor currency units. Use an integer string
     * (decimal digits), not a floating-point number. Format: int64. minimum: 1. currency
     * (Required): string. Three-letter ISO 4217 currency code. minLength: 1. pattern: ^[A-Z]{3}$.
     */
    "credit_limit_money"?: {
        /**
         * Positive amount in minor currency units. Use an integer string (decimal digits), not a
         * floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}`;
        /** Three-letter ISO 4217 currency code. minLength: 1. pattern: ^[A-Z]{3}$. */
        "currency": string;
    }
        | null;
    /** Whether this customer can place orders on account at checkouts that offer it. */
    "enabled"?: boolean;
};
/** Patch object. Fields you send are applied. Fields you omit are unchanged. */
export type CustomerOnAccountRequestInput = {
    /**
     * The most this customer's open invoice balance can reach through on-account checkout orders,
     * in this currency. Null when the customer has no limit. Send null to clear it. amount
     * (Required): integer string. Positive amount in minor currency units. Use an integer string
     * (decimal digits), not a floating-point number. Format: int64. minimum: 1. currency
     * (Required): string. Three-letter ISO 4217 currency code. minLength: 1. pattern: ^[A-Z]{3}$.
     */
    "credit_limit_money"?: {
        /**
         * Positive amount in minor currency units. Use an integer string (decimal digits), not a
         * floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}` | bigint;
        /** Three-letter ISO 4217 currency code. minLength: 1. pattern: ^[A-Z]{3}$. */
        "currency": string;
    }
        | null;
    /** Whether this customer can place orders on account at checkouts that offer it. */
    "enabled"?: boolean;
};
/** A customer’s paid order activity and settlement totals, computed when read. */
export type CustomerPurchases = {
    /**
     * Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in
     * other currencies contribute to this list, paid_order_count, and last_purchase_at. []
     * (Value): string.
     */
    "currencies": Array<string>;
    /**
     * Your account's default currency. The money fields count only paid orders in this currency.
     * Uses ISO 4217 currency codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example:
     * "USD".
     */
    "currency": string;
    /**
     * When collection completed on the customer's most recent paid order, in any currency. Null
     * when the customer has no paid order. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "last_purchase_at": string | null;
    /**
     * paid_money minus refunded_money minus money lost to disputes. The sum of the orders'
     * settlement_amounts.net_collected_money. Can be negative. Signed monetary amount represented
     * as integer minor units plus an ISO 4217 currency code.
     */
    "net_collected_money": MoneyValue;
    /**
     * UTC time the summary was computed, at second precision. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "observed_at": string;
    /**
     * Collected on paid orders in currency, net of reversed payments, before refunds. The sum of
     * their settlement_amounts.paid_money. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "paid_money": MoneyValue;
    /**
     * Count of paid orders in every currency. These are orders for this customer whose collection
     * has completed. Refunded and disputed orders still count. Format: int64. minimum: 0.
     */
    "paid_order_count": number;
    /**
     * Refunded on those orders, whenever the refund happened. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "refunded_money": MoneyValue;
};
export type CustomerPurchasesPreviousAttributes = {
    /**
     * Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in
     * other currencies contribute to this list, paid_order_count, and last_purchase_at. anyOf[1]
     * (Value): Array of string. Every currency the customer has paid orders in, sorted. Empty when
     * there are none. Orders in other currencies contribute to this list, paid_order_count, and
     * last_purchase_at. anyOf[1][] (Value): string. anyOf[2] (Value): null.
     */
    "currencies"?: ((Array<string>) | (null));
    /**
     * Your account's default currency. The money fields count only paid orders in this currency.
     * Uses ISO 4217 currency codes. anyOf[1] (Value): string. Your account's default currency. The
     * money fields count only paid orders in this currency. Uses ISO 4217 currency codes.
     * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". anyOf[2] (Value): null.
     */
    "currency"?: ((string) | (null));
    /**
     * When collection completed on the customer's most recent paid order, in any currency. Null
     * when the customer has no paid order. anyOf[1] (Value): string. When collection completed on
     * the customer's most recent paid order, in any currency. Null when the customer has no paid
     * order. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "last_purchase_at"?: ((string) | (null));
    /**
     * paid_money minus refunded_money minus money lost to disputes. The sum of the orders'
     * settlement_amounts.net_collected_money. Can be negative. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "net_collected_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * UTC time the summary was computed, at second precision. anyOf[1] (Value): string. UTC time
     * the summary was computed, at second precision. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "observed_at"?: ((string) | (null));
    /**
     * Collected on paid orders in currency, net of reversed payments, before refunds. The sum of
     * their settlement_amounts.paid_money. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "paid_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Count of paid orders in every currency. These are orders for this customer whose collection
     * has completed. Refunded and disputed orders still count. anyOf[1] (Value): integer. Count of
     * paid orders in every currency. These are orders for this customer whose collection has
     * completed. Refunded and disputed orders still count. Format: int64. minimum: 0. anyOf[2]
     * (Value): null.
     */
    "paid_order_count"?: ((number) | (null));
    /**
     * Refunded on those orders, whenever the refund happened. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
};
/** A customer's outstanding and overdue amounts in one currency. */
export type CustomerReceivableBalance = {
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". */
    "currency": string;
    /**
     * Total still owed across the customer's invoices in this currency: invoice totals minus
     * payments applied and balance reductions. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "outstanding_money": MoneyValue;
    /**
     * Part of the outstanding amount that is past its due date at `observed_at`. Invoices with a
     * payment schedule count only their past-due installments. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "overdue_money": MoneyValue;
};
export type CustomerReceivableBalancePreviousAttributes = {
    /**
     * ISO 4217 currency code. anyOf[1] (Value): string. ISO 4217 currency code. minLength: 3.
     * maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". anyOf[2] (Value): null.
     */
    "currency"?: ((string) | (null));
    /**
     * Total still owed across the customer's invoices in this currency: invoice totals minus
     * payments applied and balance reductions. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Part of the outstanding amount that is past its due date at `observed_at`. Invoices with a
     * payment schedule count only their past-due installments. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "overdue_money"?: ((MoneyValuePreviousAttributes) | (null));
};
/** A customer's receivable balances by currency and when they were observed. */
export type CustomerReceivables = {
    /**
     * One balance per currency in which the customer has an outstanding or overdue amount. Empty
     * when the customer owes nothing. [] (Value): {@link CustomerReceivableBalance}. A customer's
     * outstanding and overdue amounts in one currency.
     */
    "balances": Array<CustomerReceivableBalance>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "observed_at": string;
};
export type CustomerReceivablesPreviousAttributes = {
    /**
     * One balance per currency in which the customer has an outstanding or overdue amount. Empty
     * when the customer owes nothing. anyOf[1] (Value): Array of {@link
     * CustomerReceivableBalancePreviousAttributes}. One balance per currency in which the customer
     * has an outstanding or overdue amount. Empty when the customer owes nothing. anyOf[1][]
     * (Value): {@link CustomerReceivableBalancePreviousAttributes}. anyOf[2] (Value): null.
     */
    "balances"?: ((Array<CustomerReceivableBalancePreviousAttributes>) | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "observed_at"?: ((string) | (null));
};
/** A response containing `Customer` data. */
export type CustomerResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A merchant's customer
     * profile.
     */
    "data": Customer;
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
 * A credential for the /v1/me routes that acts as one customer. By default it can read and change
 * the customer's account and commerce data, including saved payment methods and account deletion
 * requests. Explicit capabilities or access-link resource grants narrow that authority.
 */
export type CustomerSession = {
    /**
     * Granted operation capabilities. Default sessions report the full capability catalog. Refresh
     * never widens an explicit grant. [] (Value): string.
     */
    "capabilities": Array<string>;
    /** When the session was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** ID of the customer the session acts as. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id": string;
    /**
     * ID of this session. Use it to tell sessions apart; it is not a credential. Example:
     * "cses_01KEZF7C00FBVRP25FZTW7KWZV".
     */
    "customer_session_id": string;
    /**
     * When the current secret stops authenticating account calls. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string;
    /** When the refresh token expires. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "refresh_token_expires_at": string;
    /**
     * When the session was first revoked. Present exactly when status is revoked. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "revoked_at"?: string;
    /**
     * active means the session can be refreshed and its secret works until expires_at; revoked
     * means none of its credentials work. Value enum: "active", "revoked".
     */
    "status": "active" | "revoked" | (string & {});
    /**
     * Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains
     * revoke for active and revoked sessions because repeating a revocation succeeds. [] enum:
     * "revoke". [] (Value): string. Value enum: "revoke".
     */
    "supported_actions": Array<"revoke" | (string & {})>;
};
/** A customer session's state without its authentication credentials. */
export type CustomerSessionResponse = {
    /**
     * The customer session, including its status and credential expiry times. A credential for the
     * /v1/me routes that acts as one customer. By default it can read and change the customer's
     * account and commerce data, including saved payment methods and account deletion requests.
     * Explicit capabilities or access-link resource grants narrow that authority.
     */
    "data": CustomerSession;
    /**
     * Metadata about this response, including idempotency replay and warnings when present.
     * Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent
     * request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * ID of this API request. Include it when asking Flint to investigate the response. maxLength:
     * 128. pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * A customer session with its `secret` and `refresh_token`, returned only when the session is
 * created or refreshed. A credential for the /v1/me routes that acts as one customer. By default
 * it can read and change the customer's account and commerce data, including saved payment methods
 * and account deletion requests. Explicit capabilities or access-link resource grants narrow that
 * authority.
 */
export type CustomerSessionWithSecret = (Exclude<CustomerSession & object, readonly unknown[]>)
    & ({
    /**
     * Single-use refresh token. Returned only on create and refresh; retry rotation with the same
     * Idempotency-Key. Returned only to the credential that created it, and omitted when another
     * credential replays the request.
     */
    "refresh_token"?: string;
    /**
     * Current server-held customer session secret. Returned only on create and refresh. Returned
     * only to the credential that created it, and omitted when another credential replays the
     * request.
     */
    "secret"?: string;
});
/** A response containing `CustomerSessionWithSecret` data. */
export type CustomerSessionWithSecretResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A customer session with
     * its `secret` and `refresh_token`, returned only when the session is created or refreshed. A
     * credential for the /v1/me routes that acts as one customer. By default it can read and
     * change the customer's account and commerce data, including saved payment methods and account
     * deletion requests. Explicit capabilities or access-link resource grants narrow that
     * authority.
     */
    "data": CustomerSessionWithSecret;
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
export type CustomerSessionsCreateParams = (InputValue<CreateCustomerSessionRequestInput>);
export type CustomerSessionsRefreshParams = (InputValue<RefreshCustomerSessionRequestInput>);
/**
 * The result of revoking a customer's sessions: the customer ID and how many sessions were
 * revoked.
 */
export type CustomerSessionsRevocation = {
    /**
     * ID of the customer whose sessions were revoked. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Number of sessions this call revoked. Sessions that were already revoked are not counted.
     * Format: int64.
     */
    "revoked_count": number;
};
/** A response containing `CustomerSessionsRevocation` data. */
export type CustomerSessionsRevocationResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The result of revoking a
     * customer's sessions: the customer ID and how many sessions were revoked.
     */
    "data": CustomerSessionsRevocation;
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
export type CustomerSessionsRevokeParams = {};
/**
 * Nested child of a customer, bounded to 100 unarchived records per customer. Archives remain
 * retrievable by ID and through the archived status filter. Expired and archived records cannot be
 * edited. An active record applies to the customer's sales whose taxable destination its coverage
 * contains, within its date range, and is snapshotted on each exempt sale. Saving one doesn't
 * change the customer's blanket tax_exempt flag, which still takes precedence.
 */
export type CustomerTaxExemption = {
    /**
     * Merchant's exemption certificate number. Null when none is recorded. minLength: 1.
     * maxLength: 255.
     */
    "certificate_number": string | null;
    /**
     * Replaced as a whole: send every field you want to keep. Replaced as a whole: send every
     * field you want to keep. Covers all US states or an explicit list of US states and DC.
     */
    "coverage": CustomerTaxExemptionCoverage;
    /** When the exemption was recorded. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The customer that owns this nested child for its lifetime. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Flint customer tax exemption ID, prefixed ctex_. Example: "ctex_01KEZF7C009N0YTK0NMWP1XZPW".
     */
    "customer_tax_exemption_id": string;
    /**
     * Explanation of the exemption. Required for other. Null when none is recorded. minLength: 1.
     * maxLength: 500.
     */
    "description": string | null;
    /**
     * Last day of the exemption, inclusive, in YYYY-MM-DD format. Null when the exemption has no
     * end date. Format: date. Example: "2026-08-02".
     */
    "end_date": string | null;
    /**
     * Merchant-only reference to the supporting document. Never shown to buyers or printed on
     * buyer documents. Null when none is recorded. minLength: 1. maxLength: 1024.
     */
    "evidence_reference": string | null;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and
     * are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps
     * written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /**
     * Exemption reason. Other requires a description. Value enum: "federal_government",
     * "state_or_local_government", "tribal_government", "foreign_diplomat",
     * "charitable_organization", "religious_organization", "educational_organization", "resale",
     * "agricultural_production", "industrial_production", "direct_pay_permit", "direct_mail",
     * "other".
     */
    "reason": "federal_government"
        | "state_or_local_government"
        | "tribal_government"
        | "foreign_diplomat"
        | "charitable_organization"
        | "religious_organization"
        | "educational_organization"
        | "resale"
        | "agricultural_production"
        | "industrial_production"
        | "direct_pay_permit"
        | "direct_mail"
        | "other"
        | (string & {});
    /**
     * First day of the exemption, inclusive, in YYYY-MM-DD format. May be up to 365 days in the
     * future. Format: date. Example: "2026-08-02".
     */
    "start_date": string;
    /**
     * Derived from dates in the merchant timezone, using UTC when unset. DELETE archives the
     * record. Value enum: "scheduled", "active", "expired", "archived".
     */
    "status": "scheduled" | "active" | "expired" | "archived" | (string & {});
    /** When the exemption last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current resource version. Date-derived status changes do not advance it. Format: uint64.
     * minimum: 1.
     */
    "version": number;
};
/**
 * Replaced as a whole: send every field you want to keep. Covers all US states or an explicit list
 * of US states and DC.
 */
export type CustomerTaxExemptionCoverage = ({
    /**
     * Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country
     * codes. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Example: "US". Value enum: "US".
     */
    "country": "US" | (string & {});
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. minItems: 1.
     * maxItems: 60. uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE",
     * "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI",
     * "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR",
     * "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". [] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "states"?: Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY"
        | (string & {})>;
    /** Choose all_states or states explicitly. Value enum: "all_states", "states". */
    "type": "all_states" | "states" | (string & {});
})
    & ((Exclude<CustomerTaxExemptionCoverageAllStates & object, readonly unknown[]>)
    | (Exclude<CustomerTaxExemptionCoverageStates & object, readonly unknown[]>)
    | (Record<string, unknown>));
/**
 * Replaced as a whole: send every field you want to keep. Covers all US states or an explicit list
 * of US states and DC.
 */
export type CustomerTaxExemptionCoverageAllStates = ({
    /**
     * Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country
     * codes. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Example: "US". Value enum: "US".
     */
    "country": "US" | (string & {});
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. minItems: 1.
     * maxItems: 60. uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE",
     * "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI",
     * "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR",
     * "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". [] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "states"?: Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY"
        | (string & {})>;
    /** Choose all_states or states explicitly. Value enum: "all_states". */
    "type": "all_states" | (string & {});
})
    & (({
    /** Value enum: "all_states". */
    "type"?: "all_states" | (string & {});
}));
export type CustomerTaxExemptionCoverageAllStatesPreviousAttributes = ({
    /**
     * Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country
     * codes. Value enum: "US". anyOf[1] (Value): string. Country covered by this exemption. Only
     * US is accepted. Uses ISO 3166-1 alpha-2 country codes. minLength: 2. maxLength: 2. pattern:
     * ^[A-Z]{2}$. Example: "US". Value enum: "US". anyOf[2] (Value): null.
     */
    "country"?: (("US" | (string & {})) | (null));
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. [] enum:
     * "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID", "IL", "IN",
     * "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH",
     * "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT",
     * "VT", "VA", "WA", "WV", "WI", "WY". anyOf[1] (Value): Array of string. US postal state codes
     * or DC. Required for states and forbidden for all_states. minItems: 1. maxItems: 60.
     * uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL",
     * "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS",
     * "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI",
     * "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". anyOf[1][] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". anyOf[2] (Value): null.
     */
    "states"?: ((Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY"
        | (string & {})>)
        | (null));
    /**
     * Choose all_states or states explicitly. Value enum: "all_states". anyOf[1] (Value): string.
     * Choose all_states or states explicitly. Value enum: "all_states". anyOf[2] (Value): null.
     */
    "type"?: (("all_states" | (string & {})) | (null));
})
    & ({
    /**
     * Value enum: "all_states". anyOf[1] (Value): string. Value enum: "all_states". anyOf[2]
     * (Value): null.
     */
    "type"?: (("all_states" | (string & {})) | (null));
});
/**
 * Replaced as a whole: send every field you want to keep. Covers all US states or an explicit list
 * of US states and DC.
 */
export type CustomerTaxExemptionCoverageAllStatesRequestInput = ({
    /**
     * Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country
     * codes. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Value enum: "US".
     */
    "country": "US";
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. minItems: 1.
     * maxItems: 60. uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE",
     * "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI",
     * "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR",
     * "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". [] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "states"?: Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY">;
    /** Choose all_states or states explicitly. Value enum: "all_states". */
    "type": "all_states";
})
    & (({
    /** Value enum: "all_states". */
    "type"?: "all_states";
}) & ({
    "states"?: never;
}));
export type CustomerTaxExemptionCoveragePreviousAttributes = ({
    /**
     * Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country
     * codes. Value enum: "US". anyOf[1] (Value): string. Country covered by this exemption. Only
     * US is accepted. Uses ISO 3166-1 alpha-2 country codes. minLength: 2. maxLength: 2. pattern:
     * ^[A-Z]{2}$. Example: "US". Value enum: "US". anyOf[2] (Value): null.
     */
    "country"?: (("US" | (string & {})) | (null));
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. [] enum:
     * "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID", "IL", "IN",
     * "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH",
     * "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT",
     * "VT", "VA", "WA", "WV", "WI", "WY". anyOf[1] (Value): Array of string. US postal state codes
     * or DC. Required for states and forbidden for all_states. minItems: 1. maxItems: 60.
     * uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL",
     * "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS",
     * "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI",
     * "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". anyOf[1][] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". anyOf[2] (Value): null.
     */
    "states"?: ((Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY"
        | (string & {})>)
        | (null));
    /**
     * Choose all_states or states explicitly. Value enum: "all_states", "states". anyOf[1]
     * (Value): string. Choose all_states or states explicitly. Value enum: "all_states", "states".
     * anyOf[2] (Value): null.
     */
    "type"?: (("all_states" | "states" | (string & {})) | (null));
})
    & (((Exclude<CustomerTaxExemptionCoverageAllStatesPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<CustomerTaxExemptionCoverageStatesPreviousAttributes & object, readonly unknown[]>)
    | (Record<string, unknown>)));
/**
 * Replaced as a whole: send every field you want to keep. Covers all US states or an explicit list
 * of US states and DC.
 */
export type CustomerTaxExemptionCoverageRequestInput = ({
    /**
     * Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country
     * codes. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Value enum: "US".
     */
    "country": "US";
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. minItems: 1.
     * maxItems: 60. uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE",
     * "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI",
     * "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR",
     * "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". [] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "states"?: Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY">;
    /** Choose all_states or states explicitly. Value enum: "all_states", "states". */
    "type": "all_states" | "states";
})
    & ((Exclude<CustomerTaxExemptionCoverageAllStatesRequestInput & object, readonly unknown[]>)
    | (Exclude<CustomerTaxExemptionCoverageStatesRequestInput & object, readonly unknown[]>));
/**
 * Replaced as a whole: send every field you want to keep. Covers all US states or an explicit list
 * of US states and DC.
 */
export type CustomerTaxExemptionCoverageStates = ({
    /**
     * Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country
     * codes. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Example: "US". Value enum: "US".
     */
    "country": "US" | (string & {});
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. minItems: 1.
     * maxItems: 60. uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE",
     * "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI",
     * "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR",
     * "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". [] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "states": Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY"
        | (string & {})>;
    /** Choose all_states or states explicitly. Value enum: "states". */
    "type": "states" | (string & {});
})
    & ({
    /** Value enum: "states". */
    "type"?: "states" | (string & {});
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. minItems: 1.
     * maxItems: 60. uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE",
     * "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI",
     * "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR",
     * "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". [] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "states": Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY"
        | (string & {})>;
});
export type CustomerTaxExemptionCoverageStatesPreviousAttributes = ({
    /**
     * Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country
     * codes. Value enum: "US". anyOf[1] (Value): string. Country covered by this exemption. Only
     * US is accepted. Uses ISO 3166-1 alpha-2 country codes. minLength: 2. maxLength: 2. pattern:
     * ^[A-Z]{2}$. Example: "US". Value enum: "US". anyOf[2] (Value): null.
     */
    "country"?: (("US" | (string & {})) | (null));
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. [] enum:
     * "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID", "IL", "IN",
     * "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH",
     * "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT",
     * "VT", "VA", "WA", "WV", "WI", "WY". anyOf[1] (Value): Array of string. US postal state codes
     * or DC. Required for states and forbidden for all_states. minItems: 1. maxItems: 60.
     * uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL",
     * "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS",
     * "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI",
     * "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". anyOf[1][] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". anyOf[2] (Value): null.
     */
    "states"?: ((Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY"
        | (string & {})>)
        | (null));
    /**
     * Choose all_states or states explicitly. Value enum: "states". anyOf[1] (Value): string.
     * Choose all_states or states explicitly. Value enum: "states". anyOf[2] (Value): null.
     */
    "type"?: (("states" | (string & {})) | (null));
})
    & ({
    /**
     * Value enum: "states". anyOf[1] (Value): string. Value enum: "states". anyOf[2] (Value):
     * null.
     */
    "type"?: (("states" | (string & {})) | (null));
});
/**
 * Replaced as a whole: send every field you want to keep. Covers all US states or an explicit list
 * of US states and DC.
 */
export type CustomerTaxExemptionCoverageStatesRequestInput = ({
    /**
     * Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country
     * codes. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Value enum: "US".
     */
    "country": "US";
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. minItems: 1.
     * maxItems: 60. uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE",
     * "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI",
     * "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR",
     * "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". [] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "states": Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY">;
    /** Choose all_states or states explicitly. Value enum: "states". */
    "type": "states";
})
    & ({
    /** Value enum: "states". */
    "type"?: "states";
    /**
     * US postal state codes or DC. Required for states and forbidden for all_states. minItems: 1.
     * maxItems: 60. uniqueItems: true. [] enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE",
     * "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI",
     * "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR",
     * "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY". [] (Value):
     * string. Value enum: "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI",
     * "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
     * "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
     * "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "states": Array<"AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DE"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "MT"
        | "NE"
        | "NV"
        | "NH"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "OR"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY">;
});
/** A page of `CustomerTaxExemption` objects. */
export type CustomerTaxExemptionListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * CustomerTaxExemption}. Nested child of a customer, bounded to 100 unarchived records per
     * customer. Archives remain retrievable by ID and through the archived status filter. Expired
     * and archived records cannot be edited. An active record applies to the customer's sales
     * whose taxable destination its coverage contains, within its date range, and is snapshotted
     * on each exempt sale. Saving one doesn't change the customer's blanket tax_exempt flag, which
     * still takes precedence.
     */
    "data": Array<CustomerTaxExemption>;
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
/** A response containing `CustomerTaxExemption` data. */
export type CustomerTaxExemptionResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Nested child of a
     * customer, bounded to 100 unarchived records per customer. Archives remain retrievable by ID
     * and through the archived status filter. Expired and archived records cannot be edited. An
     * active record applies to the customer's sales whose taxable destination its coverage
     * contains, within its date range, and is snapshotted on each exempt sale. Saving one doesn't
     * change the customer's blanket tax_exempt flag, which still takes precedence.
     */
    "data": CustomerTaxExemption;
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
 * A copy of one of the customer's `tax_identity.tax_ids`. Frozen once the order is paid;
 * recalculating tax before payment reads the customer again.
 */
export type CustomerTaxID = {
    /**
     * Country of the tax ID, as entered on the customer. Greek VAT IDs may use EL. minLength: 2.
     * maxLength: 2. pattern: ^[A-Z]{2}$. Example: "US".
     */
    "country": string;
    /** Type of the tax ID, as entered on the customer. */
    "identifier_type": string;
    /** Region of the tax ID. `null` when the tax ID has no region. */
    "region": string | null;
    /** The tax ID. */
    "value": string;
};
export type CustomerTaxIDPreviousAttributes = {
    /**
     * Country of the tax ID, as entered on the customer. Greek VAT IDs may use EL. anyOf[1]
     * (Value): string. Country of the tax ID, as entered on the customer. Greek VAT IDs may use
     * EL. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Example: "US". anyOf[2] (Value): null.
     */
    "country"?: ((string) | (null));
    /**
     * Type of the tax ID, as entered on the customer. anyOf[1] (Value): string. Type of the tax
     * ID, as entered on the customer. anyOf[2] (Value): null.
     */
    "identifier_type"?: ((string) | (null));
    /**
     * Region of the tax ID. `null` when the tax ID has no region. anyOf[1] (Value): string. Region
     * of the tax ID. `null` when the tax ID has no region. anyOf[2] (Value): null.
     */
    "region"?: ((string) | (null));
    /** The tax ID. anyOf[1] (Value): string. The tax ID. anyOf[2] (Value): null. */
    "value"?: ((string) | (null));
};
export type CustomerUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "billing_address": ((Address) | (null));
            "created_at": string;
            "customer_id": string;
            "customer_since_at"?: string | null;
            "default_invoice_payment_term_id"?: string;
            "default_payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
            "default_payment_method_id": string | null;
            "email": string | null;
            "external_reference_id": string | null;
            "internal_note": string | null;
            "is_merchant_verified"?: boolean;
            "marketing_consent"?: MarketingConsent;
            "merchant_id": string;
            "metadata"?: MetadataMap;
            "name": string | null;
            "on_account"?: CustomerOnAccount;
            "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
            "phone": string | null;
            "price_list_id": string | null;
            "purchases"?: CustomerPurchases;
            "receivables"?: CustomerReceivables;
            "segment": string | null;
            "shipping_address": ((Address) | (null));
            "status": "active" | "deletion_processing" | "deleted" | (string & {});
            "tax_exempt"?: boolean;
            "tax_identity": ((TaxIdentity) | (null));
            "test_clock_id"?: string;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_address"?: ((AddressPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "customer_since_at"?: ((string) | (null));
            "default_invoice_payment_term_id"?: ((string) | (null));
            "default_payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "default_payment_method_id"?: ((string) | (null));
            "email"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "internal_note"?: ((string) | (null));
            "is_merchant_verified"?: ((boolean) | (null));
            "marketing_consent"?: ((MarketingConsentPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "on_account"?: ((CustomerOnAccountPreviousAttributes) | (null));
            "origin"?: (("flint" | "provider_dashboard" | "imported" | (string & {})) | (null));
            "phone"?: ((string) | (null));
            "price_list_id"?: ((string) | (null));
            "purchases"?: ((CustomerPurchasesPreviousAttributes) | (null));
            "receivables"?: ((CustomerReceivablesPreviousAttributes) | (null));
            "segment"?: ((string) | (null));
            "shipping_address"?: ((AddressPreviousAttributes) | (null));
            "status"?: (("active" | "deletion_processing" | "deleted" | (string & {})) | (null));
            "tax_exempt"?: ((boolean) | (null));
            "tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "test_clock_id"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "customer.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "billing_address": ((Address) | (null));
            "created_at": string;
            "customer_id": string;
            "customer_since_at"?: string | null;
            "default_invoice_payment_term_id"?: string;
            "default_payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
            "default_payment_method_id": string | null;
            "email": string | null;
            "external_reference_id": string | null;
            "internal_note": string | null;
            "is_merchant_verified"?: boolean;
            "marketing_consent"?: MarketingConsent;
            "merchant_id": string;
            "metadata"?: MetadataMap;
            "name": string | null;
            "on_account"?: CustomerOnAccount;
            "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
            "phone": string | null;
            "price_list_id": string | null;
            "purchases"?: CustomerPurchases;
            "receivables"?: CustomerReceivables;
            "segment": string | null;
            "shipping_address": ((Address) | (null));
            "status": "active" | "deletion_processing" | "deleted" | (string & {});
            "tax_exempt"?: boolean;
            "tax_identity": ((TaxIdentity) | (null));
            "test_clock_id"?: string;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_address"?: ((AddressPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer_id"?: ((string) | (null));
            "customer_since_at"?: ((string) | (null));
            "default_invoice_payment_term_id"?: ((string) | (null));
            "default_payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "default_payment_method_id"?: ((string) | (null));
            "email"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "internal_note"?: ((string) | (null));
            "is_merchant_verified"?: ((boolean) | (null));
            "marketing_consent"?: ((MarketingConsentPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "on_account"?: ((CustomerOnAccountPreviousAttributes) | (null));
            "origin"?: (("flint" | "provider_dashboard" | "imported" | (string & {})) | (null));
            "phone"?: ((string) | (null));
            "price_list_id"?: ((string) | (null));
            "purchases"?: ((CustomerPurchasesPreviousAttributes) | (null));
            "receivables"?: ((CustomerReceivablesPreviousAttributes) | (null));
            "segment"?: ((string) | (null));
            "shipping_address"?: ((AddressPreviousAttributes) | (null));
            "status"?: (("active" | "deletion_processing" | "deleted" | (string & {})) | (null));
            "tax_exempt"?: ((boolean) | (null));
            "tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "test_clock_id"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "customer.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "customer.updated";
});
/**
 * The `customer.updated` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type CustomerUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.billing_address (Required): {@link Address} or null. The
     * customer's default billing address: a copy of the address of the saved address marked
     * is_default_billing. Read-only; change it through /v1/customers/{customer_id}/addresses.
     * Flint taxes orders with no other tax location at this address. `null` when no saved address
     * is the billing default. object.billing_address.anyOf[1] (Value): {@link Address}. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     * object.billing_address.anyOf[2] (Value): null. object.created_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id
     * (Required): string. Unique identifier for this customer, prefixed `cus_`. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.customer_since_at (Optional): string or null. When
     * this person became your customer. Null when unset. Available on merchant responses. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.default_invoice_payment_term_id
     * (Optional): string. ID of the invoice payment term that applies to this customer's invoices
     * created with `payment_due.type` set to `customer_default`. Absent when none is set. Example:
     * "ipt_01KEZF7C0064N1V301BBMQ37R4". object.default_payment_method (Optional): {@link
     * ExpandedPaymentMethodSummary} or null. Present only when `expand` includes
     * `default_payment_method`; `null` when expanded and there is no related payment method.
     * object.default_payment_method.anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A
     * payment method's summary fields, including type, status, and card details, returned when the
     * payment method is expanded. object.default_payment_method.anyOf[2] (Value): null.
     * object.default_payment_method_id (Required): string or null. ID of the customer's default
     * off-session payment method. Existing subscriptions keep their own payment_method_id when the
     * default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * object.email (Required): string or null. Customer email. `null` when the customer has none.
     * Unique among the environment's customers. object.external_reference_id (Required): string or
     * null. Caller-owned identifier for this customer in an external system. `null` when none is
     * set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
     * "warehouse-1842". object.internal_note (Required): string or null. Internal note about this
     * customer. `null` when none is set. Not returned to customer sessions.
     * object.is_merchant_verified (Optional): boolean. Flag you set on the customer, for example
     * after checking ID in store. Promotion and delivery rules can match it. Flint does not set
     * it; it is unrelated to customer verifications, which prove a buyer controls an email
     * address. object.marketing_consent (Optional): {@link MarketingConsent}. Current consent to
     * receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal
     * retains the grant evidence. The buyer's recorded consent to receive marketing email at a
     * specific address. object.merchant_id (Required): string. ID of the merchant this resource
     * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.metadata (Optional): {@link
     * MetadataMap}. Stored caller-owned key-value data. See `MetadataInput` for key, value, and
     * size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are
     * reserved for Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string or null. Customer name. `null` when none is set. object.on_account
     * (Optional): {@link CustomerOnAccount}. The customer’s approval and credit limit for orders
     * placed on account. The customer's on-account approval and credit limit. object.origin
     * (Optional): string. `flint` for a customer created in Flint, or `imported` for a customer
     * imported from your payment provider account. Value enum: "flint", "provider_dashboard",
     * "imported". object.phone (Required): string or null. Customer phone number. `null` when none
     * is set. object.price_list_id (Required): string or null. ID of the customer's direct
     * wholesale price list. `null` when none is set. An inactive list can be assigned but does not
     * apply. Not returned to customer sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "prl_01KEZF7C00EH39P59GN3XMGS2Q". object.purchases (Optional): {@link CustomerPurchases}.
     * Paid order counts, most recent purchase, and settlement totals computed when read. Present
     * when expand includes purchases. A customer’s paid order activity and settlement totals,
     * computed when read. object.receivables (Optional): {@link CustomerReceivables}. What this
     * customer owes you on invoices: the outstanding and overdue amounts, one balance per
     * currency. Present only when `expand` includes `receivables`. A customer's receivable
     * balances by currency and when they were observed. object.segment (Required): string or null.
     * Free-form label you assign, such as wholesale, so promotion and delivery rules can match
     * groups of customers. It is not an ID; Flint does not check it against any resource. `null`
     * when none is set. Not returned to customer sessions. object.shipping_address (Required):
     * {@link Address} or null. The customer's default shipping address: a copy of the address of
     * the saved address marked is_default_shipping. Read-only; change it through
     * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved address is
     * the shipping default. object.shipping_address.anyOf[1] (Value): {@link Address}. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     * object.shipping_address.anyOf[2] (Value): null. object.status (Required): string. Where the
     * customer is in the deletion lifecycle. Value enum: "active", "deletion_processing",
     * "deleted". object.tax_exempt (Optional): boolean. Whether Flint treats this customer as
     * exempt from tax on their orders, so it skips tax calculation for them. Not returned to
     * customer sessions. object.tax_identity (Required): {@link TaxIdentity} or null. Legal name,
     * registered address and tax IDs printed on this customer's invoices and credit notes. `null`
     * when none is set. Always `null` for customer sessions. object.tax_identity.anyOf[1] (Value):
     * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit
     * notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU,
     * GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do
     * not change tax treatment. Tax IDs are an owned collection in display order; replacing the
     * array requires the parent's expected_version. Existing entries retain their document_tax_id;
     * omit an entry to remove it, or omit its ID to add one. object.tax_identity.anyOf[2] (Value):
     * null. object.test_clock_id (Optional): string. ID of the test clock the customer was created
     * on. The customer and its subscriptions read the clock's `frozen_at` as the current time.
     * Present only for customers created on a test clock. Not returned to customer sessions.
     * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current version of this resource's owned state. Send it as `expected_version` when
     * changing the resource to reject a stale write. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.billing_address (Optional): {@link AddressPreviousAttributes} or null.
     * The customer's default billing address: a copy of the address of the saved address marked
     * is_default_billing. Read-only; change it through /v1/customers/{customer_id}/addresses.
     * Flint taxes orders with no other tax location at this address. `null` when no saved address
     * is the billing default. previous_attributes.billing_address.anyOf[1] (Value): {@link
     * AddressPreviousAttributes}. previous_attributes.billing_address.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Unique identifier for this
     * customer, prefixed `cus_`. previous_attributes.customer_id.anyOf[1] (Value): string. Unique
     * identifier for this customer, prefixed `cus_`. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.customer_since_at (Optional): string or null. When this person became
     * your customer. Null when unset. Available on merchant responses.
     * previous_attributes.customer_since_at.anyOf[1] (Value): string. When this person became your
     * customer. Null when unset. Available on merchant responses. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.customer_since_at.anyOf[2] (Value): null.
     * previous_attributes.default_invoice_payment_term_id (Optional): string or null. ID of the
     * invoice payment term that applies to this customer's invoices created with
     * `payment_due.type` set to `customer_default`. Absent when none is set.
     * previous_attributes.default_invoice_payment_term_id.anyOf[1] (Value): string. ID of the
     * invoice payment term that applies to this customer's invoices created with
     * `payment_due.type` set to `customer_default`. Absent when none is set. Example:
     * "ipt_01KEZF7C0064N1V301BBMQ37R4".
     * previous_attributes.default_invoice_payment_term_id.anyOf[2] (Value): null.
     * previous_attributes.default_payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `default_payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.default_payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}.
     * previous_attributes.default_payment_method.anyOf[2] (Value): null.
     * previous_attributes.default_payment_method_id (Optional): string or null. ID of the
     * customer's default off-session payment method. Existing subscriptions keep their own
     * payment_method_id when the default changes. `null` when none is set.
     * previous_attributes.default_payment_method_id.anyOf[1] (Value): string. ID of the customer's
     * default off-session payment method. Existing subscriptions keep their own payment_method_id
     * when the default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.default_payment_method_id.anyOf[2] (Value): null.
     * previous_attributes.email (Optional): string or null. Customer email. `null` when the
     * customer has none. Unique among the environment's customers.
     * previous_attributes.email.anyOf[1] (Value): string. Customer email. `null` when the customer
     * has none. Unique among the environment's customers. previous_attributes.email.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this customer in an external system. `null` when none is set.
     * Not returned to customer sessions. previous_attributes.external_reference_id.anyOf[1]
     * (Value): string. Caller-owned identifier for this customer in an external system. `null`
     * when none is set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
     * "warehouse-1842". previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. Internal note about this
     * customer. `null` when none is set. Not returned to customer sessions.
     * previous_attributes.internal_note.anyOf[1] (Value): string. Internal note about this
     * customer. `null` when none is set. Not returned to customer sessions.
     * previous_attributes.internal_note.anyOf[2] (Value): null.
     * previous_attributes.is_merchant_verified (Optional): boolean or null. Flag you set on the
     * customer, for example after checking ID in store. Promotion and delivery rules can match it.
     * Flint does not set it; it is unrelated to customer verifications, which prove a buyer
     * controls an email address. previous_attributes.is_merchant_verified.anyOf[1] (Value):
     * boolean. Flag you set on the customer, for example after checking ID in store. Promotion and
     * delivery rules can match it. Flint does not set it; it is unrelated to customer
     * verifications, which prove a buyer controls an email address.
     * previous_attributes.is_merchant_verified.anyOf[2] (Value): null.
     * previous_attributes.marketing_consent (Optional): {@link MarketingConsentPreviousAttributes}
     * or null. Current consent to receive the merchant’s marketing email. Absent until a grant is
     * recorded. A withdrawal retains the grant evidence.
     * previous_attributes.marketing_consent.anyOf[1] (Value): {@link
     * MarketingConsentPreviousAttributes}. previous_attributes.marketing_consent.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Customer name. `null` when none is set.
     * previous_attributes.name.anyOf[1] (Value): string. Customer name. `null` when none is set.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.on_account (Optional):
     * {@link CustomerOnAccountPreviousAttributes} or null. The customer’s approval and credit
     * limit for orders placed on account. previous_attributes.on_account.anyOf[1] (Value): {@link
     * CustomerOnAccountPreviousAttributes}. previous_attributes.on_account.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. `flint` for a customer created in
     * Flint, or `imported` for a customer imported from your payment provider account. Value enum:
     * "flint", "provider_dashboard", "imported". previous_attributes.origin.anyOf[1] (Value):
     * string. `flint` for a customer created in Flint, or `imported` for a customer imported from
     * your payment provider account. Value enum: "flint", "provider_dashboard", "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.phone (Optional):
     * string or null. Customer phone number. `null` when none is set.
     * previous_attributes.phone.anyOf[1] (Value): string. Customer phone number. `null` when none
     * is set. previous_attributes.phone.anyOf[2] (Value): null. previous_attributes.price_list_id
     * (Optional): string or null. ID of the customer's direct wholesale price list. `null` when
     * none is set. An inactive list can be assigned but does not apply. Not returned to customer
     * sessions. previous_attributes.price_list_id.anyOf[1] (Value): string. ID of the customer's
     * direct wholesale price list. `null` when none is set. An inactive list can be assigned but
     * does not apply. Not returned to customer sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$.
     * Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q". previous_attributes.price_list_id.anyOf[2]
     * (Value): null. previous_attributes.purchases (Optional): {@link
     * CustomerPurchasesPreviousAttributes} or null. Paid order counts, most recent purchase, and
     * settlement totals computed when read. Present when expand includes purchases.
     * previous_attributes.purchases.anyOf[1] (Value): {@link CustomerPurchasesPreviousAttributes}.
     * previous_attributes.purchases.anyOf[2] (Value): null. previous_attributes.receivables
     * (Optional): {@link CustomerReceivablesPreviousAttributes} or null. What this customer owes
     * you on invoices: the outstanding and overdue amounts, one balance per currency. Present only
     * when `expand` includes `receivables`. previous_attributes.receivables.anyOf[1] (Value):
     * {@link CustomerReceivablesPreviousAttributes}. previous_attributes.receivables.anyOf[2]
     * (Value): null. previous_attributes.segment (Optional): string or null. Free-form label you
     * assign, such as wholesale, so promotion and delivery rules can match groups of customers. It
     * is not an ID; Flint does not check it against any resource. `null` when none is set. Not
     * returned to customer sessions. previous_attributes.segment.anyOf[1] (Value): string.
     * Free-form label you assign, such as wholesale, so promotion and delivery rules can match
     * groups of customers. It is not an ID; Flint does not check it against any resource. `null`
     * when none is set. Not returned to customer sessions. previous_attributes.segment.anyOf[2]
     * (Value): null. previous_attributes.shipping_address (Optional): {@link
     * AddressPreviousAttributes} or null. The customer's default shipping address: a copy of the
     * address of the saved address marked is_default_shipping. Read-only; change it through
     * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved address is
     * the shipping default. previous_attributes.shipping_address.anyOf[1] (Value): {@link
     * AddressPreviousAttributes}. previous_attributes.shipping_address.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where the customer is in the deletion
     * lifecycle. Value enum: "active", "deletion_processing", "deleted".
     * previous_attributes.status.anyOf[1] (Value): string. Where the customer is in the deletion
     * lifecycle. Value enum: "active", "deletion_processing", "deleted".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.tax_exempt
     * (Optional): boolean or null. Whether Flint treats this customer as exempt from tax on their
     * orders, so it skips tax calculation for them. Not returned to customer sessions.
     * previous_attributes.tax_exempt.anyOf[1] (Value): boolean. Whether Flint treats this customer
     * as exempt from tax on their orders, so it skips tax calculation for them. Not returned to
     * customer sessions. previous_attributes.tax_exempt.anyOf[2] (Value): null.
     * previous_attributes.tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null.
     * Legal name, registered address and tax IDs printed on this customer's invoices and credit
     * notes. `null` when none is set. Always `null` for customer sessions.
     * previous_attributes.tax_identity.anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}.
     * previous_attributes.tax_identity.anyOf[2] (Value): null. previous_attributes.test_clock_id
     * (Optional): string or null. ID of the test clock the customer was created on. The customer
     * and its subscriptions read the clock's `frozen_at` as the current time. Present only for
     * customers created on a test clock. Not returned to customer sessions.
     * previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the test clock the
     * customer was created on. The customer and its subscriptions read the clock's `frozen_at` as
     * the current time. Present only for customers created on a test clock. Not returned to
     * customer sessions. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.updated_at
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
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * billing_address (Required): {@link Address} or null. The customer's default billing
         * address: a copy of the address of the saved address marked is_default_billing.
         * Read-only; change it through /v1/customers/{customer_id}/addresses. Flint taxes orders
         * with no other tax location at this address. `null` when no saved address is the billing
         * default. billing_address.anyOf[1] (Value): {@link Address}. A postal address. Every
         * address has country. Addresses Flint checked as complete (customer and saved addresses,
         * merchant, location, invoice, order delivery destination, tax identity, fulfillment
         * recipient and pickup addresses) always have line1 and city, and US ones always have
         * state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
         * locations hold only what was provided, such as postal_code and country.
         * billing_address.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer_id (Required):
         * string. Unique identifier for this customer, prefixed `cus_`. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_since_at (Optional): string or null. When
         * this person became your customer. Null when unset. Available on merchant responses.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". default_invoice_payment_term_id
         * (Optional): string. ID of the invoice payment term that applies to this customer's
         * invoices created with `payment_due.type` set to `customer_default`. Absent when none is
         * set. Example: "ipt_01KEZF7C0064N1V301BBMQ37R4". default_payment_method (Optional):
         * {@link ExpandedPaymentMethodSummary} or null. Present only when `expand` includes
         * `default_payment_method`; `null` when expanded and there is no related payment method.
         * default_payment_method.anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A payment
         * method's summary fields, including type, status, and card details, returned when the
         * payment method is expanded. default_payment_method.anyOf[2] (Value): null.
         * default_payment_method_id (Required): string or null. ID of the customer's default
         * off-session payment method. Existing subscriptions keep their own payment_method_id when
         * the default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * email (Required): string or null. Customer email. `null` when the customer has none.
         * Unique among the environment's customers. external_reference_id (Required): string or
         * null. Caller-owned identifier for this customer in an external system. `null` when none
         * is set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
         * "warehouse-1842". internal_note (Required): string or null. Internal note about this
         * customer. `null` when none is set. Not returned to customer sessions.
         * is_merchant_verified (Optional): boolean. Flag you set on the customer, for example
         * after checking ID in store. Promotion and delivery rules can match it. Flint does not
         * set it; it is unrelated to customer verifications, which prove a buyer controls an email
         * address. marketing_consent (Optional): {@link MarketingConsent}. Current consent to
         * receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal
         * retains the grant evidence. The buyer's recorded consent to receive marketing email at a
         * specific address. merchant_id (Required): string. ID of the merchant this resource
         * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". metadata (Optional): {@link
         * MetadataMap}. Stored caller-owned key-value data. See `MetadataInput` for key, value,
         * and size rules. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string or null. Customer name. `null` when none is set.
         * on_account (Optional): {@link CustomerOnAccount}. The customer’s approval and credit
         * limit for orders placed on account. The customer's on-account approval and credit limit.
         * origin (Optional): string. `flint` for a customer created in Flint, or `imported` for a
         * customer imported from your payment provider account. Value enum: "flint",
         * "provider_dashboard", "imported". phone (Required): string or null. Customer phone
         * number. `null` when none is set. price_list_id (Required): string or null. ID of the
         * customer's direct wholesale price list. `null` when none is set. An inactive list can be
         * assigned but does not apply. Not returned to customer sessions. pattern:
         * ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q". purchases
         * (Optional): {@link CustomerPurchases}. Paid order counts, most recent purchase, and
         * settlement totals computed when read. Present when expand includes purchases. A
         * customer’s paid order activity and settlement totals, computed when read. receivables
         * (Optional): {@link CustomerReceivables}. What this customer owes you on invoices: the
         * outstanding and overdue amounts, one balance per currency. Present only when `expand`
         * includes `receivables`. A customer's receivable balances by currency and when they were
         * observed. segment (Required): string or null. Free-form label you assign, such as
         * wholesale, so promotion and delivery rules can match groups of customers. It is not an
         * ID; Flint does not check it against any resource. `null` when none is set. Not returned
         * to customer sessions. shipping_address (Required): {@link Address} or null. The
         * customer's default shipping address: a copy of the address of the saved address marked
         * is_default_shipping. Read-only; change it through /v1/customers/{customer_id}/addresses.
         * Checkout prefills it. `null` when no saved address is the shipping default.
         * shipping_address.anyOf[1] (Value): {@link Address}. A postal address. Every address has
         * country. Addresses Flint checked as complete (customer and saved addresses, merchant,
         * location, invoice, order delivery destination, tax identity, fulfillment recipient and
         * pickup addresses) always have line1 and city, and US ones always have state and
         * postal_code. Delivery quote destinations, buyer locations and postal-code tax locations
         * hold only what was provided, such as postal_code and country. shipping_address.anyOf[2]
         * (Value): null. status (Required): string. Where the customer is in the deletion
         * lifecycle. Value enum: "active", "deletion_processing", "deleted". tax_exempt
         * (Optional): boolean. Whether Flint treats this customer as exempt from tax on their
         * orders, so it skips tax calculation for them. Not returned to customer sessions.
         * tax_identity (Required): {@link TaxIdentity} or null. Legal name, registered address and
         * tax IDs printed on this customer's invoices and credit notes. `null` when none is set.
         * Always `null` for customer sessions. tax_identity.anyOf[1] (Value): {@link TaxIdentity}.
         * Merchant-provided legal identity displayed on invoices and credit notes. Flint does not
         * verify IDs. On a customer, automatic tax sends the tax ID for an EU, GB, AU or NZ
         * destination to its tax provider, which can apply a reverse charge; other IDs do not
         * change tax treatment. Tax IDs are an owned collection in display order; replacing the
         * array requires the parent's expected_version. Existing entries retain their
         * document_tax_id; omit an entry to remove it, or omit its ID to add one.
         * tax_identity.anyOf[2] (Value): null. test_clock_id (Optional): string. ID of the test
         * clock the customer was created on. The customer and its subscriptions read the clock's
         * `frozen_at` as the current time. Present only for customers created on a test clock. Not
         * returned to customer sessions. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * The customer's default billing address: a copy of the address of the saved address
             * marked is_default_billing. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location
             * at this address. `null` when no saved address is the billing default. anyOf[1]
             * (Value): {@link Address}. A postal address. Every address has country. Addresses
             * Flint checked as complete (customer and saved addresses, merchant, location,
             * invoice, order delivery destination, tax identity, fulfillment recipient and pickup
             * addresses) always have line1 and city, and US ones always have state and
             * postal_code. Delivery quote destinations, buyer locations and postal-code tax
             * locations hold only what was provided, such as postal_code and country. anyOf[2]
             * (Value): null.
             */
            "billing_address": ((Address) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Unique identifier for this customer, prefixed `cus_`. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * When this person became your customer. Null when unset. Available on merchant
             * responses. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "customer_since_at"?: string | null;
            /**
             * ID of the invoice payment term that applies to this customer's invoices created with
             * `payment_due.type` set to `customer_default`. Absent when none is set. Example:
             * "ipt_01KEZF7C0064N1V301BBMQ37R4".
             */
            "default_invoice_payment_term_id"?: string;
            /**
             * Present only when `expand` includes `default_payment_method`; `null` when expanded
             * and there is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummary}. A payment method's summary fields, including type,
             * status, and card details, returned when the payment method is expanded. anyOf[2]
             * (Value): null.
             */
            "default_payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
            /**
             * ID of the customer's default off-session payment method. Existing subscriptions keep
             * their own payment_method_id when the default changes. `null` when none is set.
             * Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "default_payment_method_id": string | null;
            /**
             * Customer email. `null` when the customer has none. Unique among the environment's
             * customers.
             */
            "email": string | null;
            /**
             * Caller-owned identifier for this customer in an external system. `null` when none is
             * set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
             * "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Internal note about this customer. `null` when none is set. Not returned to customer
             * sessions.
             */
            "internal_note": string | null;
            /**
             * Flag you set on the customer, for example after checking ID in store. Promotion and
             * delivery rules can match it. Flint does not set it; it is unrelated to customer
             * verifications, which prove a buyer controls an email address.
             */
            "is_merchant_verified"?: boolean;
            /**
             * Current consent to receive the merchant’s marketing email. Absent until a grant is
             * recorded. A withdrawal retains the grant evidence. The buyer's recorded consent to
             * receive marketing email at a specific address.
             */
            "marketing_consent"?: MarketingConsent;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Customer name. `null` when none is set. */
            "name": string | null;
            /**
             * The customer’s approval and credit limit for orders placed on account. The
             * customer's on-account approval and credit limit.
             */
            "on_account"?: CustomerOnAccount;
            /**
             * `flint` for a customer created in Flint, or `imported` for a customer imported from
             * your payment provider account. Value enum: "flint", "provider_dashboard",
             * "imported".
             */
            "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
            /** Customer phone number. `null` when none is set. */
            "phone": string | null;
            /**
             * ID of the customer's direct wholesale price list. `null` when none is set. An
             * inactive list can be assigned but does not apply. Not returned to customer sessions.
             * pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q".
             */
            "price_list_id": string | null;
            /**
             * Paid order counts, most recent purchase, and settlement totals computed when read.
             * Present when expand includes purchases. A customer’s paid order activity and
             * settlement totals, computed when read.
             */
            "purchases"?: CustomerPurchases;
            /**
             * What this customer owes you on invoices: the outstanding and overdue amounts, one
             * balance per currency. Present only when `expand` includes `receivables`. A
             * customer's receivable balances by currency and when they were observed.
             */
            "receivables"?: CustomerReceivables;
            /**
             * Free-form label you assign, such as wholesale, so promotion and delivery rules can
             * match groups of customers. It is not an ID; Flint does not check it against any
             * resource. `null` when none is set. Not returned to customer sessions.
             */
            "segment": string | null;
            /**
             * The customer's default shipping address: a copy of the address of the saved address
             * marked is_default_shipping. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved
             * address is the shipping default. anyOf[1] (Value): {@link Address}. A postal
             * address. Every address has country. Addresses Flint checked as complete (customer
             * and saved addresses, merchant, location, invoice, order delivery destination, tax
             * identity, fulfillment recipient and pickup addresses) always have line1 and city,
             * and US ones always have state and postal_code. Delivery quote destinations, buyer
             * locations and postal-code tax locations hold only what was provided, such as
             * postal_code and country. anyOf[2] (Value): null.
             */
            "shipping_address": ((Address) | (null));
            /**
             * Where the customer is in the deletion lifecycle. Value enum: "active",
             * "deletion_processing", "deleted".
             */
            "status": "active" | "deletion_processing" | "deleted" | (string & {});
            /**
             * Whether Flint treats this customer as exempt from tax on their orders, so it skips
             * tax calculation for them. Not returned to customer sessions.
             */
            "tax_exempt"?: boolean;
            /**
             * Legal name, registered address and tax IDs printed on this customer's invoices and
             * credit notes. `null` when none is set. Always `null` for customer sessions. anyOf[1]
             * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices
             * and credit notes. Flint does not verify IDs. On a customer, automatic tax sends the
             * tax ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "tax_identity": ((TaxIdentity) | (null));
            /**
             * ID of the test clock the customer was created on. The customer and its subscriptions
             * read the clock's `frozen_at` as the current time. Present only for customers created
             * on a test clock. Not returned to customer sessions. Example:
             * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
             */
            "test_clock_id"?: string;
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
         * state, including synthetic test events. billing_address (Optional): {@link
         * AddressPreviousAttributes} or null. The customer's default billing address: a copy of
         * the address of the saved address marked is_default_billing. Read-only; change it through
         * /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location at
         * this address. `null` when no saved address is the billing default.
         * billing_address.anyOf[1] (Value): {@link AddressPreviousAttributes}.
         * billing_address.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. Unique identifier for this customer, prefixed `cus_`.
         * customer_id.anyOf[1] (Value): string. Unique identifier for this customer, prefixed
         * `cus_`. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * customer_since_at (Optional): string or null. When this person became your customer.
         * Null when unset. Available on merchant responses. customer_since_at.anyOf[1] (Value):
         * string. When this person became your customer. Null when unset. Available on merchant
         * responses. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * customer_since_at.anyOf[2] (Value): null. default_invoice_payment_term_id (Optional):
         * string or null. ID of the invoice payment term that applies to this customer's invoices
         * created with `payment_due.type` set to `customer_default`. Absent when none is set.
         * default_invoice_payment_term_id.anyOf[1] (Value): string. ID of the invoice payment term
         * that applies to this customer's invoices created with `payment_due.type` set to
         * `customer_default`. Absent when none is set. Example: "ipt_01KEZF7C0064N1V301BBMQ37R4".
         * default_invoice_payment_term_id.anyOf[2] (Value): null. default_payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `default_payment_method`; `null` when expanded and there is no
         * related payment method. default_payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. default_payment_method.anyOf[2]
         * (Value): null. default_payment_method_id (Optional): string or null. ID of the
         * customer's default off-session payment method. Existing subscriptions keep their own
         * payment_method_id when the default changes. `null` when none is set.
         * default_payment_method_id.anyOf[1] (Value): string. ID of the customer's default
         * off-session payment method. Existing subscriptions keep their own payment_method_id when
         * the default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * default_payment_method_id.anyOf[2] (Value): null. email (Optional): string or null.
         * Customer email. `null` when the customer has none. Unique among the environment's
         * customers. email.anyOf[1] (Value): string. Customer email. `null` when the customer has
         * none. Unique among the environment's customers. email.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * customer in an external system. `null` when none is set. Not returned to customer
         * sessions. external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for
         * this customer in an external system. `null` when none is set. Not returned to customer
         * sessions. minLength: 1. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * Internal note about this customer. `null` when none is set. Not returned to customer
         * sessions. internal_note.anyOf[1] (Value): string. Internal note about this customer.
         * `null` when none is set. Not returned to customer sessions. internal_note.anyOf[2]
         * (Value): null. is_merchant_verified (Optional): boolean or null. Flag you set on the
         * customer, for example after checking ID in store. Promotion and delivery rules can match
         * it. Flint does not set it; it is unrelated to customer verifications, which prove a
         * buyer controls an email address. is_merchant_verified.anyOf[1] (Value): boolean. Flag
         * you set on the customer, for example after checking ID in store. Promotion and delivery
         * rules can match it. Flint does not set it; it is unrelated to customer verifications,
         * which prove a buyer controls an email address. is_merchant_verified.anyOf[2] (Value):
         * null. marketing_consent (Optional): {@link MarketingConsentPreviousAttributes} or null.
         * Current consent to receive the merchant’s marketing email. Absent until a grant is
         * recorded. A withdrawal retains the grant evidence. marketing_consent.anyOf[1] (Value):
         * {@link MarketingConsentPreviousAttributes}. marketing_consent.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Customer
         * name. `null` when none is set. name.anyOf[1] (Value): string. Customer name. `null` when
         * none is set. name.anyOf[2] (Value): null. on_account (Optional): {@link
         * CustomerOnAccountPreviousAttributes} or null. The customer’s approval and credit limit
         * for orders placed on account. on_account.anyOf[1] (Value): {@link
         * CustomerOnAccountPreviousAttributes}. on_account.anyOf[2] (Value): null. origin
         * (Optional): string or null. `flint` for a customer created in Flint, or `imported` for a
         * customer imported from your payment provider account. Value enum: "flint",
         * "provider_dashboard", "imported". origin.anyOf[1] (Value): string. `flint` for a
         * customer created in Flint, or `imported` for a customer imported from your payment
         * provider account. Value enum: "flint", "provider_dashboard", "imported". origin.anyOf[2]
         * (Value): null. phone (Optional): string or null. Customer phone number. `null` when none
         * is set. phone.anyOf[1] (Value): string. Customer phone number. `null` when none is set.
         * phone.anyOf[2] (Value): null. price_list_id (Optional): string or null. ID of the
         * customer's direct wholesale price list. `null` when none is set. An inactive list can be
         * assigned but does not apply. Not returned to customer sessions. price_list_id.anyOf[1]
         * (Value): string. ID of the customer's direct wholesale price list. `null` when none is
         * set. An inactive list can be assigned but does not apply. Not returned to customer
         * sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
         * "prl_01KEZF7C00EH39P59GN3XMGS2Q". price_list_id.anyOf[2] (Value): null. purchases
         * (Optional): {@link CustomerPurchasesPreviousAttributes} or null. Paid order counts, most
         * recent purchase, and settlement totals computed when read. Present when expand includes
         * purchases. purchases.anyOf[1] (Value): {@link CustomerPurchasesPreviousAttributes}.
         * purchases.anyOf[2] (Value): null. receivables (Optional): {@link
         * CustomerReceivablesPreviousAttributes} or null. What this customer owes you on invoices:
         * the outstanding and overdue amounts, one balance per currency. Present only when
         * `expand` includes `receivables`. receivables.anyOf[1] (Value): {@link
         * CustomerReceivablesPreviousAttributes}. receivables.anyOf[2] (Value): null. segment
         * (Optional): string or null. Free-form label you assign, such as wholesale, so promotion
         * and delivery rules can match groups of customers. It is not an ID; Flint does not check
         * it against any resource. `null` when none is set. Not returned to customer sessions.
         * segment.anyOf[1] (Value): string. Free-form label you assign, such as wholesale, so
         * promotion and delivery rules can match groups of customers. It is not an ID; Flint does
         * not check it against any resource. `null` when none is set. Not returned to customer
         * sessions. segment.anyOf[2] (Value): null. shipping_address (Optional): {@link
         * AddressPreviousAttributes} or null. The customer's default shipping address: a copy of
         * the address of the saved address marked is_default_shipping. Read-only; change it
         * through /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no
         * saved address is the shipping default. shipping_address.anyOf[1] (Value): {@link
         * AddressPreviousAttributes}. shipping_address.anyOf[2] (Value): null. status (Optional):
         * string or null. Where the customer is in the deletion lifecycle. Value enum: "active",
         * "deletion_processing", "deleted". status.anyOf[1] (Value): string. Where the customer is
         * in the deletion lifecycle. Value enum: "active", "deletion_processing", "deleted".
         * status.anyOf[2] (Value): null. tax_exempt (Optional): boolean or null. Whether Flint
         * treats this customer as exempt from tax on their orders, so it skips tax calculation for
         * them. Not returned to customer sessions. tax_exempt.anyOf[1] (Value): boolean. Whether
         * Flint treats this customer as exempt from tax on their orders, so it skips tax
         * calculation for them. Not returned to customer sessions. tax_exempt.anyOf[2] (Value):
         * null. tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Legal
         * name, registered address and tax IDs printed on this customer's invoices and credit
         * notes. `null` when none is set. Always `null` for customer sessions.
         * tax_identity.anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}.
         * tax_identity.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the customer was created on. The customer and its subscriptions read the
         * clock's `frozen_at` as the current time. Present only for customers created on a test
         * clock. Not returned to customer sessions. test_clock_id.anyOf[1] (Value): string. ID of
         * the test clock the customer was created on. The customer and its subscriptions read the
         * clock's `frozen_at` as the current time. Present only for customers created on a test
         * clock. Not returned to customer sessions. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
         * test_clock_id.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339
         * timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current version of this resource's owned state. Send it as
         * `expected_version` when changing the resource to reject a stale write. version.anyOf[1]
         * (Value): integer. Current version of this resource's owned state. Send it as
         * `expected_version` when changing the resource to reject a stale write. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The customer's default billing address: a copy of the address of the saved address
             * marked is_default_billing. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location
             * at this address. `null` when no saved address is the billing default. anyOf[1]
             * (Value): {@link AddressPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_address"?: ((AddressPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Unique identifier for this customer, prefixed `cus_`. anyOf[1] (Value): string.
             * Unique identifier for this customer, prefixed `cus_`. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When this person became your customer. Null when unset. Available on merchant
             * responses. anyOf[1] (Value): string. When this person became your customer. Null
             * when unset. Available on merchant responses. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "customer_since_at"?: ((string) | (null));
            /**
             * ID of the invoice payment term that applies to this customer's invoices created with
             * `payment_due.type` set to `customer_default`. Absent when none is set. anyOf[1]
             * (Value): string. ID of the invoice payment term that applies to this customer's
             * invoices created with `payment_due.type` set to `customer_default`. Absent when none
             * is set. Example: "ipt_01KEZF7C0064N1V301BBMQ37R4". anyOf[2] (Value): null.
             */
            "default_invoice_payment_term_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `default_payment_method`; `null` when expanded
             * and there is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "default_payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer's default off-session payment method. Existing subscriptions keep
             * their own payment_method_id when the default changes. `null` when none is set.
             * anyOf[1] (Value): string. ID of the customer's default off-session payment method.
             * Existing subscriptions keep their own payment_method_id when the default changes.
             * `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value):
             * null.
             */
            "default_payment_method_id"?: ((string) | (null));
            /**
             * Customer email. `null` when the customer has none. Unique among the environment's
             * customers. anyOf[1] (Value): string. Customer email. `null` when the customer has
             * none. Unique among the environment's customers. anyOf[2] (Value): null.
             */
            "email"?: ((string) | (null));
            /**
             * Caller-owned identifier for this customer in an external system. `null` when none is
             * set. Not returned to customer sessions. anyOf[1] (Value): string. Caller-owned
             * identifier for this customer in an external system. `null` when none is set. Not
             * returned to customer sessions. minLength: 1. maxLength: 255. Example:
             * "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Internal note about this customer. `null` when none is set. Not returned to customer
             * sessions. anyOf[1] (Value): string. Internal note about this customer. `null` when
             * none is set. Not returned to customer sessions. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Flag you set on the customer, for example after checking ID in store. Promotion and
             * delivery rules can match it. Flint does not set it; it is unrelated to customer
             * verifications, which prove a buyer controls an email address. anyOf[1] (Value):
             * boolean. Flag you set on the customer, for example after checking ID in store.
             * Promotion and delivery rules can match it. Flint does not set it; it is unrelated to
             * customer verifications, which prove a buyer controls an email address. anyOf[2]
             * (Value): null.
             */
            "is_merchant_verified"?: ((boolean) | (null));
            /**
             * Current consent to receive the merchant’s marketing email. Absent until a grant is
             * recorded. A withdrawal retains the grant evidence. anyOf[1] (Value): {@link
             * MarketingConsentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "marketing_consent"?: ((MarketingConsentPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Customer name. `null` when none is set. anyOf[1] (Value): string. Customer name.
             * `null` when none is set. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * The customer’s approval and credit limit for orders placed on account. anyOf[1]
             * (Value): {@link CustomerOnAccountPreviousAttributes}. anyOf[2] (Value): null.
             */
            "on_account"?: ((CustomerOnAccountPreviousAttributes) | (null));
            /**
             * `flint` for a customer created in Flint, or `imported` for a customer imported from
             * your payment provider account. Value enum: "flint", "provider_dashboard",
             * "imported". anyOf[1] (Value): string. `flint` for a customer created in Flint, or
             * `imported` for a customer imported from your payment provider account. Value enum:
             * "flint", "provider_dashboard", "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("flint" | "provider_dashboard" | "imported" | (string & {})) | (null));
            /**
             * Customer phone number. `null` when none is set. anyOf[1] (Value): string. Customer
             * phone number. `null` when none is set. anyOf[2] (Value): null.
             */
            "phone"?: ((string) | (null));
            /**
             * ID of the customer's direct wholesale price list. `null` when none is set. An
             * inactive list can be assigned but does not apply. Not returned to customer sessions.
             * anyOf[1] (Value): string. ID of the customer's direct wholesale price list. `null`
             * when none is set. An inactive list can be assigned but does not apply. Not returned
             * to customer sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
             * "prl_01KEZF7C00EH39P59GN3XMGS2Q". anyOf[2] (Value): null.
             */
            "price_list_id"?: ((string) | (null));
            /**
             * Paid order counts, most recent purchase, and settlement totals computed when read.
             * Present when expand includes purchases. anyOf[1] (Value): {@link
             * CustomerPurchasesPreviousAttributes}. anyOf[2] (Value): null.
             */
            "purchases"?: ((CustomerPurchasesPreviousAttributes) | (null));
            /**
             * What this customer owes you on invoices: the outstanding and overdue amounts, one
             * balance per currency. Present only when `expand` includes `receivables`. anyOf[1]
             * (Value): {@link CustomerReceivablesPreviousAttributes}. anyOf[2] (Value): null.
             */
            "receivables"?: ((CustomerReceivablesPreviousAttributes) | (null));
            /**
             * Free-form label you assign, such as wholesale, so promotion and delivery rules can
             * match groups of customers. It is not an ID; Flint does not check it against any
             * resource. `null` when none is set. Not returned to customer sessions. anyOf[1]
             * (Value): string. Free-form label you assign, such as wholesale, so promotion and
             * delivery rules can match groups of customers. It is not an ID; Flint does not check
             * it against any resource. `null` when none is set. Not returned to customer sessions.
             * anyOf[2] (Value): null.
             */
            "segment"?: ((string) | (null));
            /**
             * The customer's default shipping address: a copy of the address of the saved address
             * marked is_default_shipping. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved
             * address is the shipping default. anyOf[1] (Value): {@link
             * AddressPreviousAttributes}. anyOf[2] (Value): null.
             */
            "shipping_address"?: ((AddressPreviousAttributes) | (null));
            /**
             * Where the customer is in the deletion lifecycle. Value enum: "active",
             * "deletion_processing", "deleted". anyOf[1] (Value): string. Where the customer is in
             * the deletion lifecycle. Value enum: "active", "deletion_processing", "deleted".
             * anyOf[2] (Value): null.
             */
            "status"?: (("active" | "deletion_processing" | "deleted" | (string & {})) | (null));
            /**
             * Whether Flint treats this customer as exempt from tax on their orders, so it skips
             * tax calculation for them. Not returned to customer sessions. anyOf[1] (Value):
             * boolean. Whether Flint treats this customer as exempt from tax on their orders, so
             * it skips tax calculation for them. Not returned to customer sessions. anyOf[2]
             * (Value): null.
             */
            "tax_exempt"?: ((boolean) | (null));
            /**
             * Legal name, registered address and tax IDs printed on this customer's invoices and
             * credit notes. `null` when none is set. Always `null` for customer sessions. anyOf[1]
             * (Value): {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * ID of the test clock the customer was created on. The customer and its subscriptions
             * read the clock's `frozen_at` as the current time. Present only for customers created
             * on a test clock. Not returned to customer sessions. anyOf[1] (Value): string. ID of
             * the test clock the customer was created on. The customer and its subscriptions read
             * the clock's `frozen_at` as the current time. Present only for customers created on a
             * test clock. Not returned to customer sessions. Example:
             * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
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
    /** Value enum: "customer.updated". */
    "event_type"?: "customer.updated";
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
 * The `customer.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type CustomerUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.billing_address (Required): {@link Address} or null. The
     * customer's default billing address: a copy of the address of the saved address marked
     * is_default_billing. Read-only; change it through /v1/customers/{customer_id}/addresses.
     * Flint taxes orders with no other tax location at this address. `null` when no saved address
     * is the billing default. object.billing_address.anyOf[1] (Value): {@link Address}. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     * object.billing_address.anyOf[2] (Value): null. object.created_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id
     * (Required): string. Unique identifier for this customer, prefixed `cus_`. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.customer_since_at (Optional): string or null. When
     * this person became your customer. Null when unset. Available on merchant responses. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.default_invoice_payment_term_id
     * (Optional): string. ID of the invoice payment term that applies to this customer's invoices
     * created with `payment_due.type` set to `customer_default`. Absent when none is set. Example:
     * "ipt_01KEZF7C0064N1V301BBMQ37R4". object.default_payment_method (Optional): {@link
     * ExpandedPaymentMethodSummary} or null. Present only when `expand` includes
     * `default_payment_method`; `null` when expanded and there is no related payment method.
     * object.default_payment_method.anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A
     * payment method's summary fields, including type, status, and card details, returned when the
     * payment method is expanded. object.default_payment_method.anyOf[2] (Value): null.
     * object.default_payment_method_id (Required): string or null. ID of the customer's default
     * off-session payment method. Existing subscriptions keep their own payment_method_id when the
     * default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * object.email (Required): string or null. Customer email. `null` when the customer has none.
     * Unique among the environment's customers. object.external_reference_id (Required): string or
     * null. Caller-owned identifier for this customer in an external system. `null` when none is
     * set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
     * "warehouse-1842". object.internal_note (Required): string or null. Internal note about this
     * customer. `null` when none is set. Not returned to customer sessions.
     * object.is_merchant_verified (Optional): boolean. Flag you set on the customer, for example
     * after checking ID in store. Promotion and delivery rules can match it. Flint does not set
     * it; it is unrelated to customer verifications, which prove a buyer controls an email
     * address. object.marketing_consent (Optional): {@link MarketingConsent}. Current consent to
     * receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal
     * retains the grant evidence. The buyer's recorded consent to receive marketing email at a
     * specific address. object.merchant_id (Required): string. ID of the merchant this resource
     * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.metadata (Optional): {@link
     * MetadataMap}. Stored caller-owned key-value data. See `MetadataInput` for key, value, and
     * size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are
     * reserved for Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.name
     * (Required): string or null. Customer name. `null` when none is set. object.on_account
     * (Optional): {@link CustomerOnAccount}. The customer’s approval and credit limit for orders
     * placed on account. The customer's on-account approval and credit limit. object.origin
     * (Optional): string. `flint` for a customer created in Flint, or `imported` for a customer
     * imported from your payment provider account. Value enum: "flint", "provider_dashboard",
     * "imported". object.phone (Required): string or null. Customer phone number. `null` when none
     * is set. object.price_list_id (Required): string or null. ID of the customer's direct
     * wholesale price list. `null` when none is set. An inactive list can be assigned but does not
     * apply. Not returned to customer sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "prl_01KEZF7C00EH39P59GN3XMGS2Q". object.purchases (Optional): {@link CustomerPurchases}.
     * Paid order counts, most recent purchase, and settlement totals computed when read. Present
     * when expand includes purchases. A customer’s paid order activity and settlement totals,
     * computed when read. object.receivables (Optional): {@link CustomerReceivables}. What this
     * customer owes you on invoices: the outstanding and overdue amounts, one balance per
     * currency. Present only when `expand` includes `receivables`. A customer's receivable
     * balances by currency and when they were observed. object.segment (Required): string or null.
     * Free-form label you assign, such as wholesale, so promotion and delivery rules can match
     * groups of customers. It is not an ID; Flint does not check it against any resource. `null`
     * when none is set. Not returned to customer sessions. object.shipping_address (Required):
     * {@link Address} or null. The customer's default shipping address: a copy of the address of
     * the saved address marked is_default_shipping. Read-only; change it through
     * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved address is
     * the shipping default. object.shipping_address.anyOf[1] (Value): {@link Address}. A postal
     * address. Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     * object.shipping_address.anyOf[2] (Value): null. object.status (Required): string. Where the
     * customer is in the deletion lifecycle. Value enum: "active", "deletion_processing",
     * "deleted". object.tax_exempt (Optional): boolean. Whether Flint treats this customer as
     * exempt from tax on their orders, so it skips tax calculation for them. Not returned to
     * customer sessions. object.tax_identity (Required): {@link TaxIdentity} or null. Legal name,
     * registered address and tax IDs printed on this customer's invoices and credit notes. `null`
     * when none is set. Always `null` for customer sessions. object.tax_identity.anyOf[1] (Value):
     * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit
     * notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU,
     * GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do
     * not change tax treatment. Tax IDs are an owned collection in display order; replacing the
     * array requires the parent's expected_version. Existing entries retain their document_tax_id;
     * omit an entry to remove it, or omit its ID to add one. object.tax_identity.anyOf[2] (Value):
     * null. object.test_clock_id (Optional): string. ID of the test clock the customer was created
     * on. The customer and its subscriptions read the clock's `frozen_at` as the current time.
     * Present only for customers created on a test clock. Not returned to customer sessions.
     * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current version of this resource's owned state. Send it as `expected_version` when
     * changing the resource to reject a stale write. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.billing_address (Optional): {@link AddressPreviousAttributes} or null.
     * The customer's default billing address: a copy of the address of the saved address marked
     * is_default_billing. Read-only; change it through /v1/customers/{customer_id}/addresses.
     * Flint taxes orders with no other tax location at this address. `null` when no saved address
     * is the billing default. previous_attributes.billing_address.anyOf[1] (Value): {@link
     * AddressPreviousAttributes}. previous_attributes.billing_address.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Unique identifier for this
     * customer, prefixed `cus_`. previous_attributes.customer_id.anyOf[1] (Value): string. Unique
     * identifier for this customer, prefixed `cus_`. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.customer_since_at (Optional): string or null. When this person became
     * your customer. Null when unset. Available on merchant responses.
     * previous_attributes.customer_since_at.anyOf[1] (Value): string. When this person became your
     * customer. Null when unset. Available on merchant responses. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.customer_since_at.anyOf[2] (Value): null.
     * previous_attributes.default_invoice_payment_term_id (Optional): string or null. ID of the
     * invoice payment term that applies to this customer's invoices created with
     * `payment_due.type` set to `customer_default`. Absent when none is set.
     * previous_attributes.default_invoice_payment_term_id.anyOf[1] (Value): string. ID of the
     * invoice payment term that applies to this customer's invoices created with
     * `payment_due.type` set to `customer_default`. Absent when none is set. Example:
     * "ipt_01KEZF7C0064N1V301BBMQ37R4".
     * previous_attributes.default_invoice_payment_term_id.anyOf[2] (Value): null.
     * previous_attributes.default_payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `default_payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.default_payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}.
     * previous_attributes.default_payment_method.anyOf[2] (Value): null.
     * previous_attributes.default_payment_method_id (Optional): string or null. ID of the
     * customer's default off-session payment method. Existing subscriptions keep their own
     * payment_method_id when the default changes. `null` when none is set.
     * previous_attributes.default_payment_method_id.anyOf[1] (Value): string. ID of the customer's
     * default off-session payment method. Existing subscriptions keep their own payment_method_id
     * when the default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.default_payment_method_id.anyOf[2] (Value): null.
     * previous_attributes.email (Optional): string or null. Customer email. `null` when the
     * customer has none. Unique among the environment's customers.
     * previous_attributes.email.anyOf[1] (Value): string. Customer email. `null` when the customer
     * has none. Unique among the environment's customers. previous_attributes.email.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this customer in an external system. `null` when none is set.
     * Not returned to customer sessions. previous_attributes.external_reference_id.anyOf[1]
     * (Value): string. Caller-owned identifier for this customer in an external system. `null`
     * when none is set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
     * "warehouse-1842". previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. Internal note about this
     * customer. `null` when none is set. Not returned to customer sessions.
     * previous_attributes.internal_note.anyOf[1] (Value): string. Internal note about this
     * customer. `null` when none is set. Not returned to customer sessions.
     * previous_attributes.internal_note.anyOf[2] (Value): null.
     * previous_attributes.is_merchant_verified (Optional): boolean or null. Flag you set on the
     * customer, for example after checking ID in store. Promotion and delivery rules can match it.
     * Flint does not set it; it is unrelated to customer verifications, which prove a buyer
     * controls an email address. previous_attributes.is_merchant_verified.anyOf[1] (Value):
     * boolean. Flag you set on the customer, for example after checking ID in store. Promotion and
     * delivery rules can match it. Flint does not set it; it is unrelated to customer
     * verifications, which prove a buyer controls an email address.
     * previous_attributes.is_merchant_verified.anyOf[2] (Value): null.
     * previous_attributes.marketing_consent (Optional): {@link MarketingConsentPreviousAttributes}
     * or null. Current consent to receive the merchant’s marketing email. Absent until a grant is
     * recorded. A withdrawal retains the grant evidence.
     * previous_attributes.marketing_consent.anyOf[1] (Value): {@link
     * MarketingConsentPreviousAttributes}. previous_attributes.marketing_consent.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Customer name. `null` when none is set.
     * previous_attributes.name.anyOf[1] (Value): string. Customer name. `null` when none is set.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.on_account (Optional):
     * {@link CustomerOnAccountPreviousAttributes} or null. The customer’s approval and credit
     * limit for orders placed on account. previous_attributes.on_account.anyOf[1] (Value): {@link
     * CustomerOnAccountPreviousAttributes}. previous_attributes.on_account.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. `flint` for a customer created in
     * Flint, or `imported` for a customer imported from your payment provider account. Value enum:
     * "flint", "provider_dashboard", "imported". previous_attributes.origin.anyOf[1] (Value):
     * string. `flint` for a customer created in Flint, or `imported` for a customer imported from
     * your payment provider account. Value enum: "flint", "provider_dashboard", "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.phone (Optional):
     * string or null. Customer phone number. `null` when none is set.
     * previous_attributes.phone.anyOf[1] (Value): string. Customer phone number. `null` when none
     * is set. previous_attributes.phone.anyOf[2] (Value): null. previous_attributes.price_list_id
     * (Optional): string or null. ID of the customer's direct wholesale price list. `null` when
     * none is set. An inactive list can be assigned but does not apply. Not returned to customer
     * sessions. previous_attributes.price_list_id.anyOf[1] (Value): string. ID of the customer's
     * direct wholesale price list. `null` when none is set. An inactive list can be assigned but
     * does not apply. Not returned to customer sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$.
     * Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q". previous_attributes.price_list_id.anyOf[2]
     * (Value): null. previous_attributes.purchases (Optional): {@link
     * CustomerPurchasesPreviousAttributes} or null. Paid order counts, most recent purchase, and
     * settlement totals computed when read. Present when expand includes purchases.
     * previous_attributes.purchases.anyOf[1] (Value): {@link CustomerPurchasesPreviousAttributes}.
     * previous_attributes.purchases.anyOf[2] (Value): null. previous_attributes.receivables
     * (Optional): {@link CustomerReceivablesPreviousAttributes} or null. What this customer owes
     * you on invoices: the outstanding and overdue amounts, one balance per currency. Present only
     * when `expand` includes `receivables`. previous_attributes.receivables.anyOf[1] (Value):
     * {@link CustomerReceivablesPreviousAttributes}. previous_attributes.receivables.anyOf[2]
     * (Value): null. previous_attributes.segment (Optional): string or null. Free-form label you
     * assign, such as wholesale, so promotion and delivery rules can match groups of customers. It
     * is not an ID; Flint does not check it against any resource. `null` when none is set. Not
     * returned to customer sessions. previous_attributes.segment.anyOf[1] (Value): string.
     * Free-form label you assign, such as wholesale, so promotion and delivery rules can match
     * groups of customers. It is not an ID; Flint does not check it against any resource. `null`
     * when none is set. Not returned to customer sessions. previous_attributes.segment.anyOf[2]
     * (Value): null. previous_attributes.shipping_address (Optional): {@link
     * AddressPreviousAttributes} or null. The customer's default shipping address: a copy of the
     * address of the saved address marked is_default_shipping. Read-only; change it through
     * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved address is
     * the shipping default. previous_attributes.shipping_address.anyOf[1] (Value): {@link
     * AddressPreviousAttributes}. previous_attributes.shipping_address.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where the customer is in the deletion
     * lifecycle. Value enum: "active", "deletion_processing", "deleted".
     * previous_attributes.status.anyOf[1] (Value): string. Where the customer is in the deletion
     * lifecycle. Value enum: "active", "deletion_processing", "deleted".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.tax_exempt
     * (Optional): boolean or null. Whether Flint treats this customer as exempt from tax on their
     * orders, so it skips tax calculation for them. Not returned to customer sessions.
     * previous_attributes.tax_exempt.anyOf[1] (Value): boolean. Whether Flint treats this customer
     * as exempt from tax on their orders, so it skips tax calculation for them. Not returned to
     * customer sessions. previous_attributes.tax_exempt.anyOf[2] (Value): null.
     * previous_attributes.tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null.
     * Legal name, registered address and tax IDs printed on this customer's invoices and credit
     * notes. `null` when none is set. Always `null` for customer sessions.
     * previous_attributes.tax_identity.anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}.
     * previous_attributes.tax_identity.anyOf[2] (Value): null. previous_attributes.test_clock_id
     * (Optional): string or null. ID of the test clock the customer was created on. The customer
     * and its subscriptions read the clock's `frozen_at` as the current time. Present only for
     * customers created on a test clock. Not returned to customer sessions.
     * previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the test clock the
     * customer was created on. The customer and its subscriptions read the clock's `frozen_at` as
     * the current time. Present only for customers created on a test clock. Not returned to
     * customer sessions. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.updated_at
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
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * billing_address (Required): {@link Address} or null. The customer's default billing
         * address: a copy of the address of the saved address marked is_default_billing.
         * Read-only; change it through /v1/customers/{customer_id}/addresses. Flint taxes orders
         * with no other tax location at this address. `null` when no saved address is the billing
         * default. billing_address.anyOf[1] (Value): {@link Address}. A postal address. Every
         * address has country. Addresses Flint checked as complete (customer and saved addresses,
         * merchant, location, invoice, order delivery destination, tax identity, fulfillment
         * recipient and pickup addresses) always have line1 and city, and US ones always have
         * state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
         * locations hold only what was provided, such as postal_code and country.
         * billing_address.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer_id (Required):
         * string. Unique identifier for this customer, prefixed `cus_`. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_since_at (Optional): string or null. When
         * this person became your customer. Null when unset. Available on merchant responses.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". default_invoice_payment_term_id
         * (Optional): string. ID of the invoice payment term that applies to this customer's
         * invoices created with `payment_due.type` set to `customer_default`. Absent when none is
         * set. Example: "ipt_01KEZF7C0064N1V301BBMQ37R4". default_payment_method (Optional):
         * {@link ExpandedPaymentMethodSummary} or null. Present only when `expand` includes
         * `default_payment_method`; `null` when expanded and there is no related payment method.
         * default_payment_method.anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A payment
         * method's summary fields, including type, status, and card details, returned when the
         * payment method is expanded. default_payment_method.anyOf[2] (Value): null.
         * default_payment_method_id (Required): string or null. ID of the customer's default
         * off-session payment method. Existing subscriptions keep their own payment_method_id when
         * the default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * email (Required): string or null. Customer email. `null` when the customer has none.
         * Unique among the environment's customers. external_reference_id (Required): string or
         * null. Caller-owned identifier for this customer in an external system. `null` when none
         * is set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
         * "warehouse-1842". internal_note (Required): string or null. Internal note about this
         * customer. `null` when none is set. Not returned to customer sessions.
         * is_merchant_verified (Optional): boolean. Flag you set on the customer, for example
         * after checking ID in store. Promotion and delivery rules can match it. Flint does not
         * set it; it is unrelated to customer verifications, which prove a buyer controls an email
         * address. marketing_consent (Optional): {@link MarketingConsent}. Current consent to
         * receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal
         * retains the grant evidence. The buyer's recorded consent to receive marketing email at a
         * specific address. merchant_id (Required): string. ID of the merchant this resource
         * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". metadata (Optional): {@link
         * MetadataMap}. Stored caller-owned key-value data. See `MetadataInput` for key, value,
         * and size rules. Caller-owned key-value data stored on a resource. Keys starting with
         * flint_ are reserved for Flint and are not returned. Writes follow the limits on
         * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
         * them. name (Required): string or null. Customer name. `null` when none is set.
         * on_account (Optional): {@link CustomerOnAccount}. The customer’s approval and credit
         * limit for orders placed on account. The customer's on-account approval and credit limit.
         * origin (Optional): string. `flint` for a customer created in Flint, or `imported` for a
         * customer imported from your payment provider account. Value enum: "flint",
         * "provider_dashboard", "imported". phone (Required): string or null. Customer phone
         * number. `null` when none is set. price_list_id (Required): string or null. ID of the
         * customer's direct wholesale price list. `null` when none is set. An inactive list can be
         * assigned but does not apply. Not returned to customer sessions. pattern:
         * ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q". purchases
         * (Optional): {@link CustomerPurchases}. Paid order counts, most recent purchase, and
         * settlement totals computed when read. Present when expand includes purchases. A
         * customer’s paid order activity and settlement totals, computed when read. receivables
         * (Optional): {@link CustomerReceivables}. What this customer owes you on invoices: the
         * outstanding and overdue amounts, one balance per currency. Present only when `expand`
         * includes `receivables`. A customer's receivable balances by currency and when they were
         * observed. segment (Required): string or null. Free-form label you assign, such as
         * wholesale, so promotion and delivery rules can match groups of customers. It is not an
         * ID; Flint does not check it against any resource. `null` when none is set. Not returned
         * to customer sessions. shipping_address (Required): {@link Address} or null. The
         * customer's default shipping address: a copy of the address of the saved address marked
         * is_default_shipping. Read-only; change it through /v1/customers/{customer_id}/addresses.
         * Checkout prefills it. `null` when no saved address is the shipping default.
         * shipping_address.anyOf[1] (Value): {@link Address}. A postal address. Every address has
         * country. Addresses Flint checked as complete (customer and saved addresses, merchant,
         * location, invoice, order delivery destination, tax identity, fulfillment recipient and
         * pickup addresses) always have line1 and city, and US ones always have state and
         * postal_code. Delivery quote destinations, buyer locations and postal-code tax locations
         * hold only what was provided, such as postal_code and country. shipping_address.anyOf[2]
         * (Value): null. status (Required): string. Where the customer is in the deletion
         * lifecycle. Value enum: "active", "deletion_processing", "deleted". tax_exempt
         * (Optional): boolean. Whether Flint treats this customer as exempt from tax on their
         * orders, so it skips tax calculation for them. Not returned to customer sessions.
         * tax_identity (Required): {@link TaxIdentity} or null. Legal name, registered address and
         * tax IDs printed on this customer's invoices and credit notes. `null` when none is set.
         * Always `null` for customer sessions. tax_identity.anyOf[1] (Value): {@link TaxIdentity}.
         * Merchant-provided legal identity displayed on invoices and credit notes. Flint does not
         * verify IDs. On a customer, automatic tax sends the tax ID for an EU, GB, AU or NZ
         * destination to its tax provider, which can apply a reverse charge; other IDs do not
         * change tax treatment. Tax IDs are an owned collection in display order; replacing the
         * array requires the parent's expected_version. Existing entries retain their
         * document_tax_id; omit an entry to remove it, or omit its ID to add one.
         * tax_identity.anyOf[2] (Value): null. test_clock_id (Optional): string. ID of the test
         * clock the customer was created on. The customer and its subscriptions read the clock's
         * `frozen_at` as the current time. Present only for customers created on a test clock. Not
         * returned to customer sessions. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * The customer's default billing address: a copy of the address of the saved address
             * marked is_default_billing. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location
             * at this address. `null` when no saved address is the billing default. anyOf[1]
             * (Value): {@link Address}. A postal address. Every address has country. Addresses
             * Flint checked as complete (customer and saved addresses, merchant, location,
             * invoice, order delivery destination, tax identity, fulfillment recipient and pickup
             * addresses) always have line1 and city, and US ones always have state and
             * postal_code. Delivery quote destinations, buyer locations and postal-code tax
             * locations hold only what was provided, such as postal_code and country. anyOf[2]
             * (Value): null.
             */
            "billing_address": ((Address) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Unique identifier for this customer, prefixed `cus_`. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * When this person became your customer. Null when unset. Available on merchant
             * responses. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "customer_since_at"?: string | null;
            /**
             * ID of the invoice payment term that applies to this customer's invoices created with
             * `payment_due.type` set to `customer_default`. Absent when none is set. Example:
             * "ipt_01KEZF7C0064N1V301BBMQ37R4".
             */
            "default_invoice_payment_term_id"?: string;
            /**
             * Present only when `expand` includes `default_payment_method`; `null` when expanded
             * and there is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummary}. A payment method's summary fields, including type,
             * status, and card details, returned when the payment method is expanded. anyOf[2]
             * (Value): null.
             */
            "default_payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
            /**
             * ID of the customer's default off-session payment method. Existing subscriptions keep
             * their own payment_method_id when the default changes. `null` when none is set.
             * Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "default_payment_method_id": string | null;
            /**
             * Customer email. `null` when the customer has none. Unique among the environment's
             * customers.
             */
            "email": string | null;
            /**
             * Caller-owned identifier for this customer in an external system. `null` when none is
             * set. Not returned to customer sessions. minLength: 1. maxLength: 255. Example:
             * "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Internal note about this customer. `null` when none is set. Not returned to customer
             * sessions.
             */
            "internal_note": string | null;
            /**
             * Flag you set on the customer, for example after checking ID in store. Promotion and
             * delivery rules can match it. Flint does not set it; it is unrelated to customer
             * verifications, which prove a buyer controls an email address.
             */
            "is_merchant_verified"?: boolean;
            /**
             * Current consent to receive the merchant’s marketing email. Absent until a grant is
             * recorded. A withdrawal retains the grant evidence. The buyer's recorded consent to
             * receive marketing email at a specific address.
             */
            "marketing_consent"?: MarketingConsent;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Customer name. `null` when none is set. */
            "name": string | null;
            /**
             * The customer’s approval and credit limit for orders placed on account. The
             * customer's on-account approval and credit limit.
             */
            "on_account"?: CustomerOnAccount;
            /**
             * `flint` for a customer created in Flint, or `imported` for a customer imported from
             * your payment provider account. Value enum: "flint", "provider_dashboard",
             * "imported".
             */
            "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
            /** Customer phone number. `null` when none is set. */
            "phone": string | null;
            /**
             * ID of the customer's direct wholesale price list. `null` when none is set. An
             * inactive list can be assigned but does not apply. Not returned to customer sessions.
             * pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q".
             */
            "price_list_id": string | null;
            /**
             * Paid order counts, most recent purchase, and settlement totals computed when read.
             * Present when expand includes purchases. A customer’s paid order activity and
             * settlement totals, computed when read.
             */
            "purchases"?: CustomerPurchases;
            /**
             * What this customer owes you on invoices: the outstanding and overdue amounts, one
             * balance per currency. Present only when `expand` includes `receivables`. A
             * customer's receivable balances by currency and when they were observed.
             */
            "receivables"?: CustomerReceivables;
            /**
             * Free-form label you assign, such as wholesale, so promotion and delivery rules can
             * match groups of customers. It is not an ID; Flint does not check it against any
             * resource. `null` when none is set. Not returned to customer sessions.
             */
            "segment": string | null;
            /**
             * The customer's default shipping address: a copy of the address of the saved address
             * marked is_default_shipping. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved
             * address is the shipping default. anyOf[1] (Value): {@link Address}. A postal
             * address. Every address has country. Addresses Flint checked as complete (customer
             * and saved addresses, merchant, location, invoice, order delivery destination, tax
             * identity, fulfillment recipient and pickup addresses) always have line1 and city,
             * and US ones always have state and postal_code. Delivery quote destinations, buyer
             * locations and postal-code tax locations hold only what was provided, such as
             * postal_code and country. anyOf[2] (Value): null.
             */
            "shipping_address": ((Address) | (null));
            /**
             * Where the customer is in the deletion lifecycle. Value enum: "active",
             * "deletion_processing", "deleted".
             */
            "status": "active" | "deletion_processing" | "deleted" | (string & {});
            /**
             * Whether Flint treats this customer as exempt from tax on their orders, so it skips
             * tax calculation for them. Not returned to customer sessions.
             */
            "tax_exempt"?: boolean;
            /**
             * Legal name, registered address and tax IDs printed on this customer's invoices and
             * credit notes. `null` when none is set. Always `null` for customer sessions. anyOf[1]
             * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices
             * and credit notes. Flint does not verify IDs. On a customer, automatic tax sends the
             * tax ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "tax_identity": ((TaxIdentity) | (null));
            /**
             * ID of the test clock the customer was created on. The customer and its subscriptions
             * read the clock's `frozen_at` as the current time. Present only for customers created
             * on a test clock. Not returned to customer sessions. Example:
             * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
             */
            "test_clock_id"?: string;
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
         * state, including synthetic test events. billing_address (Optional): {@link
         * AddressPreviousAttributes} or null. The customer's default billing address: a copy of
         * the address of the saved address marked is_default_billing. Read-only; change it through
         * /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location at
         * this address. `null` when no saved address is the billing default.
         * billing_address.anyOf[1] (Value): {@link AddressPreviousAttributes}.
         * billing_address.anyOf[2] (Value): null. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. Unique identifier for this customer, prefixed `cus_`.
         * customer_id.anyOf[1] (Value): string. Unique identifier for this customer, prefixed
         * `cus_`. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * customer_since_at (Optional): string or null. When this person became your customer.
         * Null when unset. Available on merchant responses. customer_since_at.anyOf[1] (Value):
         * string. When this person became your customer. Null when unset. Available on merchant
         * responses. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * customer_since_at.anyOf[2] (Value): null. default_invoice_payment_term_id (Optional):
         * string or null. ID of the invoice payment term that applies to this customer's invoices
         * created with `payment_due.type` set to `customer_default`. Absent when none is set.
         * default_invoice_payment_term_id.anyOf[1] (Value): string. ID of the invoice payment term
         * that applies to this customer's invoices created with `payment_due.type` set to
         * `customer_default`. Absent when none is set. Example: "ipt_01KEZF7C0064N1V301BBMQ37R4".
         * default_invoice_payment_term_id.anyOf[2] (Value): null. default_payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `default_payment_method`; `null` when expanded and there is no
         * related payment method. default_payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. default_payment_method.anyOf[2]
         * (Value): null. default_payment_method_id (Optional): string or null. ID of the
         * customer's default off-session payment method. Existing subscriptions keep their own
         * payment_method_id when the default changes. `null` when none is set.
         * default_payment_method_id.anyOf[1] (Value): string. ID of the customer's default
         * off-session payment method. Existing subscriptions keep their own payment_method_id when
         * the default changes. `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * default_payment_method_id.anyOf[2] (Value): null. email (Optional): string or null.
         * Customer email. `null` when the customer has none. Unique among the environment's
         * customers. email.anyOf[1] (Value): string. Customer email. `null` when the customer has
         * none. Unique among the environment's customers. email.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * customer in an external system. `null` when none is set. Not returned to customer
         * sessions. external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for
         * this customer in an external system. `null` when none is set. Not returned to customer
         * sessions. minLength: 1. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * Internal note about this customer. `null` when none is set. Not returned to customer
         * sessions. internal_note.anyOf[1] (Value): string. Internal note about this customer.
         * `null` when none is set. Not returned to customer sessions. internal_note.anyOf[2]
         * (Value): null. is_merchant_verified (Optional): boolean or null. Flag you set on the
         * customer, for example after checking ID in store. Promotion and delivery rules can match
         * it. Flint does not set it; it is unrelated to customer verifications, which prove a
         * buyer controls an email address. is_merchant_verified.anyOf[1] (Value): boolean. Flag
         * you set on the customer, for example after checking ID in store. Promotion and delivery
         * rules can match it. Flint does not set it; it is unrelated to customer verifications,
         * which prove a buyer controls an email address. is_merchant_verified.anyOf[2] (Value):
         * null. marketing_consent (Optional): {@link MarketingConsentPreviousAttributes} or null.
         * Current consent to receive the merchant’s marketing email. Absent until a grant is
         * recorded. A withdrawal retains the grant evidence. marketing_consent.anyOf[1] (Value):
         * {@link MarketingConsentPreviousAttributes}. marketing_consent.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. name (Optional): string or null. Customer
         * name. `null` when none is set. name.anyOf[1] (Value): string. Customer name. `null` when
         * none is set. name.anyOf[2] (Value): null. on_account (Optional): {@link
         * CustomerOnAccountPreviousAttributes} or null. The customer’s approval and credit limit
         * for orders placed on account. on_account.anyOf[1] (Value): {@link
         * CustomerOnAccountPreviousAttributes}. on_account.anyOf[2] (Value): null. origin
         * (Optional): string or null. `flint` for a customer created in Flint, or `imported` for a
         * customer imported from your payment provider account. Value enum: "flint",
         * "provider_dashboard", "imported". origin.anyOf[1] (Value): string. `flint` for a
         * customer created in Flint, or `imported` for a customer imported from your payment
         * provider account. Value enum: "flint", "provider_dashboard", "imported". origin.anyOf[2]
         * (Value): null. phone (Optional): string or null. Customer phone number. `null` when none
         * is set. phone.anyOf[1] (Value): string. Customer phone number. `null` when none is set.
         * phone.anyOf[2] (Value): null. price_list_id (Optional): string or null. ID of the
         * customer's direct wholesale price list. `null` when none is set. An inactive list can be
         * assigned but does not apply. Not returned to customer sessions. price_list_id.anyOf[1]
         * (Value): string. ID of the customer's direct wholesale price list. `null` when none is
         * set. An inactive list can be assigned but does not apply. Not returned to customer
         * sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
         * "prl_01KEZF7C00EH39P59GN3XMGS2Q". price_list_id.anyOf[2] (Value): null. purchases
         * (Optional): {@link CustomerPurchasesPreviousAttributes} or null. Paid order counts, most
         * recent purchase, and settlement totals computed when read. Present when expand includes
         * purchases. purchases.anyOf[1] (Value): {@link CustomerPurchasesPreviousAttributes}.
         * purchases.anyOf[2] (Value): null. receivables (Optional): {@link
         * CustomerReceivablesPreviousAttributes} or null. What this customer owes you on invoices:
         * the outstanding and overdue amounts, one balance per currency. Present only when
         * `expand` includes `receivables`. receivables.anyOf[1] (Value): {@link
         * CustomerReceivablesPreviousAttributes}. receivables.anyOf[2] (Value): null. segment
         * (Optional): string or null. Free-form label you assign, such as wholesale, so promotion
         * and delivery rules can match groups of customers. It is not an ID; Flint does not check
         * it against any resource. `null` when none is set. Not returned to customer sessions.
         * segment.anyOf[1] (Value): string. Free-form label you assign, such as wholesale, so
         * promotion and delivery rules can match groups of customers. It is not an ID; Flint does
         * not check it against any resource. `null` when none is set. Not returned to customer
         * sessions. segment.anyOf[2] (Value): null. shipping_address (Optional): {@link
         * AddressPreviousAttributes} or null. The customer's default shipping address: a copy of
         * the address of the saved address marked is_default_shipping. Read-only; change it
         * through /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no
         * saved address is the shipping default. shipping_address.anyOf[1] (Value): {@link
         * AddressPreviousAttributes}. shipping_address.anyOf[2] (Value): null. status (Optional):
         * string or null. Where the customer is in the deletion lifecycle. Value enum: "active",
         * "deletion_processing", "deleted". status.anyOf[1] (Value): string. Where the customer is
         * in the deletion lifecycle. Value enum: "active", "deletion_processing", "deleted".
         * status.anyOf[2] (Value): null. tax_exempt (Optional): boolean or null. Whether Flint
         * treats this customer as exempt from tax on their orders, so it skips tax calculation for
         * them. Not returned to customer sessions. tax_exempt.anyOf[1] (Value): boolean. Whether
         * Flint treats this customer as exempt from tax on their orders, so it skips tax
         * calculation for them. Not returned to customer sessions. tax_exempt.anyOf[2] (Value):
         * null. tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Legal
         * name, registered address and tax IDs printed on this customer's invoices and credit
         * notes. `null` when none is set. Always `null` for customer sessions.
         * tax_identity.anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}.
         * tax_identity.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the customer was created on. The customer and its subscriptions read the
         * clock's `frozen_at` as the current time. Present only for customers created on a test
         * clock. Not returned to customer sessions. test_clock_id.anyOf[1] (Value): string. ID of
         * the test clock the customer was created on. The customer and its subscriptions read the
         * clock's `frozen_at` as the current time. Present only for customers created on a test
         * clock. Not returned to customer sessions. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
         * test_clock_id.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339
         * timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current version of this resource's owned state. Send it as
         * `expected_version` when changing the resource to reject a stale write. version.anyOf[1]
         * (Value): integer. Current version of this resource's owned state. Send it as
         * `expected_version` when changing the resource to reject a stale write. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The customer's default billing address: a copy of the address of the saved address
             * marked is_default_billing. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location
             * at this address. `null` when no saved address is the billing default. anyOf[1]
             * (Value): {@link AddressPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_address"?: ((AddressPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Unique identifier for this customer, prefixed `cus_`. anyOf[1] (Value): string.
             * Unique identifier for this customer, prefixed `cus_`. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When this person became your customer. Null when unset. Available on merchant
             * responses. anyOf[1] (Value): string. When this person became your customer. Null
             * when unset. Available on merchant responses. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "customer_since_at"?: ((string) | (null));
            /**
             * ID of the invoice payment term that applies to this customer's invoices created with
             * `payment_due.type` set to `customer_default`. Absent when none is set. anyOf[1]
             * (Value): string. ID of the invoice payment term that applies to this customer's
             * invoices created with `payment_due.type` set to `customer_default`. Absent when none
             * is set. Example: "ipt_01KEZF7C0064N1V301BBMQ37R4". anyOf[2] (Value): null.
             */
            "default_invoice_payment_term_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `default_payment_method`; `null` when expanded
             * and there is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "default_payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer's default off-session payment method. Existing subscriptions keep
             * their own payment_method_id when the default changes. `null` when none is set.
             * anyOf[1] (Value): string. ID of the customer's default off-session payment method.
             * Existing subscriptions keep their own payment_method_id when the default changes.
             * `null` when none is set. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value):
             * null.
             */
            "default_payment_method_id"?: ((string) | (null));
            /**
             * Customer email. `null` when the customer has none. Unique among the environment's
             * customers. anyOf[1] (Value): string. Customer email. `null` when the customer has
             * none. Unique among the environment's customers. anyOf[2] (Value): null.
             */
            "email"?: ((string) | (null));
            /**
             * Caller-owned identifier for this customer in an external system. `null` when none is
             * set. Not returned to customer sessions. anyOf[1] (Value): string. Caller-owned
             * identifier for this customer in an external system. `null` when none is set. Not
             * returned to customer sessions. minLength: 1. maxLength: 255. Example:
             * "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Internal note about this customer. `null` when none is set. Not returned to customer
             * sessions. anyOf[1] (Value): string. Internal note about this customer. `null` when
             * none is set. Not returned to customer sessions. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Flag you set on the customer, for example after checking ID in store. Promotion and
             * delivery rules can match it. Flint does not set it; it is unrelated to customer
             * verifications, which prove a buyer controls an email address. anyOf[1] (Value):
             * boolean. Flag you set on the customer, for example after checking ID in store.
             * Promotion and delivery rules can match it. Flint does not set it; it is unrelated to
             * customer verifications, which prove a buyer controls an email address. anyOf[2]
             * (Value): null.
             */
            "is_merchant_verified"?: ((boolean) | (null));
            /**
             * Current consent to receive the merchant’s marketing email. Absent until a grant is
             * recorded. A withdrawal retains the grant evidence. anyOf[1] (Value): {@link
             * MarketingConsentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "marketing_consent"?: ((MarketingConsentPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Customer name. `null` when none is set. anyOf[1] (Value): string. Customer name.
             * `null` when none is set. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * The customer’s approval and credit limit for orders placed on account. anyOf[1]
             * (Value): {@link CustomerOnAccountPreviousAttributes}. anyOf[2] (Value): null.
             */
            "on_account"?: ((CustomerOnAccountPreviousAttributes) | (null));
            /**
             * `flint` for a customer created in Flint, or `imported` for a customer imported from
             * your payment provider account. Value enum: "flint", "provider_dashboard",
             * "imported". anyOf[1] (Value): string. `flint` for a customer created in Flint, or
             * `imported` for a customer imported from your payment provider account. Value enum:
             * "flint", "provider_dashboard", "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("flint" | "provider_dashboard" | "imported" | (string & {})) | (null));
            /**
             * Customer phone number. `null` when none is set. anyOf[1] (Value): string. Customer
             * phone number. `null` when none is set. anyOf[2] (Value): null.
             */
            "phone"?: ((string) | (null));
            /**
             * ID of the customer's direct wholesale price list. `null` when none is set. An
             * inactive list can be assigned but does not apply. Not returned to customer sessions.
             * anyOf[1] (Value): string. ID of the customer's direct wholesale price list. `null`
             * when none is set. An inactive list can be assigned but does not apply. Not returned
             * to customer sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
             * "prl_01KEZF7C00EH39P59GN3XMGS2Q". anyOf[2] (Value): null.
             */
            "price_list_id"?: ((string) | (null));
            /**
             * Paid order counts, most recent purchase, and settlement totals computed when read.
             * Present when expand includes purchases. anyOf[1] (Value): {@link
             * CustomerPurchasesPreviousAttributes}. anyOf[2] (Value): null.
             */
            "purchases"?: ((CustomerPurchasesPreviousAttributes) | (null));
            /**
             * What this customer owes you on invoices: the outstanding and overdue amounts, one
             * balance per currency. Present only when `expand` includes `receivables`. anyOf[1]
             * (Value): {@link CustomerReceivablesPreviousAttributes}. anyOf[2] (Value): null.
             */
            "receivables"?: ((CustomerReceivablesPreviousAttributes) | (null));
            /**
             * Free-form label you assign, such as wholesale, so promotion and delivery rules can
             * match groups of customers. It is not an ID; Flint does not check it against any
             * resource. `null` when none is set. Not returned to customer sessions. anyOf[1]
             * (Value): string. Free-form label you assign, such as wholesale, so promotion and
             * delivery rules can match groups of customers. It is not an ID; Flint does not check
             * it against any resource. `null` when none is set. Not returned to customer sessions.
             * anyOf[2] (Value): null.
             */
            "segment"?: ((string) | (null));
            /**
             * The customer's default shipping address: a copy of the address of the saved address
             * marked is_default_shipping. Read-only; change it through
             * /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved
             * address is the shipping default. anyOf[1] (Value): {@link
             * AddressPreviousAttributes}. anyOf[2] (Value): null.
             */
            "shipping_address"?: ((AddressPreviousAttributes) | (null));
            /**
             * Where the customer is in the deletion lifecycle. Value enum: "active",
             * "deletion_processing", "deleted". anyOf[1] (Value): string. Where the customer is in
             * the deletion lifecycle. Value enum: "active", "deletion_processing", "deleted".
             * anyOf[2] (Value): null.
             */
            "status"?: (("active" | "deletion_processing" | "deleted" | (string & {})) | (null));
            /**
             * Whether Flint treats this customer as exempt from tax on their orders, so it skips
             * tax calculation for them. Not returned to customer sessions. anyOf[1] (Value):
             * boolean. Whether Flint treats this customer as exempt from tax on their orders, so
             * it skips tax calculation for them. Not returned to customer sessions. anyOf[2]
             * (Value): null.
             */
            "tax_exempt"?: ((boolean) | (null));
            /**
             * Legal name, registered address and tax IDs printed on this customer's invoices and
             * credit notes. `null` when none is set. Always `null` for customer sessions. anyOf[1]
             * (Value): {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * ID of the test clock the customer was created on. The customer and its subscriptions
             * read the clock's `frozen_at` as the current time. Present only for customers created
             * on a test clock. Not returned to customer sessions. anyOf[1] (Value): string. ID of
             * the test clock the customer was created on. The customer and its subscriptions read
             * the clock's `frozen_at` as the current time. Present only for customers created on a
             * test clock. Not returned to customer sessions. Example:
             * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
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
    /** Value enum: "customer.updated". */
    "event_type"?: "customer.updated";
});
/** An email verification requested for linking guest purchases. */
export type CustomerVerification = {
    /** How the code was delivered. Value enum: "email". */
    "channel": "email" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * ID of the customer whose email this verification proves. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Unique identifier for this customer verification, prefixed `cver_`. Example:
     * "cver_01KEZF7C00E7S01991S7457CVK".
     */
    "customer_verification_id": string;
    /**
     * The email address that received the code: the customer's email when the verification was
     * created.
     */
    "email": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "expires_at": string;
    /** What the verification is for. Value enum: "link_guest_purchases". */
    "purpose": "link_guest_purchases" | (string & {});
    /**
     * pending while the code can be confirmed; confirmed while an unused proof can link purchases;
     * used after linking; expired when the code or proof expires. Value enum: "pending",
     * "confirmed", "used", "expired".
     */
    "status": "pending" | "confirmed" | "used" | "expired" | (string & {});
    /**
     * Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains
     * confirm while the code is pending; empty once confirmed, used, expired, or out of attempts.
     * Expiry is evaluated when Flint serves the response. [] enum: "confirm". [] (Value): string.
     * Value enum: "confirm".
     */
    "supported_actions": Array<"confirm" | (string & {})>;
};
/** A page of `CustomerVerification` objects. */
export type CustomerVerificationListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * CustomerVerification}. An email verification requested for linking guest purchases.
     */
    "data": Array<CustomerVerification>;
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
