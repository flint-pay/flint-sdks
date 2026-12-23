import type { ResponseMeta, ReturnActor } from './types-68.js';
import type { CustomerTaxID, CustomerTaxIDPreviousAttributes } from './types-19.js';
import type { TaxDefaultCalculation, TaxDefaultCalculationRequestInput } from './types-80.js';
import type { MerchantWebhookEnvelope } from './types-48.js';
import type { InputValue } from '../runtime.js';
import type { AdvanceTestClockRequestInput } from './types-0.js';
import type { CreateTestClockRequestInput } from './types-16.js';
import type { ExpandedOrderSummary, ExpandedOrderSummaryPreviousAttributes } from './types-28.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { CheckInTicketRequestInput } from './types-6.js';
import type { LookupTicketRequestInput } from './types-43.js';
import type { UpdateTicketRequestInput } from './types-85.js';
/** A taxing jurisdiction with its level, such as state or city, name, state, and country. */
export type TaxJurisdictionRequestModelInput = {
    /** Stable opaque Flint jurisdiction key used for equality and report grouping. minLength: 1. */
    "code": string;
    /**
     * ISO 3166-1 alpha-2 country code. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Example:
     * "US".
     */
    "country": string;
    /**
     * The level of government that imposes the tax. Value enum: "state", "county", "city",
     * "district", "country", "province".
     */
    "level": "state" | "county" | "city" | "district" | "country" | "province";
    /**
     * Name of the jurisdiction, up to 200 characters. Surrounding whitespace is trimmed before
     * length validation. A supplied value cannot be blank; use null where clearing is supported.
     * minLength: 1.
     */
    "name": string;
    /**
     * Two-letter US state at every level. Elsewhere, the ISO 3166-2 suffix (1 to 3 uppercase
     * letters or digits), required below country level and omitted at country level. minLength: 1.
     */
    "state"?: string;
};
/**
 * An independent registration for a country and optional subdivision, with a non-overlapping date
 * window. Scheduled and ended are derived from the UTC date at read time without advancing version
 * or sending a webhook. Removed is a final DELETE snapshot and is never listed.
 */
export type TaxRegistration = {
    /**
     * Country of registration: US, CA, GB, AU or NZ, or EU for a non-Union OSS registration that
     * covers all 27 member states. Uses ISO 3166-1 alpha-2 country codes. minLength: 2. maxLength:
     * 2. pattern: ^[A-Z]{2}$. Example: "US". Value enum: "US", "CA", "EU", "GB", "AU", "NZ".
     */
    "country": "US" | "CA" | "EU" | "GB" | "AU" | "NZ" | (string & {});
    /** When this registration was saved. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Last day the registration applies, inclusive. Flint checks it against each sale's local
     * date. Status and validation use the UTC date. `null` when the registration has no end date.
     * Format: date. Example: "2026-08-02".
     */
    "end_date": string | null;
    /**
     * Last four letters or digits of the registration number. The complete number is never
     * returned.
     */
    "registration_number_last4": string;
    /**
     * First day the registration applies, inclusive. Flint checks it against each sale's local
     * date. Status and validation use the UTC date. May be up to 365 days in the future. Format:
     * date. Example: "2026-08-02".
     */
    "start_date": string;
    /**
     * US state code or DC, or CA province BC, MB, QC or SK. Null when the registration is a
     * Canadian federal GST/HST registration or an EU, GB, AU or NZ registration. Date windows must
     * not overlap for the same country and state. Uses the US postal abbreviation from ISO
     * 3166-2:US (without the US- prefix). Value enum: "BC", "MB", "QC", "SK", "AL", "AK", "AZ",
     * "AR", "CA", "CO", "CT", "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA",
     * "ME", "MD", "MA", "MI", "MN", "MS", "MO", "NE", "NV", "NJ", "NM", "NY", "NC", "ND", "OH",
     * "OK", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY", null.
     */
    "state": "BC"
        | "MB"
        | "QC"
        | "SK"
        | "AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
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
        | "NE"
        | "NV"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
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
        | null
        | (string & {})
        | null;
    /**
     * Pending until confirmed; then scheduled before start_date, active within the inclusive date
     * window, and ended after end_date. Rejected when verification fails. Removed is returned only
     * by DELETE in its final snapshot. Value enum: "pending", "scheduled", "active", "ended",
     * "rejected", "removed".
     */
    "status": "pending" | "scheduled" | "active" | "ended" | "rejected" | "removed" | (string & {});
    /** Flint tax registration ID. Example: "trg_01KEZF7C008JBM8XMQB3J1FK7J". */
    "tax_registration_id": string;
    /** When this registration last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current resource version. Send as expected_version to reject a write based on an older
     * version. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A page of `TaxRegistration` objects. */
export type TaxRegistrationListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * TaxRegistration}. An independent registration for a country and optional subdivision, with a
     * non-overlapping date window. Scheduled and ended are derived from the UTC date at read time
     * without advancing version or sending a webhook. Removed is a final DELETE snapshot and is
     * never listed.
     */
    "data": Array<TaxRegistration>;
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
/** A response containing `TaxRegistration` data. */
export type TaxRegistrationResponse = {
    /**
     * Resource, collection, or operation result returned by this request. An independent
     * registration for a country and optional subdivision, with a non-overlapping date window.
     * Scheduled and ended are derived from the UTC date at read time without advancing version or
     * sending a webhook. Removed is a final DELETE snapshot and is never listed.
     */
    "data": TaxRegistration;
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
 * The buyer accounts for the tax under the reverse charge. Rows that carry it have
 * `taxability_reason` `reverse_charge` and no tax.
 */
export type TaxReverseCharge = {
    /**
     * The customer's tax ID the reverse charge relied on. Frozen once the order is paid;
     * recalculating tax before payment reads the customer's current tax IDs again. `null` when
     * external tax sent a reverse charge and the customer has no tax ID for that country. anyOf[1]
     * (Value): {@link CustomerTaxID}. A copy of one of the customer's `tax_identity.tax_ids`.
     * Frozen once the order is paid; recalculating tax before payment reads the customer again.
     * anyOf[2] (Value): null.
     */
    "customer_tax_id": ((CustomerTaxID) | (null));
};
export type TaxReverseChargePreviousAttributes = {
    /**
     * The customer's tax ID the reverse charge relied on. Frozen once the order is paid;
     * recalculating tax before payment reads the customer's current tax IDs again. `null` when
     * external tax sent a reverse charge and the customer has no tax ID for that country. anyOf[1]
     * (Value): {@link CustomerTaxIDPreviousAttributes}. anyOf[2] (Value): null.
     */
    "customer_tax_id"?: ((CustomerTaxIDPreviousAttributes) | (null));
};
/**
 * Tax settings: whether tax is calculated by default and the default tax categories for line items
 * and delivery charges.
 */
export type TaxSettings = {
    /**
     * The active tax calculation callback selected for this merchant and environment. Switching
     * IDs is atomic. Omitted when no callback is selected. minLength: 1. Example:
     * "tcb_01KEZF7C00N7SER74Y2E6D1ZGT".
     */
    "calculation_callback_id"?: string | null;
    /**
     * Replaced as a whole: send every field you want to keep. The calculation an order uses when
     * nothing sets its own: an order created with `POST /v1/orders` without `tax.calculation`, and
     * the orders of checkout sessions, payment links, and subscriptions that set none. A
     * `provided` default applies only to orders you create; the orders Flint creates use automatic
     * tax under it. Omitted when unset, which means automatic. The calculation an order uses when
     * its request leaves `tax.calculation` unset.
     */
    "default_calculation"?: TaxDefaultCalculation;
    /**
     * Charge category inherited by delivery methods that omit charge_tax_category. `null` when no
     * default is set; the category then follows the method type: shipping for shipments, delivery
     * for local delivery, and service_fee for pickup. Value enum: "service_fee", "shipping",
     * "delivery", "handling", "surcharge", null.
     */
    "default_delivery_tax_category"?: "service_fee" | "shipping" | "delivery" | "handling" | "surcharge" | null | (string & {}) | null;
    /**
     * Taxability of delivery charges for delivery methods that don't set `taxable`. Defaults to
     * true.
     */
    "default_delivery_taxable"?: boolean;
    /**
     * Whether new checkouts and orders calculate tax by default. This does not decide whether an
     * individual line item or delivery charge is taxable. Turning it on, or changing the default
     * calculation while it is on, needs what the default calculation uses: a selected tax
     * calculation callback for an external `callback` default, and an active tax connection for
     * any other, because the orders Flint creates use automatic tax under an automatic or
     * `provided` default.
     */
    "default_enabled"?: boolean;
    /**
     * Flint line-item tax category. Effective settings return general when unset, matching the tax
     * engine fallback. Value enum: "general", "physical_goods", "digital_goods", "software",
     * "saas", "services", "professional_services", "food", "prepared_food", "clothing",
     * "medical_goods", "admission".
     */
    "default_line_item_tax_category"?: "general"
        | "physical_goods"
        | "digital_goods"
        | "software"
        | "saas"
        | "services"
        | "professional_services"
        | "food"
        | "prepared_food"
        | "clothing"
        | "medical_goods"
        | "admission"
        | (string & {});
    /**
     * Price mode an order takes when it starts calculating tax without its own tax.calculation:
     * when it is created, from a checkout session or payment link, or when tax is turned on later.
     * additive (the default) adds tax to prices, and inclusive treats every line item and charge
     * price as including its tax. Subscription orders, including renewals, stay additive, and
     * orders that already calculate tax keep their mode. Value enum: "additive", "inclusive".
     */
    "default_price_mode"?: "additive" | "inclusive" | (string & {});
    /**
     * Automatic tax basis for delivery-method charges. Defaults to full_charge.
     * taxable_items_share taxes the charge in proportion to discounted gross taxable merchandise
     * in its fulfillment group, rounded half up. Explicit taxable:false wins. Direct order charges
     * and external tax are unchanged. Saved values take effect only when Flint enables this
     * capability; until then the full charge is used. Open orders use the setting at their next
     * calculation; committed tax keeps its basis. Value enum: "full_charge",
     * "taxable_items_share".
     */
    "delivery_charge_tax_basis"?: "full_charge" | "taxable_items_share" | (string & {});
};
/** Tax settings to change when updating settings. Send null for a category to clear it. */
export type TaxSettingsRequest = {
    /**
     * The active tax calculation callback selected for this merchant and environment. Switching
     * IDs is atomic. Omit to preserve the selection; send null to clear it. minLength: 1. Example:
     * "tcb_01KEZF7C00N7SER74Y2E6D1ZGT".
     */
    "calculation_callback_id"?: string | null;
    /**
     * Replaced as a whole: send every field you want to keep. The calculation an order uses when
     * nothing sets its own: an order created with `POST /v1/orders` without `tax.calculation`, and
     * the orders of checkout sessions, payment links, and subscriptions that set none. A
     * `provided` default applies only to orders you create; the orders Flint creates use automatic
     * tax under it. Send null to clear it, which means automatic. While `default_enabled` is on, a
     * `callback` default needs a selected tax calculation callback, and clearing
     * `calculation_callback_id` is refused; any other default needs an active tax connection.
     * anyOf[1] (Value): {@link TaxDefaultCalculation}. The calculation an order uses when its
     * request leaves `tax.calculation` unset. anyOf[2] (Value): null.
     */
    "default_calculation"?: ((TaxDefaultCalculation) | (null));
    /**
     * Charge category inherited by delivery methods that omit charge_tax_category. `null` when no
     * default is set; the category then follows the method type: shipping for shipments, delivery
     * for local delivery, and service_fee for pickup. Send null to clear it. Value enum:
     * "service_fee", "shipping", "delivery", "handling", "surcharge", null.
     */
    "default_delivery_tax_category"?: "service_fee" | "shipping" | "delivery" | "handling" | "surcharge" | null | (string & {}) | null;
    /**
     * Taxability of delivery charges for delivery methods that don't set `taxable`. Defaults to
     * true.
     */
    "default_delivery_taxable"?: boolean;
    /**
     * Whether new checkouts and orders calculate tax by default. This does not decide whether an
     * individual line item or delivery charge is taxable. Turning it on, or changing the default
     * calculation while it is on, needs what the default calculation uses: a selected tax
     * calculation callback for an external `callback` default, and an active tax connection for
     * any other, because the orders Flint creates use automatic tax under an automatic or
     * `provided` default.
     */
    "default_enabled"?: boolean;
    /**
     * Flint line-item tax category. Effective settings return general when unset, matching the tax
     * engine fallback. Send null to clear it. Value enum: "general", "physical_goods",
     * "digital_goods", "software", "saas", "services", "professional_services", "food",
     * "prepared_food", "clothing", "medical_goods", "admission", null.
     */
    "default_line_item_tax_category"?: "general"
        | "physical_goods"
        | "digital_goods"
        | "software"
        | "saas"
        | "services"
        | "professional_services"
        | "food"
        | "prepared_food"
        | "clothing"
        | "medical_goods"
        | "admission"
        | null
        | (string & {})
        | null;
    /**
     * Price mode an order takes when it starts calculating tax without its own tax.calculation:
     * when it is created, from a checkout session or payment link, or when tax is turned on later.
     * additive (the default) adds tax to prices, and inclusive treats every line item and charge
     * price as including its tax. Subscription orders, including renewals, stay additive, and
     * orders that already calculate tax keep their mode. Value enum: "additive", "inclusive".
     */
    "default_price_mode"?: "additive" | "inclusive" | (string & {});
    /**
     * Automatic tax basis for delivery-method charges. Defaults to full_charge.
     * taxable_items_share taxes the charge in proportion to discounted gross taxable merchandise
     * in its fulfillment group, rounded half up. Explicit taxable:false wins. Direct order charges
     * and external tax are unchanged. Saved values take effect only when Flint enables this
     * capability; until then the full charge is used. Open orders use the setting at their next
     * calculation; committed tax keeps its basis. Value enum: "full_charge",
     * "taxable_items_share".
     */
    "delivery_charge_tax_basis"?: "full_charge" | "taxable_items_share" | (string & {});
};
/** Tax settings to change when updating settings. Send null for a category to clear it. */
export type TaxSettingsRequestInput = {
    /**
     * The active tax calculation callback selected for this merchant and environment. Switching
     * IDs is atomic. Omit to preserve the selection; send null to clear it. minLength: 1. Example:
     * "tcb_01KEZF7C00N7SER74Y2E6D1ZGT".
     */
    "calculation_callback_id"?: string | null;
    /**
     * Replaced as a whole: send every field you want to keep. The calculation an order uses when
     * nothing sets its own: an order created with `POST /v1/orders` without `tax.calculation`, and
     * the orders of checkout sessions, payment links, and subscriptions that set none. A
     * `provided` default applies only to orders you create; the orders Flint creates use automatic
     * tax under it. Send null to clear it, which means automatic. While `default_enabled` is on, a
     * `callback` default needs a selected tax calculation callback, and clearing
     * `calculation_callback_id` is refused; any other default needs an active tax connection.
     * anyOf[1] (Value): {@link TaxDefaultCalculationRequestInput}. The calculation an order uses
     * when its request leaves `tax.calculation` unset. anyOf[2] (Value): null.
     */
    "default_calculation"?: ((TaxDefaultCalculationRequestInput) | (null));
    /**
     * Charge category inherited by delivery methods that omit charge_tax_category. `null` when no
     * default is set; the category then follows the method type: shipping for shipments, delivery
     * for local delivery, and service_fee for pickup. Send null to clear it. Value enum:
     * "service_fee", "shipping", "delivery", "handling", "surcharge", null.
     */
    "default_delivery_tax_category"?: "service_fee" | "shipping" | "delivery" | "handling" | "surcharge" | null;
    /**
     * Taxability of delivery charges for delivery methods that don't set `taxable`. Defaults to
     * true.
     */
    "default_delivery_taxable"?: boolean;
    /**
     * Whether new checkouts and orders calculate tax by default. This does not decide whether an
     * individual line item or delivery charge is taxable. Turning it on, or changing the default
     * calculation while it is on, needs what the default calculation uses: a selected tax
     * calculation callback for an external `callback` default, and an active tax connection for
     * any other, because the orders Flint creates use automatic tax under an automatic or
     * `provided` default.
     */
    "default_enabled"?: boolean;
    /**
     * Flint line-item tax category. Effective settings return general when unset, matching the tax
     * engine fallback. Send null to clear it. Value enum: "general", "physical_goods",
     * "digital_goods", "software", "saas", "services", "professional_services", "food",
     * "prepared_food", "clothing", "medical_goods", "admission", null.
     */
    "default_line_item_tax_category"?: "general"
        | "physical_goods"
        | "digital_goods"
        | "software"
        | "saas"
        | "services"
        | "professional_services"
        | "food"
        | "prepared_food"
        | "clothing"
        | "medical_goods"
        | "admission"
        | null;
    /**
     * Price mode an order takes when it starts calculating tax without its own tax.calculation:
     * when it is created, from a checkout session or payment link, or when tax is turned on later.
     * additive (the default) adds tax to prices, and inclusive treats every line item and charge
     * price as including its tax. Subscription orders, including renewals, stay additive, and
     * orders that already calculate tax keep their mode. Value enum: "additive", "inclusive".
     */
    "default_price_mode"?: "additive" | "inclusive";
    /**
     * Automatic tax basis for delivery-method charges. Defaults to full_charge.
     * taxable_items_share taxes the charge in proportion to discounted gross taxable merchandise
     * in its fulfillment group, rounded half up. Explicit taxable:false wins. Direct order charges
     * and external tax are unchanged. Saved values take effect only when Flint enables this
     * capability; until then the full charge is used. Open orders use the setting at their next
     * calculation; committed tax keeps its basis. Value enum: "full_charge",
     * "taxable_items_share".
     */
    "delivery_charge_tax_basis"?: "full_charge" | "taxable_items_share";
};
/**
 * A sandbox clock that customers created on it, and their subscriptions, read as the current time.
 */
export type TestClock = {
    /**
     * When the test clock was created, in real time. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at": string;
    /**
     * The time the test clock shows. Customers created on the clock, and their subscriptions,
     * treat it as the current time. After you advance the clock, `frozen_at` is the time you
     * advanced it to, while `status` is `advancing` and after. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "frozen_at": string;
    /**
     * Your label for the test clock. Omitted when you didn't set one. minLength: 1. maxLength:
     * 255.
     */
    "name"?: string;
    /**
     * Where the test clock is in its lifecycle. Read it before advancing, and after an advance
     * until it's `ready` or `failed`. Value enum: "ready", "advancing", "failed", "archived".
     */
    "status": "ready" | "advancing" | "failed" | "archived" | (string & {});
    /** Unique identifier for the test clock. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". */
    "test_clock_id": string;
    /**
     * When the test clock last changed, in real time. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
export type TestClockAdvancingEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "frozen_at": string;
            "name"?: string;
            "status": "ready" | "advancing" | "failed" | "archived" | (string & {});
            "test_clock_id": string;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "frozen_at"?: ((string) | (null));
            "name"?: ((string) | (null));
            "status"?: (("ready" | "advancing" | "failed" | "archived" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "test_clock.advancing";
})
    & {
    "event_type": "test_clock.advancing";
});
export type TestClockArchivedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "frozen_at": string;
            "name"?: string;
            "status": "ready" | "advancing" | "failed" | "archived" | (string & {});
            "test_clock_id": string;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "frozen_at"?: ((string) | (null));
            "name"?: ((string) | (null));
            "status"?: (("ready" | "advancing" | "failed" | "archived" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "test_clock.archived";
})
    & {
    "event_type": "test_clock.archived";
});
export type TestClockCreatedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "frozen_at": string;
            "name"?: string;
            "status": "ready" | "advancing" | "failed" | "archived" | (string & {});
            "test_clock_id": string;
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "test_clock.created";
})
    & {
    "event_type": "test_clock.created";
});
export type TestClockFailedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "frozen_at": string;
            "name"?: string;
            "status": "ready" | "advancing" | "failed" | "archived" | (string & {});
            "test_clock_id": string;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "frozen_at"?: ((string) | (null));
            "name"?: ((string) | (null));
            "status"?: (("ready" | "advancing" | "failed" | "archived" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "test_clock.failed";
})
    & {
    "event_type": "test_clock.failed";
});
/** A page of `TestClock` objects. */
export type TestClockListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * TestClock}. A sandbox clock that customers created on it, and their subscriptions, read as
     * the current time.
     */
    "data": Array<TestClock>;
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
export type TestClockReadyEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "frozen_at": string;
            "name"?: string;
            "status": "ready" | "advancing" | "failed" | "archived" | (string & {});
            "test_clock_id": string;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "frozen_at"?: ((string) | (null));
            "name"?: ((string) | (null));
            "status"?: (("ready" | "advancing" | "failed" | "archived" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "test_clock.ready";
})
    & {
    "event_type": "test_clock.ready";
});
/** A response containing `TestClock` data. */
export type TestClockResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A sandbox clock that
     * customers created on it, and their subscriptions, read as the current time.
     */
    "data": TestClock;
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
export type TestClocksAdvanceParams = (InputValue<AdvanceTestClockRequestInput>);
export type TestClocksCreateParams = (InputValue<CreateTestClockRequestInput>);
export type TestClocksDeleteParams = {
    /**
     * Optional version most recently read. A stale value fails with `VERSION_CONFLICT` and the
     * current version. Format: int64. minimum: 1. maximum: 9007199254740991.
     */
    "expected_version"?: InputValue<number>;
};
export type TestClocksGetParams = {};
export type TestClocksListParams = {
    /**
     * Filter by status. Omitted, the list leaves out archived rows; name archived to include them.
     * Values are trimmed and deduplicated in first-seen order; empty or unknown entries are
     * rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "ready",
     * "advancing", "failed", "archived". Value enum: "ready", "advancing", "failed", "archived".
     * anyOf[1] (Value): Array of string. minItems: 1. [] enum: "ready", "advancing", "failed",
     * "archived". anyOf[1][] (Value): string. Value enum: "ready", "advancing", "failed",
     * "archived". anyOf[2] (Value): string. Value enum: "ready", "advancing", "failed",
     * "archived".
     */
    "status"?: InputValue<("ready" | "advancing" | "failed" | "archived")
        | readonly ("ready" | "advancing" | "failed" | "archived")[]>;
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
/**
 * Settings for a text modifier group: whether input is required or multiline, and its length
 * limits.
 */
export type TextModifierConfig = {
    /**
     * Maximum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace.
     * Format: int32.
     */
    "max_length"?: number;
    /**
     * Minimum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace.
     * Format: int32.
     */
    "min_length"?: number;
    /** Whether the buyer's text can include line breaks. */
    "multiline": boolean;
    /**
     * Whether buyers must enter text for this group. A modifier set's required override takes
     * precedence.
     */
    "required": boolean;
};
/**
 * Send only text fields to change. Omitted fields keep their stored values. null clears min_length
 * or max_length. An empty object is invalid. The merged configuration is validated. minProperties:
 * 1.
 */
export type TextModifierConfigPatchRequest = {
    /**
     * Maximum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace.
     * Omit it to keep the current limit; send null to clear it. Format: int32. minimum: 1.
     * maximum: 500.
     */
    "max_length"?: number | null;
    /**
     * Minimum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace.
     * Omit it to keep the current minimum; send null to clear it. Format: int32. minimum: 0.
     */
    "min_length"?: number | null;
    /** Whether the buyer's text can include line breaks. */
    "multiline"?: boolean;
    /**
     * Whether buyers must enter text for this group. A modifier set's required override takes
     * precedence.
     */
    "required"?: boolean;
};
/**
 * Send only text fields to change. Omitted fields keep their stored values. null clears min_length
 * or max_length. An empty object is invalid. The merged configuration is validated. minProperties:
 * 1.
 */
export type TextModifierConfigPatchRequestInput = TextModifierConfigPatchRequest;
export type TextModifierConfigPreviousAttributes = {
    /**
     * Maximum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace.
     * anyOf[1] (Value): integer. Maximum length of the buyer's text in UTF-8 bytes after trimming
     * surrounding whitespace. Format: int32. anyOf[2] (Value): null.
     */
    "max_length"?: ((number) | (null));
    /**
     * Minimum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace.
     * anyOf[1] (Value): integer. Minimum length of the buyer's text in UTF-8 bytes after trimming
     * surrounding whitespace. Format: int32. anyOf[2] (Value): null.
     */
    "min_length"?: ((number) | (null));
    /**
     * Whether the buyer's text can include line breaks. anyOf[1] (Value): boolean. Whether the
     * buyer's text can include line breaks. anyOf[2] (Value): null.
     */
    "multiline"?: ((boolean) | (null));
    /**
     * Whether buyers must enter text for this group. A modifier set's required override takes
     * precedence. anyOf[1] (Value): boolean. Whether buyers must enter text for this group. A
     * modifier set's required override takes precedence. anyOf[2] (Value): null.
     */
    "required"?: ((boolean) | (null));
};
/**
 * Settings for a text modifier group when creating or updating one: required, multiline, and
 * length limits.
 */
export type TextModifierConfigRequest = {
    /**
     * Maximum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace,
     * from 1 to 500. Format: int32. minimum: 1. maximum: 500.
     */
    "max_length"?: number;
    /**
     * Minimum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace.
     * Must be 0 or more, and no more than `max_length`. Format: int32. minimum: 0.
     */
    "min_length"?: number;
    /** Whether the buyer's text can include line breaks. Default: false. */
    "multiline"?: boolean;
    /**
     * Whether buyers must enter text for this group. A modifier set's required override takes
     * precedence. Default: false.
     */
    "required"?: boolean;
};
/**
 * Settings for a text modifier group when creating or updating one: required, multiline, and
 * length limits.
 */
export type TextModifierConfigRequestInput = TextModifierConfigRequest;
/** Text a buyer entered for a text modifier group on an order line item. */
export type TextModifierRequest = {
    /**
     * Identifier of the text modifier group. For a group a modifier set owns (source: inline),
     * read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return
     * it. minLength: 1. Example: "mg_01KEZF7C00XKJJATARG7KDBYM9".
     */
    "modifier_group_id": string;
    /**
     * Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8
     * bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed
     * only when the group's `text.multiline` is true. minLength: 1.
     */
    "value": string;
};
/** Text a buyer entered for a text modifier group on an order line item. */
export type TextModifierRequestInput = TextModifierRequest;
export type TextModifierRequestPreviousAttributes = {
    /**
     * Identifier of the text modifier group. For a group a modifier set owns (source: inline),
     * read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return
     * it. anyOf[1] (Value): string. Identifier of the text modifier group. For a group a modifier
     * set owns (source: inline), read it through GET /v1/modifier-sets/{modifier_set_id};
     * /v1/modifier-groups doesn't return it. minLength: 1. Example:
     * "mg_01KEZF7C00XKJJATARG7KDBYM9". anyOf[2] (Value): null.
     */
    "modifier_group_id"?: ((string) | (null));
    /**
     * Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8
     * bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed
     * only when the group's `text.multiline` is true. anyOf[1] (Value): string. Text the buyer
     * entered. Flint trims surrounding whitespace, then checks the length in UTF-8 bytes against
     * the group's `text.min_length` and `text.max_length`. Line breaks are allowed only when the
     * group's `text.multiline` is true. minLength: 1. anyOf[2] (Value): null.
     */
    "value"?: ((string) | (null));
};
/** Colors and title applied to a payment link's checkout page. */
export type ThemeConfig = {
    /** Accent color of the checkout, such as #1A73E8. */
    "accent_color"?: string;
    /** Primary color of the checkout, such as #1A73E8. */
    "primary_color"?: string;
    /**
     * Title shown in place of the merchant’s business name. Use one line without line breaks,
     * tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or
     * angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike
     * spellings.
     */
    "title"?: string;
};
export type ThemeConfigPreviousAttributes = {
    /**
     * Accent color of the checkout, such as #1A73E8. anyOf[1] (Value): string. Accent color of the
     * checkout, such as #1A73E8. anyOf[2] (Value): null.
     */
    "accent_color"?: ((string) | (null));
    /**
     * Primary color of the checkout, such as #1A73E8. anyOf[1] (Value): string. Primary color of
     * the checkout, such as #1A73E8. anyOf[2] (Value): null.
     */
    "primary_color"?: ((string) | (null));
    /**
     * Title shown in place of the merchant’s business name. Use one line without line breaks,
     * tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or
     * angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike
     * spellings. anyOf[1] (Value): string. Title shown in place of the merchant’s business name.
     * Use one line without line breaks, tabs, invisible control characters, links, phone numbers,
     * email addresses, an @ sign, or angle brackets. Choose a name distinct from Flint Pay and its
     * teams, including look-alike spellings. anyOf[2] (Value): null.
     */
    "title"?: ((string) | (null));
};
/** Colors and title to apply to a checkout session's page. */
export type ThemeConfigRequestInput = {
    /** Accent color of the checkout, such as #1A73E8. minLength: 1. */
    "accent_color"?: string;
    /** Primary color of the checkout, such as #1A73E8. minLength: 1. */
    "primary_color"?: string;
    /**
     * Title shown in place of the merchant’s business name. Use one line without line breaks,
     * tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or
     * angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike
     * spellings. minLength: 1.
     */
    "title"?: string;
};
/**
 * An individual admission, a top-level child of an order. Merchant reads and webhooks never
 * include the bearer admission code.
 */
export type Ticket = {
    /**
     * The ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
     * bearer secret: only the paid checkout session's own paying credential receives it, on its
     * own order's tickets that aren't voided. A checkout credential from a launch URL a merchant
     * reads or requests after payment never does. Returned only to the checkout credential; never
     * in webhook payloads. minLength: 16.
     */
    "admission_code"?: string;
    /** Last four characters of the current admission code. */
    "admission_code_last4": string;
    /** Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200. */
    "attendee_name": string | null;
    /**
     * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there
     * is no check-in on record. Value enum: "admission_code", "manual". anyOf[1] (Value): string.
     * Value enum: "admission_code", "manual". anyOf[2] (Value): null.
     */
    "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
    /**
     * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there
     * is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "checked_in_at": string | null;
    /** When the ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Order summary, present only with expand=order. Requires commerce.orders.read. An order's
     * summary fields, including status, payment and refund status, and pricing and settlement
     * amounts, returned when the order is expanded.
     */
    "order"?: ExpandedOrderSummary;
    /** The order that purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /** The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
    "order_line_item_id": string;
    /** The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". */
    "payment_link_id": string;
    /**
     * The payment link's line item key at purchase. Use it with payment_link_id to identify the
     * tier when names repeat. Omitted when the order line has no stored key.
     */
    "payment_link_line_item_key"?: string;
    /** The admission lifecycle. Value enum: "issued", "checked_in", "voided". */
    "status": "issued" | "checked_in" | "voided" | (string & {});
    /**
     * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in", "void". []
     * (Value): string. Value enum: "check_in", "undo_check_in", "void".
     */
    "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
    /** Unique ticket identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". */
    "ticket_id": string;
    /**
     * The event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
     * entry.
     */
    "ticket_number": string;
    /** Name of the ticket tier on the purchased order line. */
    "tier_name"?: string;
    /** When the ticket last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
    /**
     * When the ticket was permanently voided. Null when the ticket has not been voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "voided_at": string | null;
};
export type TicketCheckedInEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "admission_code"?: string;
            "admission_code_last4": string;
            "attendee_name": string | null;
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at": string | null;
            "created_at": string;
            "order"?: ExpandedOrderSummary;
            "order_id": string;
            "order_line_item_id": string;
            "payment_link_id": string;
            "payment_link_line_item_key"?: string;
            "status": "issued" | "checked_in" | "voided" | (string & {});
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            "ticket_id": string;
            "ticket_number": string;
            "tier_name"?: string;
            "updated_at": string;
            "version": number;
            "voided_at": string | null;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "admission_code"?: ((string) | (null));
            "admission_code_last4"?: ((string) | (null));
            "attendee_name"?: ((string) | (null));
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_link_line_item_key"?: ((string) | (null));
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            "ticket_id"?: ((string) | (null));
            "ticket_number"?: ((string) | (null));
            "tier_name"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "ticket.checked_in";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "admission_code"?: string;
            "admission_code_last4": string;
            "attendee_name": string | null;
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at": string | null;
            "created_at": string;
            "order"?: ExpandedOrderSummary;
            "order_id": string;
            "order_line_item_id": string;
            "payment_link_id": string;
            "payment_link_line_item_key"?: string;
            "status": "issued" | "checked_in" | "voided" | (string & {});
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            "ticket_id": string;
            "ticket_number": string;
            "tier_name"?: string;
            "updated_at": string;
            "version": number;
            "voided_at": string | null;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "admission_code"?: ((string) | (null));
            "admission_code_last4"?: ((string) | (null));
            "attendee_name"?: ((string) | (null));
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_link_line_item_key"?: ((string) | (null));
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            "ticket_id"?: ((string) | (null));
            "ticket_number"?: ((string) | (null));
            "tier_name"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "ticket.checked_in";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "ticket.checked_in";
});
/**
 * The `ticket.checked_in` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type TicketCheckedInInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.admission_code (Optional): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. object.admission_code_last4 (Required): string. Last four
     * characters of the current admission code. object.attendee_name (Required): string or null.
     * Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * object.check_in_method (Required): string or null. How the ticket was admitted. Voiding a
     * ticket preserves its check-in method. Null when there is no check-in on record. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[1] (Value): string. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[2] (Value): null.
     * object.checked_in_at (Required): string or null. When the ticket was admitted. Voiding a
     * ticket preserves its check-in time. Null when there is no check-in on record. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. When the
     * ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.order
     * (Optional): {@link ExpandedOrderSummary}. Order summary, present only with expand=order.
     * Requires commerce.orders.read. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order_id (Required): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.order_line_item_id (Required): string. The
     * purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". object.payment_link_id
     * (Required): string. The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * object.payment_link_line_item_key (Optional): string. The payment link's line item key at
     * purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when
     * the order line has no stored key. object.status (Required): string. The admission lifecycle.
     * Value enum: "issued", "checked_in", "voided". object.supported_actions (Required): Array of
     * string. Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
     * "void". object.supported_actions[] (Value): string. Value enum: "check_in", "undo_check_in",
     * "void". object.ticket_id (Required): string. Unique ticket identity with the tkt_ prefix.
     * Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". object.ticket_number (Required): string. The
     * event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
     * entry. object.tier_name (Optional): string. Name of the ticket tier on the purchased order
     * line. object.updated_at (Required): string. When the ticket last changed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. object.voided_at (Required): string or null. When
     * the ticket was permanently voided. Null when the ticket has not been voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.admission_code (Optional): string or null. The
     * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A bearer
     * secret: only the paid checkout session's own paying credential receives it, on its own
     * order's tickets that aren't voided. A checkout credential from a launch URL a merchant reads
     * or requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. previous_attributes.admission_code.anyOf[1] (Value): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. previous_attributes.admission_code.anyOf[2] (Value): null.
     * previous_attributes.admission_code_last4 (Optional): string or null. Last four characters of
     * the current admission code. previous_attributes.admission_code_last4.anyOf[1] (Value):
     * string. Last four characters of the current admission code.
     * previous_attributes.admission_code_last4.anyOf[2] (Value): null.
     * previous_attributes.attendee_name (Optional): string or null. Optional attendee name. Null
     * when not supplied. previous_attributes.attendee_name.anyOf[1] (Value): string. Optional
     * attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * previous_attributes.attendee_name.anyOf[2] (Value): null.
     * previous_attributes.check_in_method (Optional): string or null. How the ticket was admitted.
     * Voiding a ticket preserves its check-in method. Null when there is no check-in on record.
     * Value enum: "admission_code", "manual". previous_attributes.check_in_method.anyOf[1]
     * (Value): string. Value enum: "admission_code", "manual".
     * previous_attributes.check_in_method.anyOf[2] (Value): null.
     * previous_attributes.checked_in_at (Optional): string or null. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * previous_attributes.checked_in_at.anyOf[1] (Value): string. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.checked_in_at.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. When the ticket was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the ticket was issued. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.order (Optional): {@link ExpandedOrderSummaryPreviousAttributes}
     * or null. Order summary, present only with expand=order. Requires commerce.orders.read.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The order that purchased this ticket. previous_attributes.order_id.anyOf[1]
     * (Value): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.order_line_item_id (Optional): string or null. The purchased ticket
     * tier. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The purchased ticket
     * tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * previous_attributes.order_line_item_id.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The event payment link.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. The event payment link.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_link_line_item_key (Optional): string or null.
     * The payment link's line item key at purchase. Use it with payment_link_id to identify the
     * tier when names repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[1] (Value): string. The payment link's
     * line item key at purchase. Use it with payment_link_id to identify the tier when names
     * repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. The admission lifecycle. Value enum:
     * "issued", "checked_in", "voided". previous_attributes.status.anyOf[1] (Value): string. The
     * admission lifecycle. Value enum: "issued", "checked_in", "voided".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions currently offered for this ticket. [] enum:
     * "check_in", "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Actions currently offered for this ticket. [] enum: "check_in",
     * "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1][] (Value): string.
     * Value enum: "check_in", "undo_check_in", "void".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.ticket_id
     * (Optional): string or null. Unique ticket identity with the tkt_ prefix.
     * previous_attributes.ticket_id.anyOf[1] (Value): string. Unique ticket identity with the tkt_
     * prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". previous_attributes.ticket_id.anyOf[2]
     * (Value): null. previous_attributes.ticket_number (Optional): string or null. The event
     * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[1] (Value): string. The event prefix and sequence,
     * such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[2] (Value): null. previous_attributes.tier_name
     * (Optional): string or null. Name of the ticket tier on the purchased order line.
     * previous_attributes.tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
     * purchased order line. previous_attributes.tier_name.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the ticket last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the ticket last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null. previous_attributes.voided_at (Optional): string or null. When the ticket was
     * permanently voided. Null when the ticket has not been voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the ticket was permanently
     * voided. Null when the ticket has not been voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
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
         * admission_code (Optional): string. The ticket's 16-character Crockford base32 admission
         * code, the value its QR code holds. A bearer secret: only the paid checkout session's own
         * paying credential receives it, on its own order's tickets that aren't voided. A checkout
         * credential from a launch URL a merchant reads or requests after payment never does.
         * Returned only to the checkout credential; never in webhook payloads. minLength: 16.
         * admission_code_last4 (Required): string. Last four characters of the current admission
         * code. attendee_name (Required): string or null. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. check_in_method (Required): string or null. How
         * the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there
         * is no check-in on record. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[1] (Value): string. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[2] (Value): null. checked_in_at (Required): string or null. When
         * the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there
         * is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at
         * (Required): string. When the ticket was issued. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary}. Order summary,
         * present only with expand=order. Requires commerce.orders.read. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order_id (Required): string. The order that
         * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_line_item_id
         * (Required): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * payment_link_id (Required): string. The event payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_line_item_key (Optional): string. The
         * payment link's line item key at purchase. Use it with payment_link_id to identify the
         * tier when names repeat. Omitted when the order line has no stored key. status
         * (Required): string. The admission lifecycle. Value enum: "issued", "checked_in",
         * "voided". supported_actions (Required): Array of string. Actions currently offered for
         * this ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions[] (Value):
         * string. Value enum: "check_in", "undo_check_in", "void". ticket_id (Required): string.
         * Unique ticket identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_number (Required): string. The event prefix and sequence, such as GAL001. Numbers
         * are never reused and do not authorize entry. tier_name (Optional): string. Name of the
         * ticket tier on the purchased order line. updated_at (Required): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1. voided_at
         * (Required): string or null. When the ticket was permanently voided. Null when the ticket
         * has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16.
             */
            "admission_code"?: string;
            /** Last four characters of the current admission code. */
            "admission_code_last4": string;
            /** Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200. */
            "attendee_name": string | null;
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "checked_in_at": string | null;
            /** When the ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded.
             */
            "order"?: ExpandedOrderSummary;
            /** The order that purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
            "order_line_item_id": string;
            /** The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". */
            "payment_link_id": string;
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             */
            "payment_link_line_item_key"?: string;
            /** The admission lifecycle. Value enum: "issued", "checked_in", "voided". */
            "status": "issued" | "checked_in" | "voided" | (string & {});
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". [] (Value): string. Value enum: "check_in", "undo_check_in", "void".
             */
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            /**
             * Unique ticket identity with the tkt_ prefix. Example:
             * "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
             */
            "ticket_id": string;
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry.
             */
            "ticket_number": string;
            /** Name of the ticket tier on the purchased order line. */
            "tier_name"?: string;
            /** When the ticket last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at": string | null;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. admission_code (Optional): string or null. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. admission_code.anyOf[1] (Value): string. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. minLength: 16. admission_code.anyOf[2] (Value):
         * null. admission_code_last4 (Optional): string or null. Last four characters of the
         * current admission code. admission_code_last4.anyOf[1] (Value): string. Last four
         * characters of the current admission code. admission_code_last4.anyOf[2] (Value): null.
         * attendee_name (Optional): string or null. Optional attendee name. Null when not
         * supplied. attendee_name.anyOf[1] (Value): string. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. attendee_name.anyOf[2] (Value): null.
         * check_in_method (Optional): string or null. How the ticket was admitted. Voiding a
         * ticket preserves its check-in method. Null when there is no check-in on record. Value
         * enum: "admission_code", "manual". check_in_method.anyOf[1] (Value): string. Value enum:
         * "admission_code", "manual". check_in_method.anyOf[2] (Value): null. checked_in_at
         * (Optional): string or null. When the ticket was admitted. Voiding a ticket preserves its
         * check-in time. Null when there is no check-in on record. checked_in_at.anyOf[1] (Value):
         * string. When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
         * when there is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * checked_in_at.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * ticket was issued. created_at.anyOf[1] (Value): string. When the ticket was issued.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * order (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Order summary,
         * present only with expand=order. Requires commerce.orders.read. order.anyOf[1] (Value):
         * {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order that purchased this ticket. order_id.anyOf[1]
         * (Value): string. The order that purchased this ticket. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The purchased ticket tier. order_line_item_id.anyOf[1]
         * (Value): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * order_line_item_id.anyOf[2] (Value): null. payment_link_id (Optional): string or null.
         * The event payment link. payment_link_id.anyOf[1] (Value): string. The event payment
         * link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null.
         * payment_link_line_item_key (Optional): string or null. The payment link's line item key
         * at purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted
         * when the order line has no stored key. payment_link_line_item_key.anyOf[1] (Value):
         * string. The payment link's line item key at purchase. Use it with payment_link_id to
         * identify the tier when names repeat. Omitted when the order line has no stored key.
         * payment_link_line_item_key.anyOf[2] (Value): null. status (Optional): string or null.
         * The admission lifecycle. Value enum: "issued", "checked_in", "voided". status.anyOf[1]
         * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in", "voided".
         * status.anyOf[2] (Value): null. supported_actions (Optional): Array of string or null.
         * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Actions currently offered for this
         * ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[2] (Value): null. ticket_id (Optional): string or null. Unique
         * ticket identity with the tkt_ prefix. ticket_id.anyOf[1] (Value): string. Unique ticket
         * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_id.anyOf[2] (Value): null. ticket_number (Optional): string or null. The event
         * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
         * entry. ticket_number.anyOf[1] (Value): string. The event prefix and sequence, such as
         * GAL001. Numbers are never reused and do not authorize entry. ticket_number.anyOf[2]
         * (Value): null. tier_name (Optional): string or null. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. When the ticket last changed. updated_at.anyOf[1] (Value): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string or null. When
         * the ticket was permanently voided. Null when the ticket has not been voided.
         * voided_at.anyOf[1] (Value): string. When the ticket was permanently voided. Null when
         * the ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. anyOf[1] (Value):
             * string. The ticket's 16-character Crockford base32 admission code, the value its QR
             * code holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16. anyOf[2]
             * (Value): null.
             */
            "admission_code"?: ((string) | (null));
            /**
             * Last four characters of the current admission code. anyOf[1] (Value): string. Last
             * four characters of the current admission code. anyOf[2] (Value): null.
             */
            "admission_code_last4"?: ((string) | (null));
            /**
             * Optional attendee name. Null when not supplied. anyOf[1] (Value): string. Optional
             * attendee name. Null when not supplied. minLength: 1. maxLength: 200. anyOf[2]
             * (Value): null.
             */
            "attendee_name"?: ((string) | (null));
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. anyOf[1] (Value): string. When the ticket was
             * admitted. Voiding a ticket preserves its check-in time. Null when there is no
             * check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "checked_in_at"?: ((string) | (null));
            /**
             * When the ticket was issued. anyOf[1] (Value): string. When the ticket was issued.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order that purchased this ticket. anyOf[1] (Value): string. The order that
             * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value):
             * null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The purchased ticket tier. anyOf[1] (Value): string. The purchased ticket tier.
             * Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The event payment link. anyOf[1] (Value): string. The event payment link. Example:
             * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             * anyOf[1] (Value): string. The payment link's line item key at purchase. Use it with
             * payment_link_id to identify the tier when names repeat. Omitted when the order line
             * has no stored key. anyOf[2] (Value): null.
             */
            "payment_link_line_item_key"?: ((string) | (null));
            /**
             * The admission lifecycle. Value enum: "issued", "checked_in", "voided". anyOf[1]
             * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in",
             * "voided". anyOf[2] (Value): null.
             */
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". anyOf[1] (Value): Array of string. Actions currently offered for this
             * ticket. [] enum: "check_in", "undo_check_in", "void". anyOf[1][] (Value): string.
             * Value enum: "check_in", "undo_check_in", "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            /**
             * Unique ticket identity with the tkt_ prefix. anyOf[1] (Value): string. Unique ticket
             * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". anyOf[2]
             * (Value): null.
             */
            "ticket_id"?: ((string) | (null));
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry. anyOf[1] (Value): string. The event prefix and sequence, such as
             * GAL001. Numbers are never reused and do not authorize entry. anyOf[2] (Value): null.
             */
            "ticket_number"?: ((string) | (null));
            /**
             * Name of the ticket tier on the purchased order line. anyOf[1] (Value): string. Name
             * of the ticket tier on the purchased order line. anyOf[2] (Value): null.
             */
            "tier_name"?: ((string) | (null));
            /**
             * When the ticket last changed. anyOf[1] (Value): string. When the ticket last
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
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * anyOf[1] (Value): string. When the ticket was permanently voided. Null when the
             * ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "ticket.checked_in". */
    "event_type"?: "ticket.checked_in";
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
 * The `ticket.checked_in` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type TicketCheckedInMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.admission_code (Optional): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. object.admission_code_last4 (Required): string. Last four
     * characters of the current admission code. object.attendee_name (Required): string or null.
     * Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * object.check_in_method (Required): string or null. How the ticket was admitted. Voiding a
     * ticket preserves its check-in method. Null when there is no check-in on record. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[1] (Value): string. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[2] (Value): null.
     * object.checked_in_at (Required): string or null. When the ticket was admitted. Voiding a
     * ticket preserves its check-in time. Null when there is no check-in on record. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. When the
     * ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.order
     * (Optional): {@link ExpandedOrderSummary}. Order summary, present only with expand=order.
     * Requires commerce.orders.read. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order_id (Required): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.order_line_item_id (Required): string. The
     * purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". object.payment_link_id
     * (Required): string. The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * object.payment_link_line_item_key (Optional): string. The payment link's line item key at
     * purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when
     * the order line has no stored key. object.status (Required): string. The admission lifecycle.
     * Value enum: "issued", "checked_in", "voided". object.supported_actions (Required): Array of
     * string. Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
     * "void". object.supported_actions[] (Value): string. Value enum: "check_in", "undo_check_in",
     * "void". object.ticket_id (Required): string. Unique ticket identity with the tkt_ prefix.
     * Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". object.ticket_number (Required): string. The
     * event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
     * entry. object.tier_name (Optional): string. Name of the ticket tier on the purchased order
     * line. object.updated_at (Required): string. When the ticket last changed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. object.voided_at (Required): string or null. When
     * the ticket was permanently voided. Null when the ticket has not been voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.admission_code (Optional): string or null. The
     * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A bearer
     * secret: only the paid checkout session's own paying credential receives it, on its own
     * order's tickets that aren't voided. A checkout credential from a launch URL a merchant reads
     * or requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. previous_attributes.admission_code.anyOf[1] (Value): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. previous_attributes.admission_code.anyOf[2] (Value): null.
     * previous_attributes.admission_code_last4 (Optional): string or null. Last four characters of
     * the current admission code. previous_attributes.admission_code_last4.anyOf[1] (Value):
     * string. Last four characters of the current admission code.
     * previous_attributes.admission_code_last4.anyOf[2] (Value): null.
     * previous_attributes.attendee_name (Optional): string or null. Optional attendee name. Null
     * when not supplied. previous_attributes.attendee_name.anyOf[1] (Value): string. Optional
     * attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * previous_attributes.attendee_name.anyOf[2] (Value): null.
     * previous_attributes.check_in_method (Optional): string or null. How the ticket was admitted.
     * Voiding a ticket preserves its check-in method. Null when there is no check-in on record.
     * Value enum: "admission_code", "manual". previous_attributes.check_in_method.anyOf[1]
     * (Value): string. Value enum: "admission_code", "manual".
     * previous_attributes.check_in_method.anyOf[2] (Value): null.
     * previous_attributes.checked_in_at (Optional): string or null. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * previous_attributes.checked_in_at.anyOf[1] (Value): string. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.checked_in_at.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. When the ticket was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the ticket was issued. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.order (Optional): {@link ExpandedOrderSummaryPreviousAttributes}
     * or null. Order summary, present only with expand=order. Requires commerce.orders.read.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The order that purchased this ticket. previous_attributes.order_id.anyOf[1]
     * (Value): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.order_line_item_id (Optional): string or null. The purchased ticket
     * tier. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The purchased ticket
     * tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * previous_attributes.order_line_item_id.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The event payment link.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. The event payment link.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_link_line_item_key (Optional): string or null.
     * The payment link's line item key at purchase. Use it with payment_link_id to identify the
     * tier when names repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[1] (Value): string. The payment link's
     * line item key at purchase. Use it with payment_link_id to identify the tier when names
     * repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. The admission lifecycle. Value enum:
     * "issued", "checked_in", "voided". previous_attributes.status.anyOf[1] (Value): string. The
     * admission lifecycle. Value enum: "issued", "checked_in", "voided".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions currently offered for this ticket. [] enum:
     * "check_in", "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Actions currently offered for this ticket. [] enum: "check_in",
     * "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1][] (Value): string.
     * Value enum: "check_in", "undo_check_in", "void".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.ticket_id
     * (Optional): string or null. Unique ticket identity with the tkt_ prefix.
     * previous_attributes.ticket_id.anyOf[1] (Value): string. Unique ticket identity with the tkt_
     * prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". previous_attributes.ticket_id.anyOf[2]
     * (Value): null. previous_attributes.ticket_number (Optional): string or null. The event
     * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[1] (Value): string. The event prefix and sequence,
     * such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[2] (Value): null. previous_attributes.tier_name
     * (Optional): string or null. Name of the ticket tier on the purchased order line.
     * previous_attributes.tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
     * purchased order line. previous_attributes.tier_name.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the ticket last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the ticket last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null. previous_attributes.voided_at (Optional): string or null. When the ticket was
     * permanently voided. Null when the ticket has not been voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the ticket was permanently
     * voided. Null when the ticket has not been voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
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
         * admission_code (Optional): string. The ticket's 16-character Crockford base32 admission
         * code, the value its QR code holds. A bearer secret: only the paid checkout session's own
         * paying credential receives it, on its own order's tickets that aren't voided. A checkout
         * credential from a launch URL a merchant reads or requests after payment never does.
         * Returned only to the checkout credential; never in webhook payloads. minLength: 16.
         * admission_code_last4 (Required): string. Last four characters of the current admission
         * code. attendee_name (Required): string or null. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. check_in_method (Required): string or null. How
         * the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there
         * is no check-in on record. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[1] (Value): string. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[2] (Value): null. checked_in_at (Required): string or null. When
         * the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there
         * is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at
         * (Required): string. When the ticket was issued. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary}. Order summary,
         * present only with expand=order. Requires commerce.orders.read. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order_id (Required): string. The order that
         * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_line_item_id
         * (Required): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * payment_link_id (Required): string. The event payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_line_item_key (Optional): string. The
         * payment link's line item key at purchase. Use it with payment_link_id to identify the
         * tier when names repeat. Omitted when the order line has no stored key. status
         * (Required): string. The admission lifecycle. Value enum: "issued", "checked_in",
         * "voided". supported_actions (Required): Array of string. Actions currently offered for
         * this ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions[] (Value):
         * string. Value enum: "check_in", "undo_check_in", "void". ticket_id (Required): string.
         * Unique ticket identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_number (Required): string. The event prefix and sequence, such as GAL001. Numbers
         * are never reused and do not authorize entry. tier_name (Optional): string. Name of the
         * ticket tier on the purchased order line. updated_at (Required): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1. voided_at
         * (Required): string or null. When the ticket was permanently voided. Null when the ticket
         * has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16.
             */
            "admission_code"?: string;
            /** Last four characters of the current admission code. */
            "admission_code_last4": string;
            /** Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200. */
            "attendee_name": string | null;
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "checked_in_at": string | null;
            /** When the ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded.
             */
            "order"?: ExpandedOrderSummary;
            /** The order that purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
            "order_line_item_id": string;
            /** The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". */
            "payment_link_id": string;
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             */
            "payment_link_line_item_key"?: string;
            /** The admission lifecycle. Value enum: "issued", "checked_in", "voided". */
            "status": "issued" | "checked_in" | "voided" | (string & {});
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". [] (Value): string. Value enum: "check_in", "undo_check_in", "void".
             */
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            /**
             * Unique ticket identity with the tkt_ prefix. Example:
             * "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
             */
            "ticket_id": string;
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry.
             */
            "ticket_number": string;
            /** Name of the ticket tier on the purchased order line. */
            "tier_name"?: string;
            /** When the ticket last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at": string | null;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. admission_code (Optional): string or null. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. admission_code.anyOf[1] (Value): string. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. minLength: 16. admission_code.anyOf[2] (Value):
         * null. admission_code_last4 (Optional): string or null. Last four characters of the
         * current admission code. admission_code_last4.anyOf[1] (Value): string. Last four
         * characters of the current admission code. admission_code_last4.anyOf[2] (Value): null.
         * attendee_name (Optional): string or null. Optional attendee name. Null when not
         * supplied. attendee_name.anyOf[1] (Value): string. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. attendee_name.anyOf[2] (Value): null.
         * check_in_method (Optional): string or null. How the ticket was admitted. Voiding a
         * ticket preserves its check-in method. Null when there is no check-in on record. Value
         * enum: "admission_code", "manual". check_in_method.anyOf[1] (Value): string. Value enum:
         * "admission_code", "manual". check_in_method.anyOf[2] (Value): null. checked_in_at
         * (Optional): string or null. When the ticket was admitted. Voiding a ticket preserves its
         * check-in time. Null when there is no check-in on record. checked_in_at.anyOf[1] (Value):
         * string. When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
         * when there is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * checked_in_at.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * ticket was issued. created_at.anyOf[1] (Value): string. When the ticket was issued.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * order (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Order summary,
         * present only with expand=order. Requires commerce.orders.read. order.anyOf[1] (Value):
         * {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order that purchased this ticket. order_id.anyOf[1]
         * (Value): string. The order that purchased this ticket. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The purchased ticket tier. order_line_item_id.anyOf[1]
         * (Value): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * order_line_item_id.anyOf[2] (Value): null. payment_link_id (Optional): string or null.
         * The event payment link. payment_link_id.anyOf[1] (Value): string. The event payment
         * link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null.
         * payment_link_line_item_key (Optional): string or null. The payment link's line item key
         * at purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted
         * when the order line has no stored key. payment_link_line_item_key.anyOf[1] (Value):
         * string. The payment link's line item key at purchase. Use it with payment_link_id to
         * identify the tier when names repeat. Omitted when the order line has no stored key.
         * payment_link_line_item_key.anyOf[2] (Value): null. status (Optional): string or null.
         * The admission lifecycle. Value enum: "issued", "checked_in", "voided". status.anyOf[1]
         * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in", "voided".
         * status.anyOf[2] (Value): null. supported_actions (Optional): Array of string or null.
         * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Actions currently offered for this
         * ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[2] (Value): null. ticket_id (Optional): string or null. Unique
         * ticket identity with the tkt_ prefix. ticket_id.anyOf[1] (Value): string. Unique ticket
         * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_id.anyOf[2] (Value): null. ticket_number (Optional): string or null. The event
         * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
         * entry. ticket_number.anyOf[1] (Value): string. The event prefix and sequence, such as
         * GAL001. Numbers are never reused and do not authorize entry. ticket_number.anyOf[2]
         * (Value): null. tier_name (Optional): string or null. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. When the ticket last changed. updated_at.anyOf[1] (Value): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string or null. When
         * the ticket was permanently voided. Null when the ticket has not been voided.
         * voided_at.anyOf[1] (Value): string. When the ticket was permanently voided. Null when
         * the ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. anyOf[1] (Value):
             * string. The ticket's 16-character Crockford base32 admission code, the value its QR
             * code holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16. anyOf[2]
             * (Value): null.
             */
            "admission_code"?: ((string) | (null));
            /**
             * Last four characters of the current admission code. anyOf[1] (Value): string. Last
             * four characters of the current admission code. anyOf[2] (Value): null.
             */
            "admission_code_last4"?: ((string) | (null));
            /**
             * Optional attendee name. Null when not supplied. anyOf[1] (Value): string. Optional
             * attendee name. Null when not supplied. minLength: 1. maxLength: 200. anyOf[2]
             * (Value): null.
             */
            "attendee_name"?: ((string) | (null));
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. anyOf[1] (Value): string. When the ticket was
             * admitted. Voiding a ticket preserves its check-in time. Null when there is no
             * check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "checked_in_at"?: ((string) | (null));
            /**
             * When the ticket was issued. anyOf[1] (Value): string. When the ticket was issued.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order that purchased this ticket. anyOf[1] (Value): string. The order that
             * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value):
             * null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The purchased ticket tier. anyOf[1] (Value): string. The purchased ticket tier.
             * Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The event payment link. anyOf[1] (Value): string. The event payment link. Example:
             * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             * anyOf[1] (Value): string. The payment link's line item key at purchase. Use it with
             * payment_link_id to identify the tier when names repeat. Omitted when the order line
             * has no stored key. anyOf[2] (Value): null.
             */
            "payment_link_line_item_key"?: ((string) | (null));
            /**
             * The admission lifecycle. Value enum: "issued", "checked_in", "voided". anyOf[1]
             * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in",
             * "voided". anyOf[2] (Value): null.
             */
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". anyOf[1] (Value): Array of string. Actions currently offered for this
             * ticket. [] enum: "check_in", "undo_check_in", "void". anyOf[1][] (Value): string.
             * Value enum: "check_in", "undo_check_in", "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            /**
             * Unique ticket identity with the tkt_ prefix. anyOf[1] (Value): string. Unique ticket
             * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". anyOf[2]
             * (Value): null.
             */
            "ticket_id"?: ((string) | (null));
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry. anyOf[1] (Value): string. The event prefix and sequence, such as
             * GAL001. Numbers are never reused and do not authorize entry. anyOf[2] (Value): null.
             */
            "ticket_number"?: ((string) | (null));
            /**
             * Name of the ticket tier on the purchased order line. anyOf[1] (Value): string. Name
             * of the ticket tier on the purchased order line. anyOf[2] (Value): null.
             */
            "tier_name"?: ((string) | (null));
            /**
             * When the ticket last changed. anyOf[1] (Value): string. When the ticket last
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
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * anyOf[1] (Value): string. When the ticket was permanently voided. Null when the
             * ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "ticket.checked_in". */
    "event_type"?: "ticket.checked_in";
});
export type TicketCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "admission_code"?: string;
            "admission_code_last4": string;
            "attendee_name": string | null;
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at": string | null;
            "created_at": string;
            "order"?: ExpandedOrderSummary;
            "order_id": string;
            "order_line_item_id": string;
            "payment_link_id": string;
            "payment_link_line_item_key"?: string;
            "status": "issued" | "checked_in" | "voided" | (string & {});
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            "ticket_id": string;
            "ticket_number": string;
            "tier_name"?: string;
            "updated_at": string;
            "version": number;
            "voided_at": string | null;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "ticket.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "admission_code"?: string;
            "admission_code_last4": string;
            "attendee_name": string | null;
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at": string | null;
            "created_at": string;
            "order"?: ExpandedOrderSummary;
            "order_id": string;
            "order_line_item_id": string;
            "payment_link_id": string;
            "payment_link_line_item_key"?: string;
            "status": "issued" | "checked_in" | "voided" | (string & {});
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            "ticket_id": string;
            "ticket_number": string;
            "tier_name"?: string;
            "updated_at": string;
            "version": number;
            "voided_at": string | null;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "ticket.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "ticket.created";
});
/**
 * The `ticket.created` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type TicketCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.admission_code (Optional): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. object.admission_code_last4 (Required): string. Last four
     * characters of the current admission code. object.attendee_name (Required): string or null.
     * Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * object.check_in_method (Required): string or null. How the ticket was admitted. Voiding a
     * ticket preserves its check-in method. Null when there is no check-in on record. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[1] (Value): string. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[2] (Value): null.
     * object.checked_in_at (Required): string or null. When the ticket was admitted. Voiding a
     * ticket preserves its check-in time. Null when there is no check-in on record. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. When the
     * ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.order
     * (Optional): {@link ExpandedOrderSummary}. Order summary, present only with expand=order.
     * Requires commerce.orders.read. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order_id (Required): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.order_line_item_id (Required): string. The
     * purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". object.payment_link_id
     * (Required): string. The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * object.payment_link_line_item_key (Optional): string. The payment link's line item key at
     * purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when
     * the order line has no stored key. object.status (Required): string. The admission lifecycle.
     * Value enum: "issued", "checked_in", "voided". object.supported_actions (Required): Array of
     * string. Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
     * "void". object.supported_actions[] (Value): string. Value enum: "check_in", "undo_check_in",
     * "void". object.ticket_id (Required): string. Unique ticket identity with the tkt_ prefix.
     * Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". object.ticket_number (Required): string. The
     * event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
     * entry. object.tier_name (Optional): string. Name of the ticket tier on the purchased order
     * line. object.updated_at (Required): string. When the ticket last changed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. object.voided_at (Required): string or null. When
     * the ticket was permanently voided. Null when the ticket has not been voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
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
         * admission_code (Optional): string. The ticket's 16-character Crockford base32 admission
         * code, the value its QR code holds. A bearer secret: only the paid checkout session's own
         * paying credential receives it, on its own order's tickets that aren't voided. A checkout
         * credential from a launch URL a merchant reads or requests after payment never does.
         * Returned only to the checkout credential; never in webhook payloads. minLength: 16.
         * admission_code_last4 (Required): string. Last four characters of the current admission
         * code. attendee_name (Required): string or null. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. check_in_method (Required): string or null. How
         * the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there
         * is no check-in on record. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[1] (Value): string. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[2] (Value): null. checked_in_at (Required): string or null. When
         * the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there
         * is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at
         * (Required): string. When the ticket was issued. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary}. Order summary,
         * present only with expand=order. Requires commerce.orders.read. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order_id (Required): string. The order that
         * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_line_item_id
         * (Required): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * payment_link_id (Required): string. The event payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_line_item_key (Optional): string. The
         * payment link's line item key at purchase. Use it with payment_link_id to identify the
         * tier when names repeat. Omitted when the order line has no stored key. status
         * (Required): string. The admission lifecycle. Value enum: "issued", "checked_in",
         * "voided". supported_actions (Required): Array of string. Actions currently offered for
         * this ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions[] (Value):
         * string. Value enum: "check_in", "undo_check_in", "void". ticket_id (Required): string.
         * Unique ticket identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_number (Required): string. The event prefix and sequence, such as GAL001. Numbers
         * are never reused and do not authorize entry. tier_name (Optional): string. Name of the
         * ticket tier on the purchased order line. updated_at (Required): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1. voided_at
         * (Required): string or null. When the ticket was permanently voided. Null when the ticket
         * has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16.
             */
            "admission_code"?: string;
            /** Last four characters of the current admission code. */
            "admission_code_last4": string;
            /** Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200. */
            "attendee_name": string | null;
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "checked_in_at": string | null;
            /** When the ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded.
             */
            "order"?: ExpandedOrderSummary;
            /** The order that purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
            "order_line_item_id": string;
            /** The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". */
            "payment_link_id": string;
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             */
            "payment_link_line_item_key"?: string;
            /** The admission lifecycle. Value enum: "issued", "checked_in", "voided". */
            "status": "issued" | "checked_in" | "voided" | (string & {});
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". [] (Value): string. Value enum: "check_in", "undo_check_in", "void".
             */
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            /**
             * Unique ticket identity with the tkt_ prefix. Example:
             * "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
             */
            "ticket_id": string;
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry.
             */
            "ticket_number": string;
            /** Name of the ticket tier on the purchased order line. */
            "tier_name"?: string;
            /** When the ticket last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at": string | null;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "ticket.created". */
    "event_type"?: "ticket.created";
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
 * The `ticket.created` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type TicketCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.admission_code (Optional): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. object.admission_code_last4 (Required): string. Last four
     * characters of the current admission code. object.attendee_name (Required): string or null.
     * Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * object.check_in_method (Required): string or null. How the ticket was admitted. Voiding a
     * ticket preserves its check-in method. Null when there is no check-in on record. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[1] (Value): string. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[2] (Value): null.
     * object.checked_in_at (Required): string or null. When the ticket was admitted. Voiding a
     * ticket preserves its check-in time. Null when there is no check-in on record. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. When the
     * ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.order
     * (Optional): {@link ExpandedOrderSummary}. Order summary, present only with expand=order.
     * Requires commerce.orders.read. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order_id (Required): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.order_line_item_id (Required): string. The
     * purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". object.payment_link_id
     * (Required): string. The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * object.payment_link_line_item_key (Optional): string. The payment link's line item key at
     * purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when
     * the order line has no stored key. object.status (Required): string. The admission lifecycle.
     * Value enum: "issued", "checked_in", "voided". object.supported_actions (Required): Array of
     * string. Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
     * "void". object.supported_actions[] (Value): string. Value enum: "check_in", "undo_check_in",
     * "void". object.ticket_id (Required): string. Unique ticket identity with the tkt_ prefix.
     * Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". object.ticket_number (Required): string. The
     * event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
     * entry. object.tier_name (Optional): string. Name of the ticket tier on the purchased order
     * line. object.updated_at (Required): string. When the ticket last changed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. object.voided_at (Required): string or null. When
     * the ticket was permanently voided. Null when the ticket has not been voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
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
         * admission_code (Optional): string. The ticket's 16-character Crockford base32 admission
         * code, the value its QR code holds. A bearer secret: only the paid checkout session's own
         * paying credential receives it, on its own order's tickets that aren't voided. A checkout
         * credential from a launch URL a merchant reads or requests after payment never does.
         * Returned only to the checkout credential; never in webhook payloads. minLength: 16.
         * admission_code_last4 (Required): string. Last four characters of the current admission
         * code. attendee_name (Required): string or null. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. check_in_method (Required): string or null. How
         * the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there
         * is no check-in on record. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[1] (Value): string. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[2] (Value): null. checked_in_at (Required): string or null. When
         * the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there
         * is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at
         * (Required): string. When the ticket was issued. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary}. Order summary,
         * present only with expand=order. Requires commerce.orders.read. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order_id (Required): string. The order that
         * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_line_item_id
         * (Required): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * payment_link_id (Required): string. The event payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_line_item_key (Optional): string. The
         * payment link's line item key at purchase. Use it with payment_link_id to identify the
         * tier when names repeat. Omitted when the order line has no stored key. status
         * (Required): string. The admission lifecycle. Value enum: "issued", "checked_in",
         * "voided". supported_actions (Required): Array of string. Actions currently offered for
         * this ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions[] (Value):
         * string. Value enum: "check_in", "undo_check_in", "void". ticket_id (Required): string.
         * Unique ticket identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_number (Required): string. The event prefix and sequence, such as GAL001. Numbers
         * are never reused and do not authorize entry. tier_name (Optional): string. Name of the
         * ticket tier on the purchased order line. updated_at (Required): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1. voided_at
         * (Required): string or null. When the ticket was permanently voided. Null when the ticket
         * has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16.
             */
            "admission_code"?: string;
            /** Last four characters of the current admission code. */
            "admission_code_last4": string;
            /** Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200. */
            "attendee_name": string | null;
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "checked_in_at": string | null;
            /** When the ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded.
             */
            "order"?: ExpandedOrderSummary;
            /** The order that purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
            "order_line_item_id": string;
            /** The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". */
            "payment_link_id": string;
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             */
            "payment_link_line_item_key"?: string;
            /** The admission lifecycle. Value enum: "issued", "checked_in", "voided". */
            "status": "issued" | "checked_in" | "voided" | (string & {});
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". [] (Value): string. Value enum: "check_in", "undo_check_in", "void".
             */
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            /**
             * Unique ticket identity with the tkt_ prefix. Example:
             * "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
             */
            "ticket_id": string;
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry.
             */
            "ticket_number": string;
            /** Name of the ticket tier on the purchased order line. */
            "tier_name"?: string;
            /** When the ticket last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at": string | null;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "ticket.created". */
    "event_type"?: "ticket.created";
});
/** A page of `Ticket` objects. */
export type TicketListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * Ticket}. An individual admission, a top-level child of an order. Merchant reads and webhooks
     * never include the bearer admission code.
     */
    "data": Array<Ticket>;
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
 * A ticket found by its admission code. An individual admission, a top-level child of an order.
 * Merchant reads and webhooks never include the bearer admission code.
 */
export type TicketLookup = (Exclude<Ticket & object, readonly unknown[]>)
    & ({
    /**
     * Event details available to Dashboard check-in staff for a verified code. The event a
     * verified ticket belongs to.
     */
    "event"?: TicketLookupEvent;
});
/** The event a verified ticket belongs to. */
export type TicketLookupEvent = {
    /**
     * When the event starts. Omitted when no date is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "event_at"?: string;
    /** The event name. */
    "name": string;
    /** IANA time zone of the event. Omitted when no time zone is set. */
    "timezone"?: string;
};
/** A response containing `TicketLookup` data. */
export type TicketLookupResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A ticket found by its
     * admission code. An individual admission, a top-level child of an order. Merchant reads and
     * webhooks never include the bearer admission code.
     */
    "data": TicketLookup;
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
/** A response containing `Ticket` data. */
export type TicketResponse = {
    /**
     * Resource, collection, or operation result returned by this request. An individual admission,
     * a top-level child of an order. Merchant reads and webhooks never include the bearer
     * admission code.
     */
    "data": Ticket;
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
export type TicketUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "admission_code"?: string;
            "admission_code_last4": string;
            "attendee_name": string | null;
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at": string | null;
            "created_at": string;
            "order"?: ExpandedOrderSummary;
            "order_id": string;
            "order_line_item_id": string;
            "payment_link_id": string;
            "payment_link_line_item_key"?: string;
            "status": "issued" | "checked_in" | "voided" | (string & {});
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            "ticket_id": string;
            "ticket_number": string;
            "tier_name"?: string;
            "updated_at": string;
            "version": number;
            "voided_at": string | null;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "admission_code"?: ((string) | (null));
            "admission_code_last4"?: ((string) | (null));
            "attendee_name"?: ((string) | (null));
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_link_line_item_key"?: ((string) | (null));
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            "ticket_id"?: ((string) | (null));
            "ticket_number"?: ((string) | (null));
            "tier_name"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "ticket.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "admission_code"?: string;
            "admission_code_last4": string;
            "attendee_name": string | null;
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at": string | null;
            "created_at": string;
            "order"?: ExpandedOrderSummary;
            "order_id": string;
            "order_line_item_id": string;
            "payment_link_id": string;
            "payment_link_line_item_key"?: string;
            "status": "issued" | "checked_in" | "voided" | (string & {});
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            "ticket_id": string;
            "ticket_number": string;
            "tier_name"?: string;
            "updated_at": string;
            "version": number;
            "voided_at": string | null;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "admission_code"?: ((string) | (null));
            "admission_code_last4"?: ((string) | (null));
            "attendee_name"?: ((string) | (null));
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_link_line_item_key"?: ((string) | (null));
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            "ticket_id"?: ((string) | (null));
            "ticket_number"?: ((string) | (null));
            "tier_name"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "ticket.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "ticket.updated";
});
/**
 * The `ticket.updated` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type TicketUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.admission_code (Optional): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. object.admission_code_last4 (Required): string. Last four
     * characters of the current admission code. object.attendee_name (Required): string or null.
     * Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * object.check_in_method (Required): string or null. How the ticket was admitted. Voiding a
     * ticket preserves its check-in method. Null when there is no check-in on record. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[1] (Value): string. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[2] (Value): null.
     * object.checked_in_at (Required): string or null. When the ticket was admitted. Voiding a
     * ticket preserves its check-in time. Null when there is no check-in on record. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. When the
     * ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.order
     * (Optional): {@link ExpandedOrderSummary}. Order summary, present only with expand=order.
     * Requires commerce.orders.read. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order_id (Required): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.order_line_item_id (Required): string. The
     * purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". object.payment_link_id
     * (Required): string. The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * object.payment_link_line_item_key (Optional): string. The payment link's line item key at
     * purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when
     * the order line has no stored key. object.status (Required): string. The admission lifecycle.
     * Value enum: "issued", "checked_in", "voided". object.supported_actions (Required): Array of
     * string. Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
     * "void". object.supported_actions[] (Value): string. Value enum: "check_in", "undo_check_in",
     * "void". object.ticket_id (Required): string. Unique ticket identity with the tkt_ prefix.
     * Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". object.ticket_number (Required): string. The
     * event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
     * entry. object.tier_name (Optional): string. Name of the ticket tier on the purchased order
     * line. object.updated_at (Required): string. When the ticket last changed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. object.voided_at (Required): string or null. When
     * the ticket was permanently voided. Null when the ticket has not been voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.admission_code (Optional): string or null. The
     * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A bearer
     * secret: only the paid checkout session's own paying credential receives it, on its own
     * order's tickets that aren't voided. A checkout credential from a launch URL a merchant reads
     * or requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. previous_attributes.admission_code.anyOf[1] (Value): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. previous_attributes.admission_code.anyOf[2] (Value): null.
     * previous_attributes.admission_code_last4 (Optional): string or null. Last four characters of
     * the current admission code. previous_attributes.admission_code_last4.anyOf[1] (Value):
     * string. Last four characters of the current admission code.
     * previous_attributes.admission_code_last4.anyOf[2] (Value): null.
     * previous_attributes.attendee_name (Optional): string or null. Optional attendee name. Null
     * when not supplied. previous_attributes.attendee_name.anyOf[1] (Value): string. Optional
     * attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * previous_attributes.attendee_name.anyOf[2] (Value): null.
     * previous_attributes.check_in_method (Optional): string or null. How the ticket was admitted.
     * Voiding a ticket preserves its check-in method. Null when there is no check-in on record.
     * Value enum: "admission_code", "manual". previous_attributes.check_in_method.anyOf[1]
     * (Value): string. Value enum: "admission_code", "manual".
     * previous_attributes.check_in_method.anyOf[2] (Value): null.
     * previous_attributes.checked_in_at (Optional): string or null. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * previous_attributes.checked_in_at.anyOf[1] (Value): string. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.checked_in_at.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. When the ticket was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the ticket was issued. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.order (Optional): {@link ExpandedOrderSummaryPreviousAttributes}
     * or null. Order summary, present only with expand=order. Requires commerce.orders.read.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The order that purchased this ticket. previous_attributes.order_id.anyOf[1]
     * (Value): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.order_line_item_id (Optional): string or null. The purchased ticket
     * tier. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The purchased ticket
     * tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * previous_attributes.order_line_item_id.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The event payment link.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. The event payment link.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_link_line_item_key (Optional): string or null.
     * The payment link's line item key at purchase. Use it with payment_link_id to identify the
     * tier when names repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[1] (Value): string. The payment link's
     * line item key at purchase. Use it with payment_link_id to identify the tier when names
     * repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. The admission lifecycle. Value enum:
     * "issued", "checked_in", "voided". previous_attributes.status.anyOf[1] (Value): string. The
     * admission lifecycle. Value enum: "issued", "checked_in", "voided".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions currently offered for this ticket. [] enum:
     * "check_in", "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Actions currently offered for this ticket. [] enum: "check_in",
     * "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1][] (Value): string.
     * Value enum: "check_in", "undo_check_in", "void".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.ticket_id
     * (Optional): string or null. Unique ticket identity with the tkt_ prefix.
     * previous_attributes.ticket_id.anyOf[1] (Value): string. Unique ticket identity with the tkt_
     * prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". previous_attributes.ticket_id.anyOf[2]
     * (Value): null. previous_attributes.ticket_number (Optional): string or null. The event
     * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[1] (Value): string. The event prefix and sequence,
     * such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[2] (Value): null. previous_attributes.tier_name
     * (Optional): string or null. Name of the ticket tier on the purchased order line.
     * previous_attributes.tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
     * purchased order line. previous_attributes.tier_name.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the ticket last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the ticket last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null. previous_attributes.voided_at (Optional): string or null. When the ticket was
     * permanently voided. Null when the ticket has not been voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the ticket was permanently
     * voided. Null when the ticket has not been voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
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
         * admission_code (Optional): string. The ticket's 16-character Crockford base32 admission
         * code, the value its QR code holds. A bearer secret: only the paid checkout session's own
         * paying credential receives it, on its own order's tickets that aren't voided. A checkout
         * credential from a launch URL a merchant reads or requests after payment never does.
         * Returned only to the checkout credential; never in webhook payloads. minLength: 16.
         * admission_code_last4 (Required): string. Last four characters of the current admission
         * code. attendee_name (Required): string or null. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. check_in_method (Required): string or null. How
         * the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there
         * is no check-in on record. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[1] (Value): string. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[2] (Value): null. checked_in_at (Required): string or null. When
         * the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there
         * is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at
         * (Required): string. When the ticket was issued. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary}. Order summary,
         * present only with expand=order. Requires commerce.orders.read. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order_id (Required): string. The order that
         * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_line_item_id
         * (Required): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * payment_link_id (Required): string. The event payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_line_item_key (Optional): string. The
         * payment link's line item key at purchase. Use it with payment_link_id to identify the
         * tier when names repeat. Omitted when the order line has no stored key. status
         * (Required): string. The admission lifecycle. Value enum: "issued", "checked_in",
         * "voided". supported_actions (Required): Array of string. Actions currently offered for
         * this ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions[] (Value):
         * string. Value enum: "check_in", "undo_check_in", "void". ticket_id (Required): string.
         * Unique ticket identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_number (Required): string. The event prefix and sequence, such as GAL001. Numbers
         * are never reused and do not authorize entry. tier_name (Optional): string. Name of the
         * ticket tier on the purchased order line. updated_at (Required): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1. voided_at
         * (Required): string or null. When the ticket was permanently voided. Null when the ticket
         * has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16.
             */
            "admission_code"?: string;
            /** Last four characters of the current admission code. */
            "admission_code_last4": string;
            /** Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200. */
            "attendee_name": string | null;
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "checked_in_at": string | null;
            /** When the ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded.
             */
            "order"?: ExpandedOrderSummary;
            /** The order that purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
            "order_line_item_id": string;
            /** The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". */
            "payment_link_id": string;
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             */
            "payment_link_line_item_key"?: string;
            /** The admission lifecycle. Value enum: "issued", "checked_in", "voided". */
            "status": "issued" | "checked_in" | "voided" | (string & {});
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". [] (Value): string. Value enum: "check_in", "undo_check_in", "void".
             */
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            /**
             * Unique ticket identity with the tkt_ prefix. Example:
             * "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
             */
            "ticket_id": string;
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry.
             */
            "ticket_number": string;
            /** Name of the ticket tier on the purchased order line. */
            "tier_name"?: string;
            /** When the ticket last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at": string | null;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. admission_code (Optional): string or null. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. admission_code.anyOf[1] (Value): string. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. minLength: 16. admission_code.anyOf[2] (Value):
         * null. admission_code_last4 (Optional): string or null. Last four characters of the
         * current admission code. admission_code_last4.anyOf[1] (Value): string. Last four
         * characters of the current admission code. admission_code_last4.anyOf[2] (Value): null.
         * attendee_name (Optional): string or null. Optional attendee name. Null when not
         * supplied. attendee_name.anyOf[1] (Value): string. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. attendee_name.anyOf[2] (Value): null.
         * check_in_method (Optional): string or null. How the ticket was admitted. Voiding a
         * ticket preserves its check-in method. Null when there is no check-in on record. Value
         * enum: "admission_code", "manual". check_in_method.anyOf[1] (Value): string. Value enum:
         * "admission_code", "manual". check_in_method.anyOf[2] (Value): null. checked_in_at
         * (Optional): string or null. When the ticket was admitted. Voiding a ticket preserves its
         * check-in time. Null when there is no check-in on record. checked_in_at.anyOf[1] (Value):
         * string. When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
         * when there is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * checked_in_at.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * ticket was issued. created_at.anyOf[1] (Value): string. When the ticket was issued.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * order (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Order summary,
         * present only with expand=order. Requires commerce.orders.read. order.anyOf[1] (Value):
         * {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order that purchased this ticket. order_id.anyOf[1]
         * (Value): string. The order that purchased this ticket. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The purchased ticket tier. order_line_item_id.anyOf[1]
         * (Value): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * order_line_item_id.anyOf[2] (Value): null. payment_link_id (Optional): string or null.
         * The event payment link. payment_link_id.anyOf[1] (Value): string. The event payment
         * link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null.
         * payment_link_line_item_key (Optional): string or null. The payment link's line item key
         * at purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted
         * when the order line has no stored key. payment_link_line_item_key.anyOf[1] (Value):
         * string. The payment link's line item key at purchase. Use it with payment_link_id to
         * identify the tier when names repeat. Omitted when the order line has no stored key.
         * payment_link_line_item_key.anyOf[2] (Value): null. status (Optional): string or null.
         * The admission lifecycle. Value enum: "issued", "checked_in", "voided". status.anyOf[1]
         * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in", "voided".
         * status.anyOf[2] (Value): null. supported_actions (Optional): Array of string or null.
         * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Actions currently offered for this
         * ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[2] (Value): null. ticket_id (Optional): string or null. Unique
         * ticket identity with the tkt_ prefix. ticket_id.anyOf[1] (Value): string. Unique ticket
         * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_id.anyOf[2] (Value): null. ticket_number (Optional): string or null. The event
         * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
         * entry. ticket_number.anyOf[1] (Value): string. The event prefix and sequence, such as
         * GAL001. Numbers are never reused and do not authorize entry. ticket_number.anyOf[2]
         * (Value): null. tier_name (Optional): string or null. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. When the ticket last changed. updated_at.anyOf[1] (Value): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string or null. When
         * the ticket was permanently voided. Null when the ticket has not been voided.
         * voided_at.anyOf[1] (Value): string. When the ticket was permanently voided. Null when
         * the ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. anyOf[1] (Value):
             * string. The ticket's 16-character Crockford base32 admission code, the value its QR
             * code holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16. anyOf[2]
             * (Value): null.
             */
            "admission_code"?: ((string) | (null));
            /**
             * Last four characters of the current admission code. anyOf[1] (Value): string. Last
             * four characters of the current admission code. anyOf[2] (Value): null.
             */
            "admission_code_last4"?: ((string) | (null));
            /**
             * Optional attendee name. Null when not supplied. anyOf[1] (Value): string. Optional
             * attendee name. Null when not supplied. minLength: 1. maxLength: 200. anyOf[2]
             * (Value): null.
             */
            "attendee_name"?: ((string) | (null));
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. anyOf[1] (Value): string. When the ticket was
             * admitted. Voiding a ticket preserves its check-in time. Null when there is no
             * check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "checked_in_at"?: ((string) | (null));
            /**
             * When the ticket was issued. anyOf[1] (Value): string. When the ticket was issued.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order that purchased this ticket. anyOf[1] (Value): string. The order that
             * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value):
             * null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The purchased ticket tier. anyOf[1] (Value): string. The purchased ticket tier.
             * Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The event payment link. anyOf[1] (Value): string. The event payment link. Example:
             * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             * anyOf[1] (Value): string. The payment link's line item key at purchase. Use it with
             * payment_link_id to identify the tier when names repeat. Omitted when the order line
             * has no stored key. anyOf[2] (Value): null.
             */
            "payment_link_line_item_key"?: ((string) | (null));
            /**
             * The admission lifecycle. Value enum: "issued", "checked_in", "voided". anyOf[1]
             * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in",
             * "voided". anyOf[2] (Value): null.
             */
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". anyOf[1] (Value): Array of string. Actions currently offered for this
             * ticket. [] enum: "check_in", "undo_check_in", "void". anyOf[1][] (Value): string.
             * Value enum: "check_in", "undo_check_in", "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            /**
             * Unique ticket identity with the tkt_ prefix. anyOf[1] (Value): string. Unique ticket
             * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". anyOf[2]
             * (Value): null.
             */
            "ticket_id"?: ((string) | (null));
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry. anyOf[1] (Value): string. The event prefix and sequence, such as
             * GAL001. Numbers are never reused and do not authorize entry. anyOf[2] (Value): null.
             */
            "ticket_number"?: ((string) | (null));
            /**
             * Name of the ticket tier on the purchased order line. anyOf[1] (Value): string. Name
             * of the ticket tier on the purchased order line. anyOf[2] (Value): null.
             */
            "tier_name"?: ((string) | (null));
            /**
             * When the ticket last changed. anyOf[1] (Value): string. When the ticket last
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
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * anyOf[1] (Value): string. When the ticket was permanently voided. Null when the
             * ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "ticket.updated". */
    "event_type"?: "ticket.updated";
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
 * The `ticket.updated` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type TicketUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.admission_code (Optional): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. object.admission_code_last4 (Required): string. Last four
     * characters of the current admission code. object.attendee_name (Required): string or null.
     * Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * object.check_in_method (Required): string or null. How the ticket was admitted. Voiding a
     * ticket preserves its check-in method. Null when there is no check-in on record. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[1] (Value): string. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[2] (Value): null.
     * object.checked_in_at (Required): string or null. When the ticket was admitted. Voiding a
     * ticket preserves its check-in time. Null when there is no check-in on record. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. When the
     * ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.order
     * (Optional): {@link ExpandedOrderSummary}. Order summary, present only with expand=order.
     * Requires commerce.orders.read. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order_id (Required): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.order_line_item_id (Required): string. The
     * purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". object.payment_link_id
     * (Required): string. The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * object.payment_link_line_item_key (Optional): string. The payment link's line item key at
     * purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when
     * the order line has no stored key. object.status (Required): string. The admission lifecycle.
     * Value enum: "issued", "checked_in", "voided". object.supported_actions (Required): Array of
     * string. Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
     * "void". object.supported_actions[] (Value): string. Value enum: "check_in", "undo_check_in",
     * "void". object.ticket_id (Required): string. Unique ticket identity with the tkt_ prefix.
     * Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". object.ticket_number (Required): string. The
     * event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
     * entry. object.tier_name (Optional): string. Name of the ticket tier on the purchased order
     * line. object.updated_at (Required): string. When the ticket last changed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. object.voided_at (Required): string or null. When
     * the ticket was permanently voided. Null when the ticket has not been voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.admission_code (Optional): string or null. The
     * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A bearer
     * secret: only the paid checkout session's own paying credential receives it, on its own
     * order's tickets that aren't voided. A checkout credential from a launch URL a merchant reads
     * or requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. previous_attributes.admission_code.anyOf[1] (Value): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. previous_attributes.admission_code.anyOf[2] (Value): null.
     * previous_attributes.admission_code_last4 (Optional): string or null. Last four characters of
     * the current admission code. previous_attributes.admission_code_last4.anyOf[1] (Value):
     * string. Last four characters of the current admission code.
     * previous_attributes.admission_code_last4.anyOf[2] (Value): null.
     * previous_attributes.attendee_name (Optional): string or null. Optional attendee name. Null
     * when not supplied. previous_attributes.attendee_name.anyOf[1] (Value): string. Optional
     * attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * previous_attributes.attendee_name.anyOf[2] (Value): null.
     * previous_attributes.check_in_method (Optional): string or null. How the ticket was admitted.
     * Voiding a ticket preserves its check-in method. Null when there is no check-in on record.
     * Value enum: "admission_code", "manual". previous_attributes.check_in_method.anyOf[1]
     * (Value): string. Value enum: "admission_code", "manual".
     * previous_attributes.check_in_method.anyOf[2] (Value): null.
     * previous_attributes.checked_in_at (Optional): string or null. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * previous_attributes.checked_in_at.anyOf[1] (Value): string. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.checked_in_at.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. When the ticket was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the ticket was issued. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.order (Optional): {@link ExpandedOrderSummaryPreviousAttributes}
     * or null. Order summary, present only with expand=order. Requires commerce.orders.read.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The order that purchased this ticket. previous_attributes.order_id.anyOf[1]
     * (Value): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.order_line_item_id (Optional): string or null. The purchased ticket
     * tier. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The purchased ticket
     * tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * previous_attributes.order_line_item_id.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The event payment link.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. The event payment link.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_link_line_item_key (Optional): string or null.
     * The payment link's line item key at purchase. Use it with payment_link_id to identify the
     * tier when names repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[1] (Value): string. The payment link's
     * line item key at purchase. Use it with payment_link_id to identify the tier when names
     * repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. The admission lifecycle. Value enum:
     * "issued", "checked_in", "voided". previous_attributes.status.anyOf[1] (Value): string. The
     * admission lifecycle. Value enum: "issued", "checked_in", "voided".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions currently offered for this ticket. [] enum:
     * "check_in", "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Actions currently offered for this ticket. [] enum: "check_in",
     * "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1][] (Value): string.
     * Value enum: "check_in", "undo_check_in", "void".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.ticket_id
     * (Optional): string or null. Unique ticket identity with the tkt_ prefix.
     * previous_attributes.ticket_id.anyOf[1] (Value): string. Unique ticket identity with the tkt_
     * prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". previous_attributes.ticket_id.anyOf[2]
     * (Value): null. previous_attributes.ticket_number (Optional): string or null. The event
     * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[1] (Value): string. The event prefix and sequence,
     * such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[2] (Value): null. previous_attributes.tier_name
     * (Optional): string or null. Name of the ticket tier on the purchased order line.
     * previous_attributes.tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
     * purchased order line. previous_attributes.tier_name.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the ticket last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the ticket last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null. previous_attributes.voided_at (Optional): string or null. When the ticket was
     * permanently voided. Null when the ticket has not been voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the ticket was permanently
     * voided. Null when the ticket has not been voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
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
         * admission_code (Optional): string. The ticket's 16-character Crockford base32 admission
         * code, the value its QR code holds. A bearer secret: only the paid checkout session's own
         * paying credential receives it, on its own order's tickets that aren't voided. A checkout
         * credential from a launch URL a merchant reads or requests after payment never does.
         * Returned only to the checkout credential; never in webhook payloads. minLength: 16.
         * admission_code_last4 (Required): string. Last four characters of the current admission
         * code. attendee_name (Required): string or null. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. check_in_method (Required): string or null. How
         * the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there
         * is no check-in on record. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[1] (Value): string. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[2] (Value): null. checked_in_at (Required): string or null. When
         * the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there
         * is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at
         * (Required): string. When the ticket was issued. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary}. Order summary,
         * present only with expand=order. Requires commerce.orders.read. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order_id (Required): string. The order that
         * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_line_item_id
         * (Required): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * payment_link_id (Required): string. The event payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_line_item_key (Optional): string. The
         * payment link's line item key at purchase. Use it with payment_link_id to identify the
         * tier when names repeat. Omitted when the order line has no stored key. status
         * (Required): string. The admission lifecycle. Value enum: "issued", "checked_in",
         * "voided". supported_actions (Required): Array of string. Actions currently offered for
         * this ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions[] (Value):
         * string. Value enum: "check_in", "undo_check_in", "void". ticket_id (Required): string.
         * Unique ticket identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_number (Required): string. The event prefix and sequence, such as GAL001. Numbers
         * are never reused and do not authorize entry. tier_name (Optional): string. Name of the
         * ticket tier on the purchased order line. updated_at (Required): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1. voided_at
         * (Required): string or null. When the ticket was permanently voided. Null when the ticket
         * has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16.
             */
            "admission_code"?: string;
            /** Last four characters of the current admission code. */
            "admission_code_last4": string;
            /** Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200. */
            "attendee_name": string | null;
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "checked_in_at": string | null;
            /** When the ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded.
             */
            "order"?: ExpandedOrderSummary;
            /** The order that purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
            "order_line_item_id": string;
            /** The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". */
            "payment_link_id": string;
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             */
            "payment_link_line_item_key"?: string;
            /** The admission lifecycle. Value enum: "issued", "checked_in", "voided". */
            "status": "issued" | "checked_in" | "voided" | (string & {});
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". [] (Value): string. Value enum: "check_in", "undo_check_in", "void".
             */
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            /**
             * Unique ticket identity with the tkt_ prefix. Example:
             * "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
             */
            "ticket_id": string;
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry.
             */
            "ticket_number": string;
            /** Name of the ticket tier on the purchased order line. */
            "tier_name"?: string;
            /** When the ticket last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at": string | null;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. admission_code (Optional): string or null. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. admission_code.anyOf[1] (Value): string. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. minLength: 16. admission_code.anyOf[2] (Value):
         * null. admission_code_last4 (Optional): string or null. Last four characters of the
         * current admission code. admission_code_last4.anyOf[1] (Value): string. Last four
         * characters of the current admission code. admission_code_last4.anyOf[2] (Value): null.
         * attendee_name (Optional): string or null. Optional attendee name. Null when not
         * supplied. attendee_name.anyOf[1] (Value): string. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. attendee_name.anyOf[2] (Value): null.
         * check_in_method (Optional): string or null. How the ticket was admitted. Voiding a
         * ticket preserves its check-in method. Null when there is no check-in on record. Value
         * enum: "admission_code", "manual". check_in_method.anyOf[1] (Value): string. Value enum:
         * "admission_code", "manual". check_in_method.anyOf[2] (Value): null. checked_in_at
         * (Optional): string or null. When the ticket was admitted. Voiding a ticket preserves its
         * check-in time. Null when there is no check-in on record. checked_in_at.anyOf[1] (Value):
         * string. When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
         * when there is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * checked_in_at.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * ticket was issued. created_at.anyOf[1] (Value): string. When the ticket was issued.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * order (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Order summary,
         * present only with expand=order. Requires commerce.orders.read. order.anyOf[1] (Value):
         * {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order that purchased this ticket. order_id.anyOf[1]
         * (Value): string. The order that purchased this ticket. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The purchased ticket tier. order_line_item_id.anyOf[1]
         * (Value): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * order_line_item_id.anyOf[2] (Value): null. payment_link_id (Optional): string or null.
         * The event payment link. payment_link_id.anyOf[1] (Value): string. The event payment
         * link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null.
         * payment_link_line_item_key (Optional): string or null. The payment link's line item key
         * at purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted
         * when the order line has no stored key. payment_link_line_item_key.anyOf[1] (Value):
         * string. The payment link's line item key at purchase. Use it with payment_link_id to
         * identify the tier when names repeat. Omitted when the order line has no stored key.
         * payment_link_line_item_key.anyOf[2] (Value): null. status (Optional): string or null.
         * The admission lifecycle. Value enum: "issued", "checked_in", "voided". status.anyOf[1]
         * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in", "voided".
         * status.anyOf[2] (Value): null. supported_actions (Optional): Array of string or null.
         * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Actions currently offered for this
         * ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[2] (Value): null. ticket_id (Optional): string or null. Unique
         * ticket identity with the tkt_ prefix. ticket_id.anyOf[1] (Value): string. Unique ticket
         * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_id.anyOf[2] (Value): null. ticket_number (Optional): string or null. The event
         * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
         * entry. ticket_number.anyOf[1] (Value): string. The event prefix and sequence, such as
         * GAL001. Numbers are never reused and do not authorize entry. ticket_number.anyOf[2]
         * (Value): null. tier_name (Optional): string or null. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. When the ticket last changed. updated_at.anyOf[1] (Value): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string or null. When
         * the ticket was permanently voided. Null when the ticket has not been voided.
         * voided_at.anyOf[1] (Value): string. When the ticket was permanently voided. Null when
         * the ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. anyOf[1] (Value):
             * string. The ticket's 16-character Crockford base32 admission code, the value its QR
             * code holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16. anyOf[2]
             * (Value): null.
             */
            "admission_code"?: ((string) | (null));
            /**
             * Last four characters of the current admission code. anyOf[1] (Value): string. Last
             * four characters of the current admission code. anyOf[2] (Value): null.
             */
            "admission_code_last4"?: ((string) | (null));
            /**
             * Optional attendee name. Null when not supplied. anyOf[1] (Value): string. Optional
             * attendee name. Null when not supplied. minLength: 1. maxLength: 200. anyOf[2]
             * (Value): null.
             */
            "attendee_name"?: ((string) | (null));
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. anyOf[1] (Value): string. When the ticket was
             * admitted. Voiding a ticket preserves its check-in time. Null when there is no
             * check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "checked_in_at"?: ((string) | (null));
            /**
             * When the ticket was issued. anyOf[1] (Value): string. When the ticket was issued.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order that purchased this ticket. anyOf[1] (Value): string. The order that
             * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value):
             * null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The purchased ticket tier. anyOf[1] (Value): string. The purchased ticket tier.
             * Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The event payment link. anyOf[1] (Value): string. The event payment link. Example:
             * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             * anyOf[1] (Value): string. The payment link's line item key at purchase. Use it with
             * payment_link_id to identify the tier when names repeat. Omitted when the order line
             * has no stored key. anyOf[2] (Value): null.
             */
            "payment_link_line_item_key"?: ((string) | (null));
            /**
             * The admission lifecycle. Value enum: "issued", "checked_in", "voided". anyOf[1]
             * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in",
             * "voided". anyOf[2] (Value): null.
             */
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". anyOf[1] (Value): Array of string. Actions currently offered for this
             * ticket. [] enum: "check_in", "undo_check_in", "void". anyOf[1][] (Value): string.
             * Value enum: "check_in", "undo_check_in", "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            /**
             * Unique ticket identity with the tkt_ prefix. anyOf[1] (Value): string. Unique ticket
             * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". anyOf[2]
             * (Value): null.
             */
            "ticket_id"?: ((string) | (null));
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry. anyOf[1] (Value): string. The event prefix and sequence, such as
             * GAL001. Numbers are never reused and do not authorize entry. anyOf[2] (Value): null.
             */
            "ticket_number"?: ((string) | (null));
            /**
             * Name of the ticket tier on the purchased order line. anyOf[1] (Value): string. Name
             * of the ticket tier on the purchased order line. anyOf[2] (Value): null.
             */
            "tier_name"?: ((string) | (null));
            /**
             * When the ticket last changed. anyOf[1] (Value): string. When the ticket last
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
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * anyOf[1] (Value): string. When the ticket was permanently voided. Null when the
             * ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "ticket.updated". */
    "event_type"?: "ticket.updated";
});
/** An optional version fence for the ticket. */
export type TicketVersionRequestInput = {
    /**
     * The ticket version last read. The change applies only while the ticket is at this version; a
     * stale value returns 409 VERSION_CONFLICT, even when the ticket's status would also refuse
     * the change. Door scanners usually omit it. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
};
export type TicketVoidedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "admission_code"?: string;
            "admission_code_last4": string;
            "attendee_name": string | null;
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at": string | null;
            "created_at": string;
            "order"?: ExpandedOrderSummary;
            "order_id": string;
            "order_line_item_id": string;
            "payment_link_id": string;
            "payment_link_line_item_key"?: string;
            "status": "issued" | "checked_in" | "voided" | (string & {});
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            "ticket_id": string;
            "ticket_number": string;
            "tier_name"?: string;
            "updated_at": string;
            "version": number;
            "voided_at": string | null;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "admission_code"?: ((string) | (null));
            "admission_code_last4"?: ((string) | (null));
            "attendee_name"?: ((string) | (null));
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_link_line_item_key"?: ((string) | (null));
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            "ticket_id"?: ((string) | (null));
            "ticket_number"?: ((string) | (null));
            "tier_name"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "ticket.voided";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": {
            "admission_code"?: string;
            "admission_code_last4": string;
            "attendee_name": string | null;
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at": string | null;
            "created_at": string;
            "order"?: ExpandedOrderSummary;
            "order_id": string;
            "order_line_item_id": string;
            "payment_link_id": string;
            "payment_link_line_item_key"?: string;
            "status": "issued" | "checked_in" | "voided" | (string & {});
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            "ticket_id": string;
            "ticket_number": string;
            "tier_name"?: string;
            "updated_at": string;
            "version": number;
            "voided_at": string | null;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "admission_code"?: ((string) | (null));
            "admission_code_last4"?: ((string) | (null));
            "attendee_name"?: ((string) | (null));
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            "checked_in_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_link_line_item_key"?: ((string) | (null));
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            "ticket_id"?: ((string) | (null));
            "ticket_number"?: ((string) | (null));
            "tier_name"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "ticket.voided";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "ticket.voided";
});
/**
 * The `ticket.voided` webhook payload for the `installed_merchants` event source. Fields shared by
 * partner webhook payloads.
 */
export type TicketVoidedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.admission_code (Optional): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. object.admission_code_last4 (Required): string. Last four
     * characters of the current admission code. object.attendee_name (Required): string or null.
     * Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * object.check_in_method (Required): string or null. How the ticket was admitted. Voiding a
     * ticket preserves its check-in method. Null when there is no check-in on record. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[1] (Value): string. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[2] (Value): null.
     * object.checked_in_at (Required): string or null. When the ticket was admitted. Voiding a
     * ticket preserves its check-in time. Null when there is no check-in on record. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. When the
     * ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.order
     * (Optional): {@link ExpandedOrderSummary}. Order summary, present only with expand=order.
     * Requires commerce.orders.read. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order_id (Required): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.order_line_item_id (Required): string. The
     * purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". object.payment_link_id
     * (Required): string. The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * object.payment_link_line_item_key (Optional): string. The payment link's line item key at
     * purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when
     * the order line has no stored key. object.status (Required): string. The admission lifecycle.
     * Value enum: "issued", "checked_in", "voided". object.supported_actions (Required): Array of
     * string. Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
     * "void". object.supported_actions[] (Value): string. Value enum: "check_in", "undo_check_in",
     * "void". object.ticket_id (Required): string. Unique ticket identity with the tkt_ prefix.
     * Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". object.ticket_number (Required): string. The
     * event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
     * entry. object.tier_name (Optional): string. Name of the ticket tier on the purchased order
     * line. object.updated_at (Required): string. When the ticket last changed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. object.voided_at (Required): string or null. When
     * the ticket was permanently voided. Null when the ticket has not been voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.admission_code (Optional): string or null. The
     * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A bearer
     * secret: only the paid checkout session's own paying credential receives it, on its own
     * order's tickets that aren't voided. A checkout credential from a launch URL a merchant reads
     * or requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. previous_attributes.admission_code.anyOf[1] (Value): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. previous_attributes.admission_code.anyOf[2] (Value): null.
     * previous_attributes.admission_code_last4 (Optional): string or null. Last four characters of
     * the current admission code. previous_attributes.admission_code_last4.anyOf[1] (Value):
     * string. Last four characters of the current admission code.
     * previous_attributes.admission_code_last4.anyOf[2] (Value): null.
     * previous_attributes.attendee_name (Optional): string or null. Optional attendee name. Null
     * when not supplied. previous_attributes.attendee_name.anyOf[1] (Value): string. Optional
     * attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * previous_attributes.attendee_name.anyOf[2] (Value): null.
     * previous_attributes.check_in_method (Optional): string or null. How the ticket was admitted.
     * Voiding a ticket preserves its check-in method. Null when there is no check-in on record.
     * Value enum: "admission_code", "manual". previous_attributes.check_in_method.anyOf[1]
     * (Value): string. Value enum: "admission_code", "manual".
     * previous_attributes.check_in_method.anyOf[2] (Value): null.
     * previous_attributes.checked_in_at (Optional): string or null. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * previous_attributes.checked_in_at.anyOf[1] (Value): string. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.checked_in_at.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. When the ticket was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the ticket was issued. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.order (Optional): {@link ExpandedOrderSummaryPreviousAttributes}
     * or null. Order summary, present only with expand=order. Requires commerce.orders.read.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The order that purchased this ticket. previous_attributes.order_id.anyOf[1]
     * (Value): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.order_line_item_id (Optional): string or null. The purchased ticket
     * tier. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The purchased ticket
     * tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * previous_attributes.order_line_item_id.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The event payment link.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. The event payment link.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_link_line_item_key (Optional): string or null.
     * The payment link's line item key at purchase. Use it with payment_link_id to identify the
     * tier when names repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[1] (Value): string. The payment link's
     * line item key at purchase. Use it with payment_link_id to identify the tier when names
     * repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. The admission lifecycle. Value enum:
     * "issued", "checked_in", "voided". previous_attributes.status.anyOf[1] (Value): string. The
     * admission lifecycle. Value enum: "issued", "checked_in", "voided".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions currently offered for this ticket. [] enum:
     * "check_in", "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Actions currently offered for this ticket. [] enum: "check_in",
     * "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1][] (Value): string.
     * Value enum: "check_in", "undo_check_in", "void".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.ticket_id
     * (Optional): string or null. Unique ticket identity with the tkt_ prefix.
     * previous_attributes.ticket_id.anyOf[1] (Value): string. Unique ticket identity with the tkt_
     * prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". previous_attributes.ticket_id.anyOf[2]
     * (Value): null. previous_attributes.ticket_number (Optional): string or null. The event
     * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[1] (Value): string. The event prefix and sequence,
     * such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[2] (Value): null. previous_attributes.tier_name
     * (Optional): string or null. Name of the ticket tier on the purchased order line.
     * previous_attributes.tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
     * purchased order line. previous_attributes.tier_name.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the ticket last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the ticket last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null. previous_attributes.voided_at (Optional): string or null. When the ticket was
     * permanently voided. Null when the ticket has not been voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the ticket was permanently
     * voided. Null when the ticket has not been voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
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
         * admission_code (Optional): string. The ticket's 16-character Crockford base32 admission
         * code, the value its QR code holds. A bearer secret: only the paid checkout session's own
         * paying credential receives it, on its own order's tickets that aren't voided. A checkout
         * credential from a launch URL a merchant reads or requests after payment never does.
         * Returned only to the checkout credential; never in webhook payloads. minLength: 16.
         * admission_code_last4 (Required): string. Last four characters of the current admission
         * code. attendee_name (Required): string or null. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. check_in_method (Required): string or null. How
         * the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there
         * is no check-in on record. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[1] (Value): string. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[2] (Value): null. checked_in_at (Required): string or null. When
         * the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there
         * is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at
         * (Required): string. When the ticket was issued. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary}. Order summary,
         * present only with expand=order. Requires commerce.orders.read. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order_id (Required): string. The order that
         * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_line_item_id
         * (Required): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * payment_link_id (Required): string. The event payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_line_item_key (Optional): string. The
         * payment link's line item key at purchase. Use it with payment_link_id to identify the
         * tier when names repeat. Omitted when the order line has no stored key. status
         * (Required): string. The admission lifecycle. Value enum: "issued", "checked_in",
         * "voided". supported_actions (Required): Array of string. Actions currently offered for
         * this ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions[] (Value):
         * string. Value enum: "check_in", "undo_check_in", "void". ticket_id (Required): string.
         * Unique ticket identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_number (Required): string. The event prefix and sequence, such as GAL001. Numbers
         * are never reused and do not authorize entry. tier_name (Optional): string. Name of the
         * ticket tier on the purchased order line. updated_at (Required): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1. voided_at
         * (Required): string or null. When the ticket was permanently voided. Null when the ticket
         * has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16.
             */
            "admission_code"?: string;
            /** Last four characters of the current admission code. */
            "admission_code_last4": string;
            /** Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200. */
            "attendee_name": string | null;
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "checked_in_at": string | null;
            /** When the ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded.
             */
            "order"?: ExpandedOrderSummary;
            /** The order that purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
            "order_line_item_id": string;
            /** The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". */
            "payment_link_id": string;
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             */
            "payment_link_line_item_key"?: string;
            /** The admission lifecycle. Value enum: "issued", "checked_in", "voided". */
            "status": "issued" | "checked_in" | "voided" | (string & {});
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". [] (Value): string. Value enum: "check_in", "undo_check_in", "void".
             */
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            /**
             * Unique ticket identity with the tkt_ prefix. Example:
             * "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
             */
            "ticket_id": string;
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry.
             */
            "ticket_number": string;
            /** Name of the ticket tier on the purchased order line. */
            "tier_name"?: string;
            /** When the ticket last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at": string | null;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. admission_code (Optional): string or null. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. admission_code.anyOf[1] (Value): string. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. minLength: 16. admission_code.anyOf[2] (Value):
         * null. admission_code_last4 (Optional): string or null. Last four characters of the
         * current admission code. admission_code_last4.anyOf[1] (Value): string. Last four
         * characters of the current admission code. admission_code_last4.anyOf[2] (Value): null.
         * attendee_name (Optional): string or null. Optional attendee name. Null when not
         * supplied. attendee_name.anyOf[1] (Value): string. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. attendee_name.anyOf[2] (Value): null.
         * check_in_method (Optional): string or null. How the ticket was admitted. Voiding a
         * ticket preserves its check-in method. Null when there is no check-in on record. Value
         * enum: "admission_code", "manual". check_in_method.anyOf[1] (Value): string. Value enum:
         * "admission_code", "manual". check_in_method.anyOf[2] (Value): null. checked_in_at
         * (Optional): string or null. When the ticket was admitted. Voiding a ticket preserves its
         * check-in time. Null when there is no check-in on record. checked_in_at.anyOf[1] (Value):
         * string. When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
         * when there is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * checked_in_at.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * ticket was issued. created_at.anyOf[1] (Value): string. When the ticket was issued.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * order (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Order summary,
         * present only with expand=order. Requires commerce.orders.read. order.anyOf[1] (Value):
         * {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order that purchased this ticket. order_id.anyOf[1]
         * (Value): string. The order that purchased this ticket. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The purchased ticket tier. order_line_item_id.anyOf[1]
         * (Value): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * order_line_item_id.anyOf[2] (Value): null. payment_link_id (Optional): string or null.
         * The event payment link. payment_link_id.anyOf[1] (Value): string. The event payment
         * link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null.
         * payment_link_line_item_key (Optional): string or null. The payment link's line item key
         * at purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted
         * when the order line has no stored key. payment_link_line_item_key.anyOf[1] (Value):
         * string. The payment link's line item key at purchase. Use it with payment_link_id to
         * identify the tier when names repeat. Omitted when the order line has no stored key.
         * payment_link_line_item_key.anyOf[2] (Value): null. status (Optional): string or null.
         * The admission lifecycle. Value enum: "issued", "checked_in", "voided". status.anyOf[1]
         * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in", "voided".
         * status.anyOf[2] (Value): null. supported_actions (Optional): Array of string or null.
         * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Actions currently offered for this
         * ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[2] (Value): null. ticket_id (Optional): string or null. Unique
         * ticket identity with the tkt_ prefix. ticket_id.anyOf[1] (Value): string. Unique ticket
         * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_id.anyOf[2] (Value): null. ticket_number (Optional): string or null. The event
         * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
         * entry. ticket_number.anyOf[1] (Value): string. The event prefix and sequence, such as
         * GAL001. Numbers are never reused and do not authorize entry. ticket_number.anyOf[2]
         * (Value): null. tier_name (Optional): string or null. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. When the ticket last changed. updated_at.anyOf[1] (Value): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string or null. When
         * the ticket was permanently voided. Null when the ticket has not been voided.
         * voided_at.anyOf[1] (Value): string. When the ticket was permanently voided. Null when
         * the ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. anyOf[1] (Value):
             * string. The ticket's 16-character Crockford base32 admission code, the value its QR
             * code holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16. anyOf[2]
             * (Value): null.
             */
            "admission_code"?: ((string) | (null));
            /**
             * Last four characters of the current admission code. anyOf[1] (Value): string. Last
             * four characters of the current admission code. anyOf[2] (Value): null.
             */
            "admission_code_last4"?: ((string) | (null));
            /**
             * Optional attendee name. Null when not supplied. anyOf[1] (Value): string. Optional
             * attendee name. Null when not supplied. minLength: 1. maxLength: 200. anyOf[2]
             * (Value): null.
             */
            "attendee_name"?: ((string) | (null));
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. anyOf[1] (Value): string. When the ticket was
             * admitted. Voiding a ticket preserves its check-in time. Null when there is no
             * check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "checked_in_at"?: ((string) | (null));
            /**
             * When the ticket was issued. anyOf[1] (Value): string. When the ticket was issued.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order that purchased this ticket. anyOf[1] (Value): string. The order that
             * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value):
             * null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The purchased ticket tier. anyOf[1] (Value): string. The purchased ticket tier.
             * Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The event payment link. anyOf[1] (Value): string. The event payment link. Example:
             * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             * anyOf[1] (Value): string. The payment link's line item key at purchase. Use it with
             * payment_link_id to identify the tier when names repeat. Omitted when the order line
             * has no stored key. anyOf[2] (Value): null.
             */
            "payment_link_line_item_key"?: ((string) | (null));
            /**
             * The admission lifecycle. Value enum: "issued", "checked_in", "voided". anyOf[1]
             * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in",
             * "voided". anyOf[2] (Value): null.
             */
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". anyOf[1] (Value): Array of string. Actions currently offered for this
             * ticket. [] enum: "check_in", "undo_check_in", "void". anyOf[1][] (Value): string.
             * Value enum: "check_in", "undo_check_in", "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            /**
             * Unique ticket identity with the tkt_ prefix. anyOf[1] (Value): string. Unique ticket
             * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". anyOf[2]
             * (Value): null.
             */
            "ticket_id"?: ((string) | (null));
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry. anyOf[1] (Value): string. The event prefix and sequence, such as
             * GAL001. Numbers are never reused and do not authorize entry. anyOf[2] (Value): null.
             */
            "ticket_number"?: ((string) | (null));
            /**
             * Name of the ticket tier on the purchased order line. anyOf[1] (Value): string. Name
             * of the ticket tier on the purchased order line. anyOf[2] (Value): null.
             */
            "tier_name"?: ((string) | (null));
            /**
             * When the ticket last changed. anyOf[1] (Value): string. When the ticket last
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
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * anyOf[1] (Value): string. When the ticket was permanently voided. Null when the
             * ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "ticket.voided". */
    "event_type"?: "ticket.voided";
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
 * The `ticket.voided` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type TicketVoidedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): object. The resource snapshot, without expansions. Webhooks
     * omit no additional fields. object.admission_code (Optional): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. object.admission_code_last4 (Required): string. Last four
     * characters of the current admission code. object.attendee_name (Required): string or null.
     * Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * object.check_in_method (Required): string or null. How the ticket was admitted. Voiding a
     * ticket preserves its check-in method. Null when there is no check-in on record. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[1] (Value): string. Value enum:
     * "admission_code", "manual". object.check_in_method.anyOf[2] (Value): null.
     * object.checked_in_at (Required): string or null. When the ticket was admitted. Voiding a
     * ticket preserves its check-in time. Null when there is no check-in on record. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. When the
     * ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.order
     * (Optional): {@link ExpandedOrderSummary}. Order summary, present only with expand=order.
     * Requires commerce.orders.read. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order_id (Required): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". object.order_line_item_id (Required): string. The
     * purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". object.payment_link_id
     * (Required): string. The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * object.payment_link_line_item_key (Optional): string. The payment link's line item key at
     * purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when
     * the order line has no stored key. object.status (Required): string. The admission lifecycle.
     * Value enum: "issued", "checked_in", "voided". object.supported_actions (Required): Array of
     * string. Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
     * "void". object.supported_actions[] (Value): string. Value enum: "check_in", "undo_check_in",
     * "void". object.ticket_id (Required): string. Unique ticket identity with the tkt_ prefix.
     * Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". object.ticket_number (Required): string. The
     * event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
     * entry. object.tier_name (Optional): string. Name of the ticket tier on the purchased order
     * line. object.updated_at (Required): string. When the ticket last changed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. object.voided_at (Required): string or null. When
     * the ticket was permanently voided. Null when the ticket has not been voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.admission_code (Optional): string or null. The
     * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A bearer
     * secret: only the paid checkout session's own paying credential receives it, on its own
     * order's tickets that aren't voided. A checkout credential from a launch URL a merchant reads
     * or requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. previous_attributes.admission_code.anyOf[1] (Value): string. The ticket's
     * 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret:
     * only the paid checkout session's own paying credential receives it, on its own order's
     * tickets that aren't voided. A checkout credential from a launch URL a merchant reads or
     * requests after payment never does. Returned only to the checkout credential; never in
     * webhook payloads. minLength: 16. previous_attributes.admission_code.anyOf[2] (Value): null.
     * previous_attributes.admission_code_last4 (Optional): string or null. Last four characters of
     * the current admission code. previous_attributes.admission_code_last4.anyOf[1] (Value):
     * string. Last four characters of the current admission code.
     * previous_attributes.admission_code_last4.anyOf[2] (Value): null.
     * previous_attributes.attendee_name (Optional): string or null. Optional attendee name. Null
     * when not supplied. previous_attributes.attendee_name.anyOf[1] (Value): string. Optional
     * attendee name. Null when not supplied. minLength: 1. maxLength: 200.
     * previous_attributes.attendee_name.anyOf[2] (Value): null.
     * previous_attributes.check_in_method (Optional): string or null. How the ticket was admitted.
     * Voiding a ticket preserves its check-in method. Null when there is no check-in on record.
     * Value enum: "admission_code", "manual". previous_attributes.check_in_method.anyOf[1]
     * (Value): string. Value enum: "admission_code", "manual".
     * previous_attributes.check_in_method.anyOf[2] (Value): null.
     * previous_attributes.checked_in_at (Optional): string or null. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * previous_attributes.checked_in_at.anyOf[1] (Value): string. When the ticket was admitted.
     * Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.checked_in_at.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. When the ticket was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the ticket was issued. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.order (Optional): {@link ExpandedOrderSummaryPreviousAttributes}
     * or null. Order summary, present only with expand=order. Requires commerce.orders.read.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The order that purchased this ticket. previous_attributes.order_id.anyOf[1]
     * (Value): string. The order that purchased this ticket. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.order_line_item_id (Optional): string or null. The purchased ticket
     * tier. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The purchased ticket
     * tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * previous_attributes.order_line_item_id.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The event payment link.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. The event payment link.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_link_line_item_key (Optional): string or null.
     * The payment link's line item key at purchase. Use it with payment_link_id to identify the
     * tier when names repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[1] (Value): string. The payment link's
     * line item key at purchase. Use it with payment_link_id to identify the tier when names
     * repeat. Omitted when the order line has no stored key.
     * previous_attributes.payment_link_line_item_key.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. The admission lifecycle. Value enum:
     * "issued", "checked_in", "voided". previous_attributes.status.anyOf[1] (Value): string. The
     * admission lifecycle. Value enum: "issued", "checked_in", "voided".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Actions currently offered for this ticket. [] enum:
     * "check_in", "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Actions currently offered for this ticket. [] enum: "check_in",
     * "undo_check_in", "void". previous_attributes.supported_actions.anyOf[1][] (Value): string.
     * Value enum: "check_in", "undo_check_in", "void".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.ticket_id
     * (Optional): string or null. Unique ticket identity with the tkt_ prefix.
     * previous_attributes.ticket_id.anyOf[1] (Value): string. Unique ticket identity with the tkt_
     * prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". previous_attributes.ticket_id.anyOf[2]
     * (Value): null. previous_attributes.ticket_number (Optional): string or null. The event
     * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[1] (Value): string. The event prefix and sequence,
     * such as GAL001. Numbers are never reused and do not authorize entry.
     * previous_attributes.ticket_number.anyOf[2] (Value): null. previous_attributes.tier_name
     * (Optional): string or null. Name of the ticket tier on the purchased order line.
     * previous_attributes.tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
     * purchased order line. previous_attributes.tier_name.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the ticket last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the ticket last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null. previous_attributes.voided_at (Optional): string or null. When the ticket was
     * permanently voided. Null when the ticket has not been voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the ticket was permanently
     * voided. Null when the ticket has not been voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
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
         * admission_code (Optional): string. The ticket's 16-character Crockford base32 admission
         * code, the value its QR code holds. A bearer secret: only the paid checkout session's own
         * paying credential receives it, on its own order's tickets that aren't voided. A checkout
         * credential from a launch URL a merchant reads or requests after payment never does.
         * Returned only to the checkout credential; never in webhook payloads. minLength: 16.
         * admission_code_last4 (Required): string. Last four characters of the current admission
         * code. attendee_name (Required): string or null. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. check_in_method (Required): string or null. How
         * the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there
         * is no check-in on record. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[1] (Value): string. Value enum: "admission_code", "manual".
         * check_in_method.anyOf[2] (Value): null. checked_in_at (Required): string or null. When
         * the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there
         * is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at
         * (Required): string. When the ticket was issued. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". order (Optional): {@link ExpandedOrderSummary}. Order summary,
         * present only with expand=order. Requires commerce.orders.read. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order_id (Required): string. The order that
         * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_line_item_id
         * (Required): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * payment_link_id (Required): string. The event payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_line_item_key (Optional): string. The
         * payment link's line item key at purchase. Use it with payment_link_id to identify the
         * tier when names repeat. Omitted when the order line has no stored key. status
         * (Required): string. The admission lifecycle. Value enum: "issued", "checked_in",
         * "voided". supported_actions (Required): Array of string. Actions currently offered for
         * this ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions[] (Value):
         * string. Value enum: "check_in", "undo_check_in", "void". ticket_id (Required): string.
         * Unique ticket identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_number (Required): string. The event prefix and sequence, such as GAL001. Numbers
         * are never reused and do not authorize entry. tier_name (Optional): string. Name of the
         * ticket tier on the purchased order line. updated_at (Required): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1. voided_at
         * (Required): string or null. When the ticket was permanently voided. Null when the ticket
         * has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16.
             */
            "admission_code"?: string;
            /** Last four characters of the current admission code. */
            "admission_code_last4": string;
            /** Optional attendee name. Null when not supplied. minLength: 1. maxLength: 200. */
            "attendee_name": string | null;
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method": (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "checked_in_at": string | null;
            /** When the ticket was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded.
             */
            "order"?: ExpandedOrderSummary;
            /** The order that purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
            "order_line_item_id": string;
            /** The event payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". */
            "payment_link_id": string;
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             */
            "payment_link_line_item_key"?: string;
            /** The admission lifecycle. Value enum: "issued", "checked_in", "voided". */
            "status": "issued" | "checked_in" | "voided" | (string & {});
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". [] (Value): string. Value enum: "check_in", "undo_check_in", "void".
             */
            "supported_actions": Array<"check_in" | "undo_check_in" | "void" | (string & {})>;
            /**
             * Unique ticket identity with the tkt_ prefix. Example:
             * "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
             */
            "ticket_id": string;
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry.
             */
            "ticket_number": string;
            /** Name of the ticket tier on the purchased order line. */
            "tier_name"?: string;
            /** When the ticket last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at": string | null;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. admission_code (Optional): string or null. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. admission_code.anyOf[1] (Value): string. The
         * ticket's 16-character Crockford base32 admission code, the value its QR code holds. A
         * bearer secret: only the paid checkout session's own paying credential receives it, on
         * its own order's tickets that aren't voided. A checkout credential from a launch URL a
         * merchant reads or requests after payment never does. Returned only to the checkout
         * credential; never in webhook payloads. minLength: 16. admission_code.anyOf[2] (Value):
         * null. admission_code_last4 (Optional): string or null. Last four characters of the
         * current admission code. admission_code_last4.anyOf[1] (Value): string. Last four
         * characters of the current admission code. admission_code_last4.anyOf[2] (Value): null.
         * attendee_name (Optional): string or null. Optional attendee name. Null when not
         * supplied. attendee_name.anyOf[1] (Value): string. Optional attendee name. Null when not
         * supplied. minLength: 1. maxLength: 200. attendee_name.anyOf[2] (Value): null.
         * check_in_method (Optional): string or null. How the ticket was admitted. Voiding a
         * ticket preserves its check-in method. Null when there is no check-in on record. Value
         * enum: "admission_code", "manual". check_in_method.anyOf[1] (Value): string. Value enum:
         * "admission_code", "manual". check_in_method.anyOf[2] (Value): null. checked_in_at
         * (Optional): string or null. When the ticket was admitted. Voiding a ticket preserves its
         * check-in time. Null when there is no check-in on record. checked_in_at.anyOf[1] (Value):
         * string. When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
         * when there is no check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * checked_in_at.anyOf[2] (Value): null. created_at (Optional): string or null. When the
         * ticket was issued. created_at.anyOf[1] (Value): string. When the ticket was issued.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * order (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Order summary,
         * present only with expand=order. Requires commerce.orders.read. order.anyOf[1] (Value):
         * {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order that purchased this ticket. order_id.anyOf[1]
         * (Value): string. The order that purchased this ticket. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The purchased ticket tier. order_line_item_id.anyOf[1]
         * (Value): string. The purchased ticket tier. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
         * order_line_item_id.anyOf[2] (Value): null. payment_link_id (Optional): string or null.
         * The event payment link. payment_link_id.anyOf[1] (Value): string. The event payment
         * link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null.
         * payment_link_line_item_key (Optional): string or null. The payment link's line item key
         * at purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted
         * when the order line has no stored key. payment_link_line_item_key.anyOf[1] (Value):
         * string. The payment link's line item key at purchase. Use it with payment_link_id to
         * identify the tier when names repeat. Omitted when the order line has no stored key.
         * payment_link_line_item_key.anyOf[2] (Value): null. status (Optional): string or null.
         * The admission lifecycle. Value enum: "issued", "checked_in", "voided". status.anyOf[1]
         * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in", "voided".
         * status.anyOf[2] (Value): null. supported_actions (Optional): Array of string or null.
         * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Actions currently offered for this
         * ticket. [] enum: "check_in", "undo_check_in", "void". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "check_in", "undo_check_in", "void".
         * supported_actions.anyOf[2] (Value): null. ticket_id (Optional): string or null. Unique
         * ticket identity with the tkt_ prefix. ticket_id.anyOf[1] (Value): string. Unique ticket
         * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8".
         * ticket_id.anyOf[2] (Value): null. ticket_number (Optional): string or null. The event
         * prefix and sequence, such as GAL001. Numbers are never reused and do not authorize
         * entry. ticket_number.anyOf[1] (Value): string. The event prefix and sequence, such as
         * GAL001. Numbers are never reused and do not authorize entry. ticket_number.anyOf[2]
         * (Value): null. tier_name (Optional): string or null. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[1] (Value): string. Name of the ticket tier on the
         * purchased order line. tier_name.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. When the ticket last changed. updated_at.anyOf[1] (Value): string. When the ticket
         * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string or null. When
         * the ticket was permanently voided. Null when the ticket has not been voided.
         * voided_at.anyOf[1] (Value): string. When the ticket was permanently voided. Null when
         * the ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The ticket's 16-character Crockford base32 admission code, the value its QR code
             * holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. anyOf[1] (Value):
             * string. The ticket's 16-character Crockford base32 admission code, the value its QR
             * code holds. A bearer secret: only the paid checkout session's own paying credential
             * receives it, on its own order's tickets that aren't voided. A checkout credential
             * from a launch URL a merchant reads or requests after payment never does. Returned
             * only to the checkout credential; never in webhook payloads. minLength: 16. anyOf[2]
             * (Value): null.
             */
            "admission_code"?: ((string) | (null));
            /**
             * Last four characters of the current admission code. anyOf[1] (Value): string. Last
             * four characters of the current admission code. anyOf[2] (Value): null.
             */
            "admission_code_last4"?: ((string) | (null));
            /**
             * Optional attendee name. Null when not supplied. anyOf[1] (Value): string. Optional
             * attendee name. Null when not supplied. minLength: 1. maxLength: 200. anyOf[2]
             * (Value): null.
             */
            "attendee_name"?: ((string) | (null));
            /**
             * How the ticket was admitted. Voiding a ticket preserves its check-in method. Null
             * when there is no check-in on record. Value enum: "admission_code", "manual".
             * anyOf[1] (Value): string. Value enum: "admission_code", "manual". anyOf[2] (Value):
             * null.
             */
            "check_in_method"?: (("admission_code" | "manual" | (string & {})) | (null));
            /**
             * When the ticket was admitted. Voiding a ticket preserves its check-in time. Null
             * when there is no check-in on record. anyOf[1] (Value): string. When the ticket was
             * admitted. Voiding a ticket preserves its check-in time. Null when there is no
             * check-in on record. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "checked_in_at"?: ((string) | (null));
            /**
             * When the ticket was issued. anyOf[1] (Value): string. When the ticket was issued.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Order summary, present only with expand=order. Requires commerce.orders.read.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order that purchased this ticket. anyOf[1] (Value): string. The order that
             * purchased this ticket. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value):
             * null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The purchased ticket tier. anyOf[1] (Value): string. The purchased ticket tier.
             * Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The event payment link. anyOf[1] (Value): string. The event payment link. Example:
             * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * The payment link's line item key at purchase. Use it with payment_link_id to
             * identify the tier when names repeat. Omitted when the order line has no stored key.
             * anyOf[1] (Value): string. The payment link's line item key at purchase. Use it with
             * payment_link_id to identify the tier when names repeat. Omitted when the order line
             * has no stored key. anyOf[2] (Value): null.
             */
            "payment_link_line_item_key"?: ((string) | (null));
            /**
             * The admission lifecycle. Value enum: "issued", "checked_in", "voided". anyOf[1]
             * (Value): string. The admission lifecycle. Value enum: "issued", "checked_in",
             * "voided". anyOf[2] (Value): null.
             */
            "status"?: (("issued" | "checked_in" | "voided" | (string & {})) | (null));
            /**
             * Actions currently offered for this ticket. [] enum: "check_in", "undo_check_in",
             * "void". anyOf[1] (Value): Array of string. Actions currently offered for this
             * ticket. [] enum: "check_in", "undo_check_in", "void". anyOf[1][] (Value): string.
             * Value enum: "check_in", "undo_check_in", "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"check_in" | "undo_check_in" | "void" | (string & {})>) | (null));
            /**
             * Unique ticket identity with the tkt_ prefix. anyOf[1] (Value): string. Unique ticket
             * identity with the tkt_ prefix. Example: "tkt_01KEZF7C00AWVKS6GAX8RMEBZ8". anyOf[2]
             * (Value): null.
             */
            "ticket_id"?: ((string) | (null));
            /**
             * The event prefix and sequence, such as GAL001. Numbers are never reused and do not
             * authorize entry. anyOf[1] (Value): string. The event prefix and sequence, such as
             * GAL001. Numbers are never reused and do not authorize entry. anyOf[2] (Value): null.
             */
            "ticket_number"?: ((string) | (null));
            /**
             * Name of the ticket tier on the purchased order line. anyOf[1] (Value): string. Name
             * of the ticket tier on the purchased order line. anyOf[2] (Value): null.
             */
            "tier_name"?: ((string) | (null));
            /**
             * When the ticket last changed. anyOf[1] (Value): string. When the ticket last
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
            /**
             * When the ticket was permanently voided. Null when the ticket has not been voided.
             * anyOf[1] (Value): string. When the ticket was permanently voided. Null when the
             * ticket has not been voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "ticket.voided". */
    "event_type"?: "ticket.voided";
});
/**
 * A ticket with the admission code a rotation just minted. An individual admission, a top-level
 * child of an order. Merchant reads and webhooks never include the bearer admission code.
 */
export type TicketWithAdmissionCode = (Exclude<Ticket & object, readonly unknown[]>)
    & ({
    /**
     * The new bearer admission code, formatted as XXXX-XXXX-XXXX-XXXX. Returned only by the
     * rotation that minted it, and by a retry of that rotation within 24 hours while the ticket is
     * unchanged; omitted otherwise. Encode it in a QR code without hyphens, and treat it like a
     * password. minLength: 19. maxLength: 19.
     */
    "admission_code"?: string;
});
/** A response containing `TicketWithAdmissionCode` data. */
export type TicketWithAdmissionCodeResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A ticket with the
     * admission code a rotation just minted. An individual admission, a top-level child of an
     * order. Merchant reads and webhooks never include the bearer admission code.
     */
    "data": TicketWithAdmissionCode;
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
 * Event details for a ticketed order: name, location, start time, time zone, and the tickets
 * issued.
 */
export type TicketedEvent = {
    /** Where the event takes place. */
    "location"?: string;
    /** Event name when the order was placed. */
    "name": string;
    /**
     * When the event starts. RFC 3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "starts_at"?: string;
    /**
     * Ticket numbers issued for this order. Empty while ticket_status is pending. [] (Value):
     * string.
     */
    "ticket_numbers": Array<string>;
    /** Whether the order's tickets are issued. Value enum: "pending", "issued", "voided". */
    "ticket_status": "pending" | "issued" | "voided" | (string & {});
    /** IANA time zone Flint shows the event in. */
    "timezone"?: string;
};
export type TicketedEventPreviousAttributes = {
    /**
     * Where the event takes place. anyOf[1] (Value): string. Where the event takes place. anyOf[2]
     * (Value): null.
     */
    "location"?: ((string) | (null));
    /**
     * Event name when the order was placed. anyOf[1] (Value): string. Event name when the order
     * was placed. anyOf[2] (Value): null.
     */
    "name"?: ((string) | (null));
    /**
     * When the event starts. RFC 3339 timestamp. anyOf[1] (Value): string. When the event starts.
     * RFC 3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
     * null.
     */
    "starts_at"?: ((string) | (null));
    /**
     * Ticket numbers issued for this order. Empty while ticket_status is pending. anyOf[1]
     * (Value): Array of string. Ticket numbers issued for this order. Empty while ticket_status is
     * pending. anyOf[1][] (Value): string. anyOf[2] (Value): null.
     */
    "ticket_numbers"?: ((Array<string>) | (null));
    /**
     * Whether the order's tickets are issued. Value enum: "pending", "issued", "voided". anyOf[1]
     * (Value): string. Whether the order's tickets are issued. Value enum: "pending", "issued",
     * "voided". anyOf[2] (Value): null.
     */
    "ticket_status"?: (("pending" | "issued" | "voided" | (string & {})) | (null));
    /**
     * IANA time zone Flint shows the event in. anyOf[1] (Value): string. IANA time zone Flint
     * shows the event in. anyOf[2] (Value): null.
     */
    "timezone"?: ((string) | (null));
};
export type TicketsCheckInParams = (InputValue<CheckInTicketRequestInput>);
export type TicketsGetParams = {
    /**
     * Include related objects in the response. Supported expansions: order. Include the order
     * summary. Limits: at most 10 unique expand paths per request. Checkout session credentials
     * cannot use expand on this route. [] enum: "order". Value enum: "order". anyOf[1] (Value):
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
export type TicketsListParams = {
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
     * Only tickets for this event payment link. pattern: ^pl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: InputValue<string>;
    /**
     * Only tickets belonging to this order. pattern: ^ord_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: InputValue<string>;
    /**
     * Filter by ticket status. Values are trimmed and deduplicated in first-seen order; empty or
     * unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "issued", "checked_in", "voided". Value enum: "issued", "checked_in",
     * "voided". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "issued", "checked_in",
     * "voided". anyOf[1][] (Value): string. Value enum: "issued", "checked_in", "voided". anyOf[2]
     * (Value): string. Value enum: "issued", "checked_in", "voided".
     */
    "status"?: InputValue<("issued" | "checked_in" | "voided") | readonly ("issued" | "checked_in" | "voided")[]>;
    /**
     * Case-insensitive text search across ticket number, attendee name, buyer name and buyer
     * email. For Dashboard check-in staff it matches ticket number and attendee name only.
     */
    "query"?: InputValue<string>;
    /**
     * Field to sort by. Defaults to created_at; ties are broken by ticket_id. Default:
     * "created_at". Value enum: "created_at", "attendee_name".
     */
    "sort_by"?: InputValue<"created_at" | "attendee_name">;
    /** Sort direction. Defaults to desc. Default: "desc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
    /**
     * Inclusive lower bound on checked_in_at. Format: date-time. Example: "2026-03-17T14:30:00Z".
     */
    "checked_in_after"?: InputValue<string | globalThis.Date>;
    /**
     * Exclusive upper bound on checked_in_at. Format: date-time. Example: "2026-03-17T14:30:00Z".
     */
    "checked_in_before"?: InputValue<string | globalThis.Date>;
    /**
     * Include related objects in the response. Supported expansions: order. Include the requested
     * related resources using scoped batch reads for this page. Each relationship requires its
     * existing target read scopes. Expansion changes the representation without changing
     * pagination tokens. Limits: at most 10 unique expand paths per request. Checkout session
     * credentials cannot use expand on this route. [] enum: "order". Value enum: "order". anyOf[1]
     * (Value): Array of string. [] enum: "order". anyOf[1][] (Value): string. Value enum: "order".
     * anyOf[2] (Value): string. Value enum: "order".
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
export type TicketsLookupParams = (InputValue<LookupTicketRequestInput>)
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
export type TicketsRotateCodeParams = (InputValue<TicketVersionRequestInput>);
export type TicketsUndoCheckInParams = TicketsRotateCodeParams;
export type TicketsUpdateParams = (InputValue<UpdateTicketRequestInput>);
