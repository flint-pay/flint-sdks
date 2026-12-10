import type {
    OrderTaxLocationPostalAddressRequest,
    OrderTaxLocationInputFullAddress,
    OrderTaxLocationInputPostalCode,
    OrderTaxLocationInputFullAddressInput,
    OrderTaxLocationInputPostalCodeInput,
    OrderTaxAttentionPreviousAttributes,
    OrderTaxCallbackEvaluationPreviousAttributes,
    OrderTaxExemptionPreviousAttributes,
    OrderTaxCalculationRequest,
    OrderTaxExemptionRequest,
    OrderTaxCalculationRequestInput,
    OrderTaxExemptionRequestInput,
    OrderReturnCreditSettlementPreviousAttributes,
    OrderSettlementAmountsPreviousAttributes
} from './types-52.js';
import type {
    AddressPreviousAttributes,
    ApplyDiscountRequestInput,
    ApplyOrderGiftCardRequestInput,
    AddOrderChargeRequestInput,
    AddLineItemsRequestInput
} from './types-0.js';
import type {
    DeliveryChargeTaxCalculationRequestPreviousAttributes,
    DeliveryChargeTaxCalculationRequest,
    DeliveryChargeTaxCalculationRequestModelInput
} from './types-20.js';
import type { TaxBreakdownPreviousAttributes } from './types-79.js';
import type { TaxReverseChargePreviousAttributes } from './types-80.js';
import type {
    OrderChargeTaxAssignment,
    OrderChargeTaxAssignmentInput,
    OrderChargePreviousAttributes,
    OrderDeliveryDestinationPreviousAttributes,
    OrderDeliverySummaryPreviousAttributes
} from './types-50.js';
import type {
    OrderLineItemTaxAssignment,
    OrderLineItemTaxAssignmentInput,
    OrderGiftCardEstimatePreviousAttributes,
    OrderGiftCardSelectionPreviousAttributes,
    OrderGiftCardSettlementPreviousAttributes,
    OrderHandoverPreviousAttributes
} from './types-51.js';
import type { CheckoutBillingContactPreviousAttributes, CheckoutBuyerContactPreviousAttributes } from './types-6.js';
import type { CustomFieldAnswerPreviousAttributes } from './types-17.js';
import type { DeferredPromotionPreviousAttributes, CustomersListAddressesParams } from './types-19.js';
import type {
    ExpandedCustomerSummaryPreviousAttributes,
    ExpandedPaymentIntentSummaryPreviousAttributes,
    ExpandedSubscriptionPlanSummaryPreviousAttributes,
    ExpandedSubscriptionSummaryPreviousAttributes,
    ExpandedOrderSummary,
    ExpandedOrderSummaryPreviousAttributes
} from './types-28.js';
import type { FulfillmentPreviousAttributes } from './types-29.js';
import type { InventoryRoutingSourcePreviousAttributes } from './types-36.js';
import type { MerchantWebhookEnvelope, MetadataMap, MetadataRequestInput } from './types-48.js';
import type { OrderAuthorizationAmountsPreviousAttributes } from './types-49.js';
import type { PartnerWebhookEnvelope, PayOrderRequestInput } from './types-55.js';
import type { PricingAmountsPreviousAttributes } from './types-62.js';
import type { TicketedEventPreviousAttributes, TipPreviousAttributes } from './types-81.js';
import type { WebhookOrder } from './types-85.js';
import type {
    WebhookSnapshotOrderDiscountPreviousAttributes,
    WebhookSnapshotOrderLineItemPreviousAttributes,
    Weight,
    WeightRequestInput,
    WeightPreviousAttributes
} from './types-86.js';
import type { InputValue } from '../runtime.js';
import type { CancelOrderEditRequestInput, CancelOrderPaymentAttemptRequestInput } from './types-5.js';
import type { CloseOrderRequestInput } from './types-8.js';
import type { ImportsCancelParams } from './types-33.js';
import type {
    CreateOrderEditRequestInput,
    CreateOrderRequestInput,
    CreatePackageItemRequest,
    CreatePackageItemRequestInput
} from './types-13.js';
import type { DisputesAcceptParams, Dimensions, DimensionsRequestInput, DimensionsPreviousAttributes } from './types-27.js';
import type {
    RemoveDiscountsRequestInput,
    RepriceDiscountsRequestInput,
    ResolveOrderInventoryExceptionRequestInput
} from './types-67.js';
import type { RetryOrderEditRefundRequestInput, ResponseMeta } from './types-68.js';
import type { SendOrderReceiptRequestInput } from './types-73.js';
import type { UpdateOrderChargeRequestInput, UpdateOrderRequestInput } from './types-83.js';
import type { UpdateLineItemRequestInput } from './types-82.js';
import type { ReturnHandoffRequirementLineItem, ReturnHandoffRequirementLineItemPreviousAttributes } from './types-69.js';
import type { ReturnResolutionLineItemRequest, ReturnShipmentLineItemAllocationRequestInput } from './types-71.js';
/** A postal code, with an optional country, you supply as an order's tax location. */
export type OrderTaxLocationPostalAddressRequestInput = OrderTaxLocationPostalAddressRequest;
export type OrderTaxLocationPreviousAttributes = {
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified. anyOf[1] (Value): {@link AddressPreviousAttributes}. anyOf[2] (Value): null.
     */
    "address"?: ((AddressPreviousAttributes) | (null));
    /**
     * Where the tax address came from. Value enum: "provided", "fulfillment", "customer",
     * "location", "merchant". anyOf[1] (Value): string. Where the tax address came from. Value
     * enum: "provided", "fulfillment", "customer", "location", "merchant". anyOf[2] (Value): null.
     */
    "address_source"?: (("provided" | "fulfillment" | "customer" | "location" | "merchant" | (string & {})) | (null));
    /**
     * The kind of address Flint used to calculate tax. Value enum: "postal_code", "tax_address",
     * "billing_address", "shipping_address", "business_address". anyOf[1] (Value): string. The
     * kind of address Flint used to calculate tax. Value enum: "postal_code", "tax_address",
     * "billing_address", "shipping_address", "business_address". anyOf[2] (Value): null.
     */
    "address_type"?: (("postal_code"
        | "tax_address"
        | "billing_address"
        | "shipping_address"
        | "business_address"
        | (string & {}))
        | (null));
    /**
     * ID of the customer whose saved address Flint used, when `address_source` is `customer`.
     * anyOf[1] (Value): string. ID of the customer whose saved address Flint used, when
     * `address_source` is `customer`. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value):
     * null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * ID of the fulfillment whose shipping address Flint used. Absent when the address is the
     * order's `delivery_destination`. anyOf[1] (Value): string. ID of the fulfillment whose
     * shipping address Flint used. Absent when the address is the order's `delivery_destination`.
     * Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". anyOf[2] (Value): null.
     */
    "fulfillment_id"?: ((string) | (null));
    /**
     * ID of the pickup store whose address Flint used, when `address_source` is `location`.
     * anyOf[1] (Value): string. ID of the pickup store whose address Flint used, when
     * `address_source` is `location`. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2] (Value):
     * null.
     */
    "location_id"?: ((string) | (null));
};
/**
 * The tax location you supply for an order, as a postal code or a full address, with or without an
 * address type.
 */
export type OrderTaxLocationRequest = ((OrderTaxLocationInputPostalCode) | (OrderTaxLocationInputFullAddress) | (Record<string, unknown>));
/**
 * The tax location you supply for an order, as a postal code or a full address, with or without an
 * address type.
 */
export type OrderTaxLocationRequestInput = ((OrderTaxLocationInputPostalCodeInput) | (OrderTaxLocationInputFullAddressInput));
export type OrderTaxPreviousAttributes = {
    /**
     * Tax information that needs merchant attention. Null when no tax attention is outstanding.
     * Captured payments and refunds remain recorded; contact Flint support before changing tax.
     * Omitted from buyer responses. Always present with merchant credentials. anyOf[1] (Value):
     * {@link OrderTaxAttentionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "attention"?: ((OrderTaxAttentionPreviousAttributes) | (null));
    /**
     * Identifies which automatic tax behavior applies to this order. connected means the account's
     * tax connection calculated it. standard marks an order calculated before automatic tax
     * required a tax connection. Value enum: "standard", "connected". anyOf[1] (Value): string.
     * Identifies which automatic tax behavior applies to this order. connected means the account's
     * tax connection calculated it. standard marks an order calculated before automatic tax
     * required a tax connection. Value enum: "standard", "connected". anyOf[2] (Value): null.
     */
    "automatic_profile"?: (("standard" | "connected" | (string & {})) | (null));
    /**
     * How you can give Flint a tax location while `status` is `requires_location`. `provided`
     * means send `tax.location`. anyOf[1] (Value): Array of string. How you can give Flint a tax
     * location while `status` is `requires_location`. `provided` means send `tax.location`.
     * anyOf[1][] (Value): string. anyOf[2] (Value): null.
     */
    "available_location_inputs"?: ((Array<string>) | (null));
    /**
     * The tax calculation callback evaluation whose components the order's tax uses. Returned only
     * on a `callback` order after your callback has answered; absent while tax is
     * `requires_location` or `incomplete`, and on orders with nothing to tax. anyOf[1] (Value):
     * {@link OrderTaxCallbackEvaluationPreviousAttributes}. anyOf[2] (Value): null.
     */
    "callback_evaluation"?: ((OrderTaxCallbackEvaluationPreviousAttributes) | (null));
    /**
     * Where the order's external tax components come from: `provided` when you send them, or
     * `callback` when Flint asks your selected tax calculation callback. Returned only while tax
     * is enabled in external mode; absent for automatic tax and when tax is off. Value enum:
     * "provided", "callback". anyOf[1] (Value): string. Where the order's external tax components
     * come from: `provided` when you send them, or `callback` when Flint asks your selected tax
     * calculation callback. Returned only while tax is enabled in external mode; absent for
     * automatic tax and when tax is off. Value enum: "provided", "callback". anyOf[2] (Value):
     * null.
     */
    "components_source"?: (("provided" | "callback" | (string & {})) | (null));
    /**
     * The percentage tax template for checkout-generated delivery charges, including paid pickup.
     * Returned only when tax is enabled in external mode with `components_source` `provided` and a
     * template is set. Existing charges retain their own tax.calculation. anyOf[1] (Value): {@link
     * DeliveryChargeTaxCalculationRequestPreviousAttributes}. anyOf[2] (Value): null.
     */
    "delivery_charge_calculation"?: ((DeliveryChargeTaxCalculationRequestPreviousAttributes) | (null));
    /**
     * Whether Flint calculates tax for the order. When `false`, `status` is `not_required`.
     * anyOf[1] (Value): boolean. Whether Flint calculates tax for the order. When `false`,
     * `status` is `not_required`. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
    /**
     * The exemption assessment recorded for this sale, when one exists. Frozen when tax commits;
     * older snapshots omit details that were never recorded. anyOf[1] (Value): {@link
     * OrderTaxExemptionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "exemption"?: ((OrderTaxExemptionPreviousAttributes) | (null));
    /**
     * The order's tax location, once one is established. Flint taxes items and charges without a
     * fulfillment destination of their own there. Omitted when every taxable item and charge is
     * taxed at its own fulfillment destination and those destinations differ, unless you provided
     * one. anyOf[1] (Value): {@link OrderTaxLocationPreviousAttributes}. anyOf[2] (Value): null.
     */
    "location"?: ((OrderTaxLocationPreviousAttributes) | (null));
    /**
     * Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Value enum:
     * "automatic", "external". anyOf[1] (Value): string. Who supplies the tax: Flint's tax
     * connection (`automatic`) or you (`external`). Value enum: "automatic", "external". anyOf[2]
     * (Value): null.
     */
    "mode"?: (("automatic" | "external" | (string & {})) | (null));
    /**
     * Whether the order's prices include tax (`inclusive`) or tax is added to them (`additive`).
     * Present on every order Flint renders after 2026-10-20; a response replayed for an idempotent
     * retry of an earlier request omits it. Each line item and charge also states its own mode in
     * `tax.calculation.price_mode`, which decides that item's tax. Value enum: "additive",
     * "inclusive". anyOf[1] (Value): string. Whether the order's prices include tax (`inclusive`)
     * or tax is added to them (`additive`). Present on every order Flint renders after 2026-10-20;
     * a response replayed for an idempotent retry of an earlier request omits it. Each line item
     * and charge also states its own mode in `tax.calculation.price_mode`, which decides that
     * item's tax. Value enum: "additive", "inclusive". anyOf[2] (Value): null.
     */
    "price_mode"?: (("additive" | "inclusive" | (string & {})) | (null));
    /**
     * Set when the buyer accounts for the tax: automatic tax got a reverse-charge result for the
     * customer's tax ID, or an external component sent `taxability_reason` `reverse_charge`. Its
     * rows carry no tax. Invoices freeze it. `null` when no reverse charge applies. anyOf[1]
     * (Value): {@link TaxReverseChargePreviousAttributes}. anyOf[2] (Value): null.
     */
    "reverse_charge"?: ((TaxReverseChargePreviousAttributes) | (null));
    /**
     * Whether the order's tax is ready. Payment requires `calculated`, `exempt`, or
     * `not_required`. Value enum: "not_required", "requires_location", "calculated", "exempt",
     * "incomplete". anyOf[1] (Value): string. Whether the order's tax is ready. Payment requires
     * `calculated`, `exempt`, or `not_required`. Value enum: "not_required", "requires_location",
     * "calculated", "exempt", "incomplete". anyOf[2] (Value): null.
     */
    "status"?: (("not_required" | "requires_location" | "calculated" | "exempt" | "incomplete" | (string & {}))
        | (null));
    /**
     * Read-only. Present only when automatic tax limits the countries this order can be taxed in.
     * Lists the sorted ISO 3166-1 alpha-2 countries it accepts. Empty when automatic tax can't
     * calculate the order anywhere until its setup is fixed. Omitted when automatic tax accepts
     * every country. anyOf[1] (Value): Array of string. Read-only. Present only when automatic tax
     * limits the countries this order can be taxed in. Lists the sorted ISO 3166-1 alpha-2
     * countries it accepts. Empty when automatic tax can't calculate the order anywhere until its
     * setup is fixed. Omitted when automatic tax accepts every country. anyOf[1][] (Value):
     * string. anyOf[2] (Value): null.
     */
    "supported_countries"?: ((Array<string>) | (null));
    /**
     * One row per jurisdiction for each line item and charge, plus any flat order taxes. External
     * tax always produces rows. Automatic tax produces rows outside the US, one per national or
     * provincial tax; US automatic tax doesn't produce rows. anyOf[1] (Value): Array of {@link
     * TaxBreakdownPreviousAttributes}. One row per jurisdiction for each line item and charge,
     * plus any flat order taxes. External tax always produces rows. Automatic tax produces rows
     * outside the US, one per national or provincial tax; US automatic tax doesn't produce rows.
     * anyOf[1][] (Value): {@link TaxBreakdownPreviousAttributes}. anyOf[2] (Value): null.
     */
    "tax_breakdowns"?: ((Array<TaxBreakdownPreviousAttributes>) | (null));
};
/**
 * Tax settings for a new order: whether tax is enabled, its calculation, location, and exemption
 * selection.
 */
export type OrderTaxRequest = ({
    /**
     * How tax is calculated: automatically through Flint's tax connection, or from components you
     * supply. How tax is calculated on an order: automatically, or externally with the tax
     * components you supply.
     */
    "calculation"?: OrderTaxCalculationRequest;
    /**
     * Percentage tax template copied onto every positive delivery charge generated by checkout,
     * including paid pickup. Allowed only with external tax. Changing it leaves existing charges
     * unchanged; use tax.charge_calculations to override those. A new selection copies the
     * template again. Set it before issuing an invoice; the invoice freezes it with the order. A
     * percentage tax template for the delivery charges checkout generates, including paid pickup:
     * whether the charge includes the tax, and the tax components. Allowed only on orders that use
     * external tax.
     */
    "delivery_charge_calculation"?: DeliveryChargeTaxCalculationRequest;
    /**
     * Whether Flint calculates tax. When exemption is the only tax field, omission uses the
     * merchant's tax defaults. Other tax inputs default to true. When false, calculation,
     * location, delivery_charge_calculation, and exemption must be omitted.
     */
    "enabled"?: boolean;
    /**
     * Replaced as a whole: send every field you want to keep. Defaults to customer assessment on
     * create: the customer's blanket tax_exempt flag, then applicable exemption records. Cannot be
     * null. Replaced as a whole: send every field you want to keep. Choose customer assessment, no
     * exemption, or a one-off order declaration. Write-only: responses return the exemption that
     * applied in tax.exemption, not this selection. Cannot change after tax commits; a change
     * returns 409 ACTION_NOT_ALLOWED with reason payment_collected.
     */
    "exemption"?: OrderTaxExemptionRequest;
    /**
     * The address Flint calculates automatic tax at for items and charges without a fulfillment
     * destination of their own. The tax location you supply for an order, as a postal code or a
     * full address, with or without an address type.
     */
    "location"?: OrderTaxLocationRequest;
});
/**
 * Tax settings for a new order: whether tax is enabled, its calculation, location, and exemption
 * selection.
 */
export type OrderTaxRequestInput = ({
    /**
     * How tax is calculated: automatically through Flint's tax connection, or from components you
     * supply. How tax is calculated on an order: automatically, or externally with the tax
     * components you supply.
     */
    "calculation"?: OrderTaxCalculationRequestInput;
    /**
     * Percentage tax template copied onto every positive delivery charge generated by checkout,
     * including paid pickup. Allowed only with external tax. Changing it leaves existing charges
     * unchanged; use tax.charge_calculations to override those. A new selection copies the
     * template again. Set it before issuing an invoice; the invoice freezes it with the order. A
     * percentage tax template for the delivery charges checkout generates, including paid pickup:
     * whether the charge includes the tax, and the tax components. Allowed only on orders that use
     * external tax.
     */
    "delivery_charge_calculation"?: DeliveryChargeTaxCalculationRequestModelInput;
    /**
     * Whether Flint calculates tax. When exemption is the only tax field, omission uses the
     * merchant's tax defaults. Other tax inputs default to true. When false, calculation,
     * location, delivery_charge_calculation, and exemption must be omitted.
     */
    "enabled"?: boolean;
    /**
     * Replaced as a whole: send every field you want to keep. Defaults to customer assessment on
     * create: the customer's blanket tax_exempt flag, then applicable exemption records. Cannot be
     * null. Replaced as a whole: send every field you want to keep. Choose customer assessment, no
     * exemption, or a one-off order declaration. Write-only: responses return the exemption that
     * applied in tax.exemption, not this selection. Cannot change after tax commits; a change
     * returns 409 ACTION_NOT_ALLOWED with reason payment_collected.
     */
    "exemption"?: OrderTaxExemptionRequestInput;
    /**
     * The address Flint calculates automatic tax at for items and charges without a fulfillment
     * destination of their own. The tax location you supply for an order, as a postal code or a
     * full address, with or without an address type.
     */
    "location"?: OrderTaxLocationRequestInput;
});
/**
 * Changes to an order's tax settings: whether tax is enabled, the calculation, the location, the
 * exemption selection, and per-line-item or per-charge calculations.
 */
export type OrderTaxUpdateRequest = ({
    /**
     * How tax is calculated: automatically through Flint's tax connection, or from components you
     * supply. How tax is calculated on an order: automatically, or externally with the tax
     * components you supply.
     */
    "calculation"?: OrderTaxCalculationRequest;
    /**
     * Replace calculations for the listed components and keep unlisted calculations. Allowed only
     * when the order uses external tax, including a switch in this request. Settled components
     * cannot be changed. [] (Value): {@link OrderChargeTaxAssignment}. An externally calculated
     * tax you assign to one order charge.
     */
    "charge_calculations"?: Array<OrderChargeTaxAssignment>;
    /**
     * Percentage tax template copied onto every positive delivery charge generated by checkout,
     * including paid pickup. Allowed only with external tax. Changing it leaves existing charges
     * unchanged; use tax.charge_calculations to override those. A new selection copies the
     * template again. Set it before issuing an invoice; the invoice freezes it with the order.
     * Send null to clear it. anyOf[1] (Value): {@link DeliveryChargeTaxCalculationRequest}. A
     * percentage tax template for the delivery charges checkout generates, including paid pickup:
     * whether the charge includes the tax, and the tax components. Allowed only on orders that use
     * external tax. anyOf[2] (Value): null.
     */
    "delivery_charge_calculation"?: ((DeliveryChargeTaxCalculationRequest) | (null));
    /**
     * Whether Flint calculates tax. When exemption is the only tax field, omission keeps the
     * order's current value. Other tax inputs default to true. When you send false, calculation,
     * location, delivery_charge_calculation, exemption, and calculation assignments must be
     * omitted.
     */
    "enabled"?: boolean;
    /**
     * Replaced as a whole: send every field you want to keep. Omission preserves the prior
     * selection; null is rejected. Cannot change after tax commits; a change returns 409
     * ACTION_NOT_ALLOWED with reason payment_collected. Replaced as a whole: send every field you
     * want to keep. Choose customer assessment, no exemption, or a one-off order declaration.
     * Write-only: responses return the exemption that applied in tax.exemption, not this
     * selection. Cannot change after tax commits; a change returns 409 ACTION_NOT_ALLOWED with
     * reason payment_collected.
     */
    "exemption"?: OrderTaxExemptionRequest;
    /**
     * Replace calculations for the listed components and keep unlisted calculations. Allowed only
     * when the order uses external tax, including a switch in this request. Settled components
     * cannot be changed. [] (Value): {@link OrderLineItemTaxAssignment}. An externally calculated
     * tax you assign to one order line item.
     */
    "line_item_calculations"?: Array<OrderLineItemTaxAssignment>;
    /**
     * The address Flint calculates automatic tax at for items and charges without a fulfillment
     * destination of their own. The tax location you supply for an order, as a postal code or a
     * full address, with or without an address type.
     */
    "location"?: OrderTaxLocationRequest;
});
/**
 * Changes to an order's tax settings: whether tax is enabled, the calculation, the location, the
 * exemption selection, and per-line-item or per-charge calculations.
 */
export type OrderTaxUpdateRequestInput = ({
    /**
     * How tax is calculated: automatically through Flint's tax connection, or from components you
     * supply. How tax is calculated on an order: automatically, or externally with the tax
     * components you supply.
     */
    "calculation"?: OrderTaxCalculationRequestInput;
    /**
     * Replace calculations for the listed components and keep unlisted calculations. Allowed only
     * when the order uses external tax, including a switch in this request. Settled components
     * cannot be changed. [] (Value): {@link OrderChargeTaxAssignmentInput}. An externally
     * calculated tax you assign to one order charge.
     */
    "charge_calculations"?: Array<OrderChargeTaxAssignmentInput>;
    /**
     * Percentage tax template copied onto every positive delivery charge generated by checkout,
     * including paid pickup. Allowed only with external tax. Changing it leaves existing charges
     * unchanged; use tax.charge_calculations to override those. A new selection copies the
     * template again. Set it before issuing an invoice; the invoice freezes it with the order.
     * Send null to clear it. anyOf[1] (Value): {@link
     * DeliveryChargeTaxCalculationRequestModelInput}. A percentage tax template for the delivery
     * charges checkout generates, including paid pickup: whether the charge includes the tax, and
     * the tax components. Allowed only on orders that use external tax. anyOf[2] (Value): null.
     */
    "delivery_charge_calculation"?: ((DeliveryChargeTaxCalculationRequestModelInput) | (null));
    /**
     * Whether Flint calculates tax. When exemption is the only tax field, omission keeps the
     * order's current value. Other tax inputs default to true. When you send false, calculation,
     * location, delivery_charge_calculation, exemption, and calculation assignments must be
     * omitted.
     */
    "enabled"?: boolean;
    /**
     * Replaced as a whole: send every field you want to keep. Omission preserves the prior
     * selection; null is rejected. Cannot change after tax commits; a change returns 409
     * ACTION_NOT_ALLOWED with reason payment_collected. Replaced as a whole: send every field you
     * want to keep. Choose customer assessment, no exemption, or a one-off order declaration.
     * Write-only: responses return the exemption that applied in tax.exemption, not this
     * selection. Cannot change after tax commits; a change returns 409 ACTION_NOT_ALLOWED with
     * reason payment_collected.
     */
    "exemption"?: OrderTaxExemptionRequestInput;
    /**
     * Replace calculations for the listed components and keep unlisted calculations. Allowed only
     * when the order uses external tax, including a switch in this request. Settled components
     * cannot be changed. [] (Value): {@link OrderLineItemTaxAssignmentInput}. An externally
     * calculated tax you assign to one order line item.
     */
    "line_item_calculations"?: Array<OrderLineItemTaxAssignmentInput>;
    /**
     * The address Flint calculates automatic tax at for items and charges without a fulfillment
     * destination of their own. The tax location you supply for an order, as a postal code or a
     * full address, with or without an address type.
     */
    "location"?: OrderTaxLocationRequestInput;
});
export type OrderUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookOrder;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "active_payment_review_id"?: ((string) | (null));
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_note"?: ((string) | (null));
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            "checkout_session_ids"?: ((Array<string>) | (null));
            "client_reference"?: ((string) | (null));
            "closed_at"?: ((string) | (null));
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            "closed_reason_message"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            "external_reference_id"?: ((string) | (null));
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            "gift_card_tender_enabled"?: ((boolean) | (null));
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "governing_delivery_selection_id"?: ((string) | (null));
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            "has_unshipped_quantity"?: ((boolean) | (null));
            "internal_note"?: ((string) | (null));
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            "inventory_exception_resolution_message"?: ((string) | (null));
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_on_payment_terms"?: ((boolean) | (null));
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order_id"?: ((string) | (null));
            "order_number"?: ((string) | (null));
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            "paid_at"?: ((string) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            "pending_order_edit_id"?: ((string) | (null));
            "placed_on_account_at"?: ((string) | (null));
            "prepayment_order_id"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "refund_ids"?: ((Array<string>) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            "return_resolution_id"?: ((string) | (null));
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "closed" | (string & {})) | (null));
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            "subscription_cycle"?: ((number) | (null));
            "subscription_delivery_changed_at"?: ((string) | (null));
            "subscription_delivery_number"?: ((number) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "order.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookOrder;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "active_payment_review_id"?: ((string) | (null));
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_note"?: ((string) | (null));
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            "checkout_session_ids"?: ((Array<string>) | (null));
            "client_reference"?: ((string) | (null));
            "closed_at"?: ((string) | (null));
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            "closed_reason_message"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            "external_reference_id"?: ((string) | (null));
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            "gift_card_tender_enabled"?: ((boolean) | (null));
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "governing_delivery_selection_id"?: ((string) | (null));
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            "has_unshipped_quantity"?: ((boolean) | (null));
            "internal_note"?: ((string) | (null));
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            "inventory_exception_resolution_message"?: ((string) | (null));
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_on_payment_terms"?: ((boolean) | (null));
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order_id"?: ((string) | (null));
            "order_number"?: ((string) | (null));
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            "paid_at"?: ((string) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            "pending_order_edit_id"?: ((string) | (null));
            "placed_on_account_at"?: ((string) | (null));
            "prepayment_order_id"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "refund_ids"?: ((Array<string>) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            "return_resolution_id"?: ((string) | (null));
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "closed" | (string & {})) | (null));
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            "subscription_cycle"?: ((number) | (null));
            "subscription_delivery_changed_at"?: ((string) | (null));
            "subscription_delivery_number"?: ((number) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "order.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "order.updated";
});
/**
 * The `order.updated` webhook payload for the `installed_merchants` event source. Fields shared by
 * partner webhook payloads.
 */
export type OrderUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookOrder}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`,
     * `setup_collection`, `invoice`, `loyalty`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.active_payment_review_id (Optional): string or
     * null. The earliest open or resolving payment review on this order's counted payments. `null`
     * when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. previous_attributes.active_payment_review_id.anyOf[1] (Value):
     * string. The earliest open or resolving payment review on this order's counted payments.
     * `null` when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * previous_attributes.active_payment_review_id.anyOf[2] (Value): null.
     * previous_attributes.authorization_amounts (Optional): {@link
     * OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and still
     * capturable on the order's payments. previous_attributes.authorization_amounts.anyOf[1]
     * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}.
     * previous_attributes.authorization_amounts.anyOf[2] (Value): null.
     * previous_attributes.available_store_credit (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the customer
     * authorized to use store credit in this checkout. Available with the headless checkout token
     * for a merchant-named customer or a credential issued by checkout email confirmation. Omitted
     * when no credit is available. previous_attributes.available_store_credit.anyOf[1] (Value):
     * Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the
     * customer authorized to use store credit in this checkout. Available with the headless
     * checkout token for a merchant-named customer or a credential issued by checkout email
     * confirmation. Omitted when no credit is available.
     * previous_attributes.available_store_credit.anyOf[1][] (Value): {@link
     * OrderGiftCardSelectionPreviousAttributes}.
     * previous_attributes.available_store_credit.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Email and phone saved when payment started, from the pay request or checkout
     * session. After payment, Flint can fill an empty phone field on the linked customer and can
     * also fill an empty email field for checkout sessions.
     * previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_note (Optional): string or null. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[1] (Value): string. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[2] (Value): null. previous_attributes.charges
     * (Optional): Array of {@link OrderChargePreviousAttributes} or null. Charges added to the
     * order, such as delivery or service fees, each with its applied amount, tax, and refunded
     * amount. previous_attributes.charges.anyOf[1] (Value): Array of {@link
     * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or service
     * fees, each with its applied amount, tax, and refunded amount.
     * previous_attributes.charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
     * previous_attributes.charges.anyOf[2] (Value): null.
     * previous_attributes.checkout_billing_contact (Optional): {@link
     * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles for
     * billing details supplied by its Checkout or embedded payment credential. Omitted for buyer
     * credentials and when no billing details were recorded.
     * previous_attributes.checkout_billing_contact.anyOf[1] (Value): {@link
     * CheckoutBillingContactPreviousAttributes}.
     * previous_attributes.checkout_billing_contact.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_ids (Optional): Array of string or null. IDs of the
     * checkout sessions opened for this order. previous_attributes.checkout_session_ids.anyOf[1]
     * (Value): Array of string. IDs of the checkout sessions opened for this order.
     * previous_attributes.checkout_session_ids.anyOf[1][] (Value): string. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_ids.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The reference the
     * payment link URL or resolve request carried, such as your user ID. `null` when none was sent
     * or checkout did not start from a payment link. Returned only to merchant credentials;
     * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof
     * of identity. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The reference the payment
     * link URL or resolve request carried, such as your user ID. `null` when none was sent or
     * checkout did not start from a payment link. Returned only to merchant credentials; omitted
     * for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof of
     * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * previous_attributes.client_reference.anyOf[2] (Value): null. previous_attributes.closed_at
     * (Optional): string or null. When the order last closed. Present exactly when status is
     * closed. previous_attributes.closed_at.anyOf[1] (Value): string. When the order last closed.
     * Present exactly when status is closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.closed_at.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. Why the order closed. Present exactly when status is closed.
     * Flint returns other for an unrecognized reason and may add new values. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[1] (Value): string. Why the order closed. Present
     * exactly when status is closed. Flint returns other for an unrecognized reason and may add
     * new values. Value enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired",
     * "written_off", "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[1] (Value): string. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. previous_attributes.custom_field_answers.anyOf[1] (Value): Array of
     * {@link CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. maxItems: 20. previous_attributes.custom_field_answers.anyOf[1][]
     * (Value): {@link CustomFieldAnswerPreviousAttributes}.
     * previous_attributes.custom_field_answers.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Customer summary included when `expand` names `customer`; `null` when expanded and
     * no customer is linked. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer this
     * order belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. ID of the
     * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deferred_promotions (Optional): Array of {@link
     * DeferredPromotionPreviousAttributes} or null. Promotions accepted at subscription signup.
     * They attach when the subscription is provisioned and first discount its first charged cycle.
     * They do not discount this order and are separate from discounts and order totals. Always
     * present; empty when no promotions are deferred.
     * previous_attributes.deferred_promotions.anyOf[1] (Value): Array of {@link
     * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
     * attach when the subscription is provisioned and first discount its first charged cycle. They
     * do not discount this order and are separate from discounts and order totals. Always present;
     * empty when no promotions are deferred. previous_attributes.deferred_promotions.anyOf[1][]
     * (Value): {@link DeferredPromotionPreviousAttributes}.
     * previous_attributes.deferred_promotions.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method, type and
     * recipient of governing_delivery_selection_id. The address remains in delivery_destination.
     * Omitted when no shipment or local-delivery selection governs the order.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * OrderDeliverySummaryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_destination (Optional): {@link
     * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
     * destination committed for this order. Payment freezes this value; fulfillment recipient
     * changes do not replace it. Omitted for a checkout session credential that doesn't act for
     * the customer the buyer verified. previous_attributes.delivery_destination.anyOf[1] (Value):
     * {@link OrderDeliveryDestinationPreviousAttributes}.
     * previous_attributes.delivery_destination.anyOf[2] (Value): null.
     * previous_attributes.discounts (Optional): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
     * each with its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each with
     * its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. previous_attributes.discounts.anyOf[2]
     * (Value): null. previous_attributes.dispute_status (Optional): string or null. Aggregate
     * dispute state across the order's counted payment intents, excluding payment_returned. Always
     * returned to merchant credentials and omitted from buyer reads. Open states take precedence
     * in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
     * other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed;
     * none when no disputes count. List individual cases with GET
     * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
     * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
     * "needs_response", "under_review", "won", "lost", "prevented", "other".
     * previous_attributes.dispute_status.anyOf[1] (Value): string. Aggregate dispute state across
     * the order's counted payment intents, excluding payment_returned. Always returned to merchant
     * credentials and omitted from buyer reads. Open states take precedence in this order:
     * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise
     * the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no
     * disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
     * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
     * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost",
     * "prevented", "other". previous_attributes.dispute_status.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.fulfillment_status (Optional): string or null. Aggregate progress across
     * the order's fulfillment quantities. Units refunded before handoff are no longer required.
     * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[1] (Value): string.
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[2]
     * (Value): null. previous_attributes.fulfillments (Optional): Array of {@link
     * FulfillmentPreviousAttributes} or null. Fulfillments created for the order, each covering a
     * set of its line items. previous_attributes.fulfillments.anyOf[1] (Value): Array of {@link
     * FulfillmentPreviousAttributes}. Fulfillments created for the order, each covering a set of
     * its line items. previous_attributes.fulfillments.anyOf[1][] (Value): {@link
     * FulfillmentPreviousAttributes}. previous_attributes.fulfillments.anyOf[2] (Value): null.
     * previous_attributes.gift_card_estimate (Optional): {@link
     * OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how the order balance
     * splits between gift cards and the payment processor.
     * previous_attributes.gift_card_estimate.anyOf[1] (Value): {@link
     * OrderGiftCardEstimatePreviousAttributes}. previous_attributes.gift_card_estimate.anyOf[2]
     * (Value): null. previous_attributes.gift_card_settlements (Optional): Array of {@link
     * OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1] (Value): Array of
     * {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1][] (Value): {@link
     * OrderGiftCardSettlementPreviousAttributes}.
     * previous_attributes.gift_card_settlements.anyOf[2] (Value): null.
     * previous_attributes.gift_card_tender_enabled (Optional): boolean or null. Whether gift cards
     * can pay for this order now. Gift cards pay only USD orders that still accept changes, are
     * not subscription purchases, and whose merchant has at least one gift card that is not closed
     * in this environment. Gift cards cannot fund gift card purchases; this is false when those
     * purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent
     * but open card still counts. previous_attributes.gift_card_tender_enabled.anyOf[1] (Value):
     * boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that
     * still accept changes, are not subscription purchases, and whose merchant has at least one
     * gift card that is not closed in this environment. Gift cards cannot fund gift card
     * purchases; this is false when those purchases leave no amount eligible for gift card tender.
     * Recomputed on each read; a spent but open card still counts.
     * previous_attributes.gift_card_tender_enabled.anyOf[2] (Value): null.
     * previous_attributes.gift_cards (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1] (Value): Array
     * of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1][] (Value):
     * {@link OrderGiftCardSelectionPreviousAttributes}. previous_attributes.gift_cards.anyOf[2]
     * (Value): null. previous_attributes.governing_delivery_selection_id (Optional): string or
     * null. ID of the delivery selection that governs this order, including pickup choices without
     * a delivery destination: the checkout's provisional selection before payment, and the
     * selection a payment committed after. Read it with GET
     * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order.
     * While set, change the destination through the delivery selection.
     * previous_attributes.governing_delivery_selection_id.anyOf[1] (Value): string. ID of the
     * delivery selection that governs this order, including pickup choices without a delivery
     * destination: the checkout's provisional selection before payment, and the selection a
     * payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}.
     * Null when no selection governs the order. While set, change the destination through the
     * delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * previous_attributes.governing_delivery_selection_id.anyOf[2] (Value): null.
     * previous_attributes.handover (Optional): Alternative shapes (see declared variants) or null.
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1] (Value): Alternative shapes (see declared variants).
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1].anyOf[1] (Value): {@link
     * OrderHandoverPreviousAttributes}. previous_attributes.handover.anyOf[1].anyOf[2] (Value):
     * object. previous_attributes.handover.anyOf[1].anyOf[2].location_id (Optional): string or
     * null. Active location with a complete address where the buyer receives the goods. Inventory
     * and automatic tax use this location.
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
     * location with a complete address where the buyer receives the goods. Inventory and automatic
     * tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null.
     * previous_attributes.handover.anyOf[2] (Value): null.
     * previous_attributes.has_unshipped_quantity (Optional): boolean or null. Whether any quantity
     * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
     * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local
     * delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or
     * on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
     * fulfillments, and completed fulfillments count as handed over. Failed and no-show
     * fulfillments count only through quantity they release. This field is computed at read time
     * and is independent of payment status. previous_attributes.has_unshipped_quantity.anyOf[1]
     * (Value): boolean. Whether any quantity is still waiting for handoff. True when
     * fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned
     * quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled,
     * in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries
     * still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
     * handed over. Failed and no-show fulfillments count only through quantity they release. This
     * field is computed at read time and is independent of payment status.
     * previous_attributes.has_unshipped_quantity.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. A note for your team. Buyer
     * reads leave it out. previous_attributes.internal_note.anyOf[1] (Value): string. A note for
     * your team. Buyer reads leave it out. previous_attributes.internal_note.anyOf[2] (Value):
     * null. previous_attributes.inventory_exception_reason (Optional): string or null. Why
     * inventory could not be committed after payment. The cause remains after resolution. Omitted
     * when no reason was recorded. Unrecognized reasons are returned as other; new values may be
     * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
     * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[1] (Value): string. Why inventory could
     * not be committed after payment. The cause remains after resolution. Omitted when no reason
     * was recorded. Unrecognized reasons are returned as other; new values may be added. Value
     * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
     * "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_resolution_message (Optional): string or null. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[1] (Value): string. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_status (Optional): string or null. Whether an
     * inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[1] (Value): string. Whether
     * an inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. The reservation
     * holding stock for this order, when one exists.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. The reservation
     * holding stock for this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked demand is
     * routed. Required before an order containing tracked variants can hold stock.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.invoice_id (Optional): string or null. The invoice associated with this
     * order. Null when the order has no linked invoice. A replacement invoice updates this ID.
     * Voiding an invoice preserves the link except when a subscription renewal resumes payment on
     * its order after stock becomes available. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. The invoice associated with this order. Null when the order has no linked invoice. A
     * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
     * subscription renewal resumes payment on its order after stock becomes available. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_on_payment_terms (Optional): boolean or null. Whether the order is on
     * payment terms: its invoice is issued, has a balance, and was due after the day it was
     * issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so
     * it changes without advancing the order's `version`. `false` for an order with no invoice, a
     * draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or
     * written off. previous_attributes.is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
     * order is on payment terms: its invoice is issued, has a balance, and was due after the day
     * it was issued. Fulfillment does not wait for payment while this is true. It follows the
     * invoice, so it changes without advancing the order's `version`. `false` for an order with no
     * invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
     * credited or written off. previous_attributes.is_on_payment_terms.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes} or null. Items the order sells, each with
     * its pricing, tax, and fulfillment quantities. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order
     * sells, each with its pricing, tax, and fulfillment quantities.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. Unique identifier for this order,
     * prefixed `ord_`. previous_attributes.order_id.anyOf[1] (Value): string. Unique identifier
     * for this order, prefixed `ord_`. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_number
     * (Optional): string or null. Human-readable order number for receipts and merchant reference.
     * previous_attributes.order_number.anyOf[1] (Value): string. Human-readable order number for
     * receipts and merchant reference. previous_attributes.order_number.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. How the order was created. invoice
     * means a Quick Pay invoice created the order; attaching an invoice to an existing order
     * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout",
     * "api", "subscription", "invoice". previous_attributes.origin.anyOf[1] (Value): string. How
     * the order was created. invoice means a Quick Pay invoice created the order; attaching an
     * invoice to an existing order preserves its origin. Value enum: "virtual_terminal",
     * "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.paid_at (Optional):
     * string or null. When the current paid state began, including a final capture that releases
     * the remaining balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. previous_attributes.paid_at.anyOf[1] (Value): string. When the current paid
     * state began, including a final capture that releases the remaining balance. A reversal that
     * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
     * including an order whose balance was written off without being paid. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value): null.
     * previous_attributes.payment_intent_ids (Optional): Array of string or null. IDs of the
     * payment intents created to collect this order.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents created to collect this order. previous_attributes.payment_intent_ids.anyOf[1][]
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_ids.anyOf[2] (Value): null.
     * previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
     * `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1] (Value):
     * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included
     * when `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1][]
     * (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. Payment link that created
     * this order or started the subscription it renews. Absent for other orders. Filter GET
     * /v1/orders by payment_link_id to list a link's orders.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Payment link that created this
     * order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders
     * by payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_status (Optional): string or null. Collection progress.
     * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
     * invoice write-off also completes collection without receiving the written-off amount. Value
     * enum: "unpaid", "partially_paid", "paid". previous_attributes.payment_status.anyOf[1]
     * (Value): string. Collection progress. Reversing a recorded invoice payment can move this
     * back to unpaid or partially_paid. An invoice write-off also completes collection without
     * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     * previous_attributes.payment_status.anyOf[2] (Value): null.
     * previous_attributes.pending_order_edit_id (Optional): string or null. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.pending_order_edit_id.anyOf[1] (Value): string. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials. Example:
     * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". previous_attributes.pending_order_edit_id.anyOf[2]
     * (Value): null. previous_attributes.placed_on_account_at (Optional): string or null. When the
     * buyer placed this order on account at checkout. Null when it was not placed on account.
     * previous_attributes.placed_on_account_at.anyOf[1] (Value): string. When the buyer placed
     * this order on account at checkout. Null when it was not placed on account. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.placed_on_account_at.anyOf[2] (Value): null.
     * previous_attributes.prepayment_order_id (Optional): string or null. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order.
     * previous_attributes.prepayment_order_id.anyOf[1] (Value): string. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.prepayment_order_id.anyOf[2] (Value):
     * null. previous_attributes.pricing_amounts (Optional): {@link
     * PricingAmountsPreviousAttributes} or null. The order's money totals: subtotal, discounts,
     * charges, tax, requested tip, and total. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null. previous_attributes.refund_ids
     * (Optional): Array of string or null. IDs of the refunds that name this order. This includes
     * refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`),
     * which never count toward `refund_status` or the order's refunded amounts.
     * previous_attributes.refund_ids.anyOf[1] (Value): Array of string. IDs of the refunds that
     * name this order. This includes refunds Flint makes to return a payment it couldn't accept
     * (`reason` `payment_returned`), which never count toward `refund_status` or the order's
     * refunded amounts. previous_attributes.refund_ids.anyOf[1][] (Value): string. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_ids.anyOf[2] (Value): null.
     * previous_attributes.refund_status (Optional): string or null. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.return_credit_settlements (Optional): Array of {@link
     * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
     * items the buyer returned, such as an exchange's replacement order. Included in
     * settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1]
     * (Value): Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
     * this order from items the buyer returned, such as an exchange's replacement order. Included
     * in settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1][]
     * (Value): {@link OrderReturnCreditSettlementPreviousAttributes}.
     * previous_attributes.return_credit_settlements.anyOf[2] (Value): null.
     * previous_attributes.return_resolution_id (Optional): string or null. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. previous_attributes.return_resolution_id.anyOf[1] (Value): string. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * previous_attributes.return_resolution_id.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * OrderSettlementAmountsPreviousAttributes} or null. How much of the order has been paid,
     * refunded, credited, written off, and settled as tips, and what is still outstanding.
     * previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * OrderSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.shop_id (Optional): string or null. ID of the shop that
     * started checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that
     * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * previous_attributes.shop_id.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Whether the order still accepts changes and new payments. An order closed as
     * paid reopens if reversing a recorded invoice payment leaves an outstanding order balance.
     * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed
     * order. Value enum: "open", "closed". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.subscription (Optional): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes} or null. Subscription summary included when
     * `expand` names `subscription`; `null` when expanded and this order does not bill a
     * subscription. Present only when `expand` includes `subscription`; `null` when expanded and
     * there is no related subscription. previous_attributes.subscription.anyOf[1] (Value): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes}. previous_attributes.subscription.anyOf[2]
     * (Value): null. previous_attributes.subscription_cycle (Optional): integer or null. Charged
     * subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped
     * renewals do not advance the cycle. previous_attributes.subscription_cycle.anyOf[1] (Value):
     * integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
     * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     * previous_attributes.subscription_cycle.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_changed_at (Optional): string or null. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it.
     * previous_attributes.subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     * previous_attributes.subscription_delivery_changed_at.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_number (Optional): integer or null. Position of
     * this delivery among the deliveries one charge paid for, starting at 2. Null when this is not
     * a prepaid delivery order. previous_attributes.subscription_delivery_number.anyOf[1] (Value):
     * integer. Position of this delivery among the deliveries one charge paid for, starting at 2.
     * Null when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     * previous_attributes.subscription_delivery_number.anyOf[2] (Value): null.
     * previous_attributes.subscription_id (Optional): string or null. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_id.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Plan summary included when
     * `expand` names `subscription_plan`; `null` when expanded and this order does not bill a
     * subscription plan. Present only when `expand` includes `subscription_plan`; `null` when
     * expanded and there is no related subscription plan.
     * previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure
     * is allowed, and pay while open without an active attempt and with an outstanding balance or
     * payment-method setup available. Always present with merchant credentials. [] enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now, independent of permissions.
     * Includes close when closure is allowed, and pay while open without an active attempt and
     * with an outstanding balance or payment-method setup available. Always present with merchant
     * credentials. [] enum: "close", "pay", "resolve_inventory_exception".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link OrderTaxPreviousAttributes} or
     * null. The order's tax state: whether tax is enabled, its status, location, exemption, and
     * per-jurisdiction rows. previous_attributes.tax.anyOf[1] (Value): {@link
     * OrderTaxPreviousAttributes}. previous_attributes.tax.anyOf[2] (Value): null.
     * previous_attributes.ticketed_event (Optional): {@link TicketedEventPreviousAttributes} or
     * null. Event and tickets this order sold through an event payment link. Absent on other
     * orders. previous_attributes.ticketed_event.anyOf[1] (Value): {@link
     * TicketedEventPreviousAttributes}. previous_attributes.ticketed_event.anyOf[2] (Value): null.
     * previous_attributes.tips (Optional): Array of {@link TipPreviousAttributes} or null. Tips on
     * the order, each with its requested, settled, and refunded amounts. A tip cleared before
     * payment stays listed as canceled. previous_attributes.tips.anyOf[1] (Value): Array of {@link
     * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and refunded
     * amounts. A tip cleared before payment stays listed as canceled.
     * previous_attributes.tips.anyOf[1][] (Value): {@link TipPreviousAttributes}.
     * previous_attributes.tips.anyOf[2] (Value): null. previous_attributes.updated_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Order version for optimistic concurrency. Send this value as
     * the expected version when changing the order. Increases with every change to the order.
     * Ignore an order webhook snapshot whose version is lower than one you have already applied.
     * previous_attributes.version.anyOf[1] (Value): integer. Order version for optimistic
     * concurrency. Send this value as the expected version when changing the order. Increases with
     * every change to the order. Ignore an order webhook snapshot whose version is lower than one
     * you have already applied. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`,
         * `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`,
         * `loyalty`.
         */
        "object": WebhookOrder;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_review_id (Optional): string or
         * null. The earliest open or resolving payment review on this order's counted payments.
         * `null` when no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. active_payment_review_id.anyOf[1] (Value): string. The
         * earliest open or resolving payment review on this order's counted payments. `null` when
         * no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
         * active_payment_review_id.anyOf[2] (Value): null. authorization_amounts (Optional):
         * {@link OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and
         * still capturable on the order's payments. authorization_amounts.anyOf[1] (Value): {@link
         * OrderAuthorizationAmountsPreviousAttributes}. authorization_amounts.anyOf[2] (Value):
         * null. available_store_credit (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the
         * customer authorized to use store credit in this checkout. Available with the headless
         * checkout token for a merchant-named customer or a credential issued by checkout email
         * confirmation. Omitted when no credit is available. available_store_credit.anyOf[1]
         * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards
         * linked to the customer authorized to use store credit in this checkout. Available with
         * the headless checkout token for a merchant-named customer or a credential issued by
         * checkout email confirmation. Omitted when no credit is available.
         * available_store_credit.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. available_store_credit.anyOf[2] (Value):
         * null. buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes} or null.
         * Email and phone saved when payment started, from the pay request or checkout session.
         * After payment, Flint can fill an empty phone field on the linked customer and can also
         * fill an empty email field for checkout sessions. buyer_contact.anyOf[1] (Value): {@link
         * CheckoutBuyerContactPreviousAttributes}. buyer_contact.anyOf[2] (Value): null.
         * buyer_note (Optional): string or null. A note to the buyer. buyer_note.anyOf[1] (Value):
         * string. A note to the buyer. buyer_note.anyOf[2] (Value): null. charges (Optional):
         * Array of {@link OrderChargePreviousAttributes} or null. Charges added to the order, such
         * as delivery or service fees, each with its applied amount, tax, and refunded amount.
         * charges.anyOf[1] (Value): Array of {@link OrderChargePreviousAttributes}. Charges added
         * to the order, such as delivery or service fees, each with its applied amount, tax, and
         * refunded amount. charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
         * charges.anyOf[2] (Value): null. checkout_billing_contact (Optional): {@link
         * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles
         * for billing details supplied by its Checkout or embedded payment credential. Omitted for
         * buyer credentials and when no billing details were recorded.
         * checkout_billing_contact.anyOf[1] (Value): {@link
         * CheckoutBillingContactPreviousAttributes}. checkout_billing_contact.anyOf[2] (Value):
         * null. checkout_session_ids (Optional): Array of string or null. IDs of the checkout
         * sessions opened for this order. checkout_session_ids.anyOf[1] (Value): Array of string.
         * IDs of the checkout sessions opened for this order. checkout_session_ids.anyOf[1][]
         * (Value): string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". checkout_session_ids.anyOf[2]
         * (Value): null. client_reference (Optional): string or null. The reference the payment
         * link URL or resolve request carried, such as your user ID. `null` when none was sent or
         * checkout did not start from a payment link. Returned only to merchant credentials;
         * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not
         * proof of identity. Always present with merchant credentials. client_reference.anyOf[1]
         * (Value): string. The reference the payment link URL or resolve request carried, such as
         * your user ID. `null` when none was sent or checkout did not start from a payment link.
         * Returned only to merchant credentials; omitted for buyer credentials. Set by the buyer's
         * browser, so treat it as a claim, not proof of identity. Always present with merchant
         * credentials. minLength: 1. maxLength: 255. client_reference.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the order last closed. Present exactly when
         * status is closed. closed_at.anyOf[1] (Value): string. When the order last closed.
         * Present exactly when status is closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_reason (Optional):
         * string or null. Why the order closed. Present exactly when status is closed. Flint
         * returns other for an unrecognized reason and may add new values. Value enum:
         * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
         * "superseded", "return_resolution_canceled", "other". closed_reason.anyOf[1] (Value):
         * string. Why the order closed. Present exactly when status is closed. Flint returns other
         * for an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
         * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
         * "return_resolution_canceled", "other". closed_reason.anyOf[2] (Value): null.
         * closed_reason_message (Optional): string or null. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[1] (Value): string. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[2] (Value): null. created_at (Optional): string or null.
         * RFC3339 timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * custom_field_answers (Optional): Array of {@link CustomFieldAnswerPreviousAttributes} or
         * null. The buyer’s answers in question order. Flint records payment link answers when the
         * link is resolved and session-defined answers when payment starts. Each answer keeps the
         * field’s key, label, and type from that moment. Session-defined checkboxes appear even
         * when unchecked. Older payment link orders can instead have answers in metadata as
         * custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
         * records payment link answers when the link is resolved and session-defined answers when
         * payment starts. Each answer keeps the field’s key, label, and type from that moment.
         * Session-defined checkboxes appear even when unchecked. Older payment link orders can
         * instead have answers in metadata as custom_field_<key>. Deleting the customer removes
         * the answers. Returned only to merchant credentials; omitted for buyer credentials.
         * Always present with merchant credentials. maxItems: 20. custom_field_answers.anyOf[1][]
         * (Value): {@link CustomFieldAnswerPreviousAttributes}. custom_field_answers.anyOf[2]
         * (Value): null. customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or
         * null. Customer summary included when `expand` names `customer`; `null` when expanded and
         * no customer is linked. Present only when `expand` includes `customer`; `null` when
         * expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer this order belongs to.
         * customer_id.anyOf[1] (Value): string. ID of the customer this order belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * deferred_promotions (Optional): Array of {@link DeferredPromotionPreviousAttributes} or
         * null. Promotions accepted at subscription signup. They attach when the subscription is
         * provisioned and first discount its first charged cycle. They do not discount this order
         * and are separate from discounts and order totals. Always present; empty when no
         * promotions are deferred. deferred_promotions.anyOf[1] (Value): Array of {@link
         * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
         * attach when the subscription is provisioned and first discount its first charged cycle.
         * They do not discount this order and are separate from discounts and order totals. Always
         * present; empty when no promotions are deferred. deferred_promotions.anyOf[1][] (Value):
         * {@link DeferredPromotionPreviousAttributes}. deferred_promotions.anyOf[2] (Value): null.
         * delivery (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method,
         * type and recipient of governing_delivery_selection_id. The address remains in
         * delivery_destination. Omitted when no shipment or local-delivery selection governs the
         * order. delivery.anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_destination (Optional): {@link
         * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
         * destination committed for this order. Payment freezes this value; fulfillment recipient
         * changes do not replace it. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. delivery_destination.anyOf[1] (Value): {@link
         * OrderDeliveryDestinationPreviousAttributes}. delivery_destination.anyOf[2] (Value):
         * null. discounts (Optional): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
         * each with its amount, status, and the line items and charges it covers.
         * discounts.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each
         * with its amount, status, and the line items and charges it covers. discounts.anyOf[1][]
         * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. discounts.anyOf[2]
         * (Value): null. dispute_status (Optional): string or null. Aggregate dispute state across
         * the order's counted payment intents, excluding payment_returned. Always returned to
         * merchant credentials and omitted from buyer reads. Open states take precedence in this
         * order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
         * other. Otherwise the most severe closed state wins: lost, won, prevented,
         * inquiry_closed; none when no disputes count. List individual cases with GET
         * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
         * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
         * "needs_response", "under_review", "won", "lost", "prevented", "other".
         * dispute_status.anyOf[1] (Value): string. Aggregate dispute state across the order's
         * counted payment intents, excluding payment_returned. Always returned to merchant
         * credentials and omitted from buyer reads. Open states take precedence in this order:
         * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other.
         * Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none
         * when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}.
         * Always present with merchant credentials. Value enum: "none", "inquiry_needs_response",
         * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
         * "lost", "prevented", "other". dispute_status.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * fulfillment_status (Optional): string or null. Aggregate progress across the order's
         * fulfillment quantities. Units refunded before handoff are no longer required. Value
         * enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled", "not_applicable",
         * "closed". fulfillment_status.anyOf[1] (Value): string. Aggregate progress across the
         * order's fulfillment quantities. Units refunded before handoff are no longer required.
         * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
         * "not_applicable", "closed". fulfillment_status.anyOf[2] (Value): null. fulfillments
         * (Optional): Array of {@link FulfillmentPreviousAttributes} or null. Fulfillments created
         * for the order, each covering a set of its line items. fulfillments.anyOf[1] (Value):
         * Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for the order, each
         * covering a set of its line items. fulfillments.anyOf[1][] (Value): {@link
         * FulfillmentPreviousAttributes}. fulfillments.anyOf[2] (Value): null. gift_card_estimate
         * (Optional): {@link OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how
         * the order balance splits between gift cards and the payment processor.
         * gift_card_estimate.anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
         * gift_card_estimate.anyOf[2] (Value): null. gift_card_settlements (Optional): Array of
         * {@link OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions
         * applied to the order's payments. gift_card_settlements.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
         * order's payments. gift_card_settlements.anyOf[1][] (Value): {@link
         * OrderGiftCardSettlementPreviousAttributes}. gift_card_settlements.anyOf[2] (Value):
         * null. gift_card_tender_enabled (Optional): boolean or null. Whether gift cards can pay
         * for this order now. Gift cards pay only USD orders that still accept changes, are not
         * subscription purchases, and whose merchant has at least one gift card that is not closed
         * in this environment. Gift cards cannot fund gift card purchases; this is false when
         * those purchases leave no amount eligible for gift card tender. Recomputed on each read;
         * a spent but open card still counts. gift_card_tender_enabled.anyOf[1] (Value): boolean.
         * Whether gift cards can pay for this order now. Gift cards pay only USD orders that still
         * accept changes, are not subscription purchases, and whose merchant has at least one gift
         * card that is not closed in this environment. Gift cards cannot fund gift card purchases;
         * this is false when those purchases leave no amount eligible for gift card tender.
         * Recomputed on each read; a spent but open card still counts.
         * gift_card_tender_enabled.anyOf[2] (Value): null. gift_cards (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the
         * order, with each card's available balance. gift_cards.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order, with
         * each card's available balance. gift_cards.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. gift_cards.anyOf[2] (Value): null.
         * governing_delivery_selection_id (Optional): string or null. ID of the delivery selection
         * that governs this order, including pickup choices without a delivery destination: the
         * checkout's provisional selection before payment, and the selection a payment committed
         * after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no
         * selection governs the order. While set, change the destination through the delivery
         * selection. governing_delivery_selection_id.anyOf[1] (Value): string. ID of the delivery
         * selection that governs this order, including pickup choices without a delivery
         * destination: the checkout's provisional selection before payment, and the selection a
         * payment committed after. Read it with GET
         * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
         * order. While set, change the destination through the delivery selection. Example:
         * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". governing_delivery_selection_id.anyOf[2] (Value):
         * null. handover (Optional): Alternative shapes (see declared variants) or null. How the
         * buyer receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer
         * receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1].anyOf[1] (Value): {@link OrderHandoverPreviousAttributes}.
         * handover.anyOf[1].anyOf[2] (Value): object. handover.anyOf[1].anyOf[2].location_id
         * (Optional): string or null. Active location with a complete address where the buyer
         * receives the goods. Inventory and automatic tax use this location.
         * handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active location with a
         * complete address where the buyer receives the goods. Inventory and automatic tax use
         * this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. handover.anyOf[2]
         * (Value): null. has_unshipped_quantity (Optional): boolean or null. Whether any quantity
         * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
         * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or
         * local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed,
         * or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
         * fulfillments, and completed fulfillments count as handed over. Failed and no-show
         * fulfillments count only through quantity they release. This field is computed at read
         * time and is independent of payment status. has_unshipped_quantity.anyOf[1] (Value):
         * boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status
         * is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
         * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
         * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count.
         * Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over.
         * Failed and no-show fulfillments count only through quantity they release. This field is
         * computed at read time and is independent of payment status.
         * has_unshipped_quantity.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[1] (Value): string.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[2] (Value): null.
         * inventory_exception_reason (Optional): string or null. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[1] (Value): string. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[2] (Value): null.
         * inventory_exception_resolution_message (Optional): string or null. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[1] (Value): string. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[2] (Value): null.
         * inventory_exception_status (Optional): string or null. Whether an inventory problem
         * after payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[1] (Value): string. Whether an inventory problem after
         * payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[2] (Value): null. inventory_reservation_id (Optional):
         * string or null. The reservation holding stock for this order, when one exists.
         * inventory_reservation_id.anyOf[1] (Value): string. The reservation holding stock for
         * this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * inventory_reservation_id.anyOf[2] (Value): null. inventory_routing_source (Optional):
         * {@link InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked
         * demand is routed. Required before an order containing tracked variants can hold stock.
         * inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. invoice_id (Optional): string or null. The invoice associated with this order.
         * Null when the order has no linked invoice. A replacement invoice updates this ID.
         * Voiding an invoice preserves the link except when a subscription renewal resumes payment
         * on its order after stock becomes available. invoice_id.anyOf[1] (Value): string. The
         * invoice associated with this order. Null when the order has no linked invoice. A
         * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
         * subscription renewal resumes payment on its order after stock becomes available.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * is_on_payment_terms (Optional): boolean or null. Whether the order is on payment terms:
         * its invoice is issued, has a balance, and was due after the day it was issued.
         * Fulfillment does not wait for payment while this is true. It follows the invoice, so it
         * changes without advancing the order's `version`. `false` for an order with no invoice, a
         * draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
         * credited or written off. is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
         * order is on payment terms: its invoice is issued, has a balance, and was due after the
         * day it was issued. Fulfillment does not wait for payment while this is true. It follows
         * the invoice, so it changes without advancing the order's `version`. `false` for an order
         * with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice
         * that is paid, credited or written off. is_on_payment_terms.anyOf[2] (Value): null.
         * line_items (Optional): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}
         * or null. Items the order sells, each with its pricing, tax, and fulfillment quantities.
         * line_items.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order sells, each with its
         * pricing, tax, and fulfillment quantities. line_items.anyOf[1][] (Value): {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. line_items.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. order_id (Optional): string or null.
         * Unique identifier for this order, prefixed `ord_`. order_id.anyOf[1] (Value): string.
         * Unique identifier for this order, prefixed `ord_`. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_number
         * (Optional): string or null. Human-readable order number for receipts and merchant
         * reference. order_number.anyOf[1] (Value): string. Human-readable order number for
         * receipts and merchant reference. order_number.anyOf[2] (Value): null. origin (Optional):
         * string or null. How the order was created. invoice means a Quick Pay invoice created the
         * order; attaching an invoice to an existing order preserves its origin. Value enum:
         * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
         * "invoice". origin.anyOf[1] (Value): string. How the order was created. invoice means a
         * Quick Pay invoice created the order; attaching an invoice to an existing order preserves
         * its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout", "api",
         * "subscription", "invoice". origin.anyOf[2] (Value): null. paid_at (Optional): string or
         * null. When the current paid state began, including a final capture that releases the
         * remaining balance. A reversal that reopens the order clears this timestamp. `null` when
         * `payment_status` isn't `paid`, including an order whose balance was written off without
         * being paid. paid_at.anyOf[1] (Value): string. When the current paid state began,
         * including a final capture that releases the remaining balance. A reversal that reopens
         * the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an
         * order whose balance was written off without being paid. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_intent_ids (Optional):
         * Array of string or null. IDs of the payment intents created to collect this order.
         * payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment intents created
         * to collect this order. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
         * `expand` names `payment_intents`. payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included when `expand`
         * names `payment_intents`. payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. Payment link that created this order or
         * started the subscription it renews. Absent for other orders. Filter GET /v1/orders by
         * payment_link_id to list a link's orders. payment_link_id.anyOf[1] (Value): string.
         * Payment link that created this order or started the subscription it renews. Absent for
         * other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_status
         * (Optional): string or null. Collection progress. Reversing a recorded invoice payment
         * can move this back to unpaid or partially_paid. An invoice write-off also completes
         * collection without receiving the written-off amount. Value enum: "unpaid",
         * "partially_paid", "paid". payment_status.anyOf[1] (Value): string. Collection progress.
         * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
         * invoice write-off also completes collection without receiving the written-off amount.
         * Value enum: "unpaid", "partially_paid", "paid". payment_status.anyOf[2] (Value): null.
         * pending_order_edit_id (Optional): string or null. The order edit waiting for its balance
         * payment. While it is set, the units that edit removes can't join a fulfillment and the
         * order refuses another edit. `null` when there is none. Omitted for buyer credentials.
         * Always present with merchant credentials. pending_order_edit_id.anyOf[1] (Value):
         * string. The order edit waiting for its balance payment. While it is set, the units that
         * edit removes can't join a fulfillment and the order refuses another edit. `null` when
         * there is none. Omitted for buyer credentials. Always present with merchant credentials.
         * Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A". pending_order_edit_id.anyOf[2] (Value): null.
         * placed_on_account_at (Optional): string or null. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account.
         * placed_on_account_at.anyOf[1] (Value): string. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". placed_on_account_at.anyOf[2] (Value): null. prepayment_order_id
         * (Optional): string or null. Order that paid for this prepaid delivery. Null when this is
         * not a prepaid delivery order. prepayment_order_id.anyOf[1] (Value): string. Order that
         * paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". prepayment_order_id.anyOf[2] (Value): null.
         * pricing_amounts (Optional): {@link PricingAmountsPreviousAttributes} or null. The
         * order's money totals: subtotal, discounts, charges, tax, requested tip, and total.
         * pricing_amounts.anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}.
         * pricing_amounts.anyOf[2] (Value): null. refund_ids (Optional): Array of string or null.
         * IDs of the refunds that name this order. This includes refunds Flint makes to return a
         * payment it couldn't accept (`reason` `payment_returned`), which never count toward
         * `refund_status` or the order's refunded amounts. refund_ids.anyOf[1] (Value): Array of
         * string. IDs of the refunds that name this order. This includes refunds Flint makes to
         * return a payment it couldn't accept (`reason` `payment_returned`), which never count
         * toward `refund_status` or the order's refunded amounts. refund_ids.anyOf[1][] (Value):
         * string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refund_ids.anyOf[2] (Value): null.
         * refund_status (Optional): string or null. Refund progress for collected money. Refunds
         * with `reason` `payment_returned` return money the order never received and don't count.
         * Value enum: "none", "partially_refunded", "refunded". refund_status.anyOf[1] (Value):
         * string. Refund progress for collected money. Refunds with `reason` `payment_returned`
         * return money the order never received and don't count. Value enum: "none",
         * "partially_refunded", "refunded". refund_status.anyOf[2] (Value): null.
         * return_credit_settlements (Optional): Array of {@link
         * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1] (Value): Array of
         * {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1][] (Value): {@link
         * OrderReturnCreditSettlementPreviousAttributes}. return_credit_settlements.anyOf[2]
         * (Value): null. return_resolution_id (Optional): string or null. ID of the return
         * resolution that created this order as a replacement. Omitted for orders a return did not
         * create. return_resolution_id.anyOf[1] (Value): string. ID of the return resolution that
         * created this order as a replacement. Omitted for orders a return did not create.
         * Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". return_resolution_id.anyOf[2] (Value):
         * null. settlement_amounts (Optional): {@link OrderSettlementAmountsPreviousAttributes} or
         * null. How much of the order has been paid, refunded, credited, written off, and settled
         * as tips, and what is still outstanding. settlement_amounts.anyOf[1] (Value): {@link
         * OrderSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value): null.
         * shop_id (Optional): string or null. ID of the shop that started checkout.
         * shop_id.anyOf[1] (Value): string. ID of the shop that started checkout. Example:
         * "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value): null. status (Optional):
         * string or null. Whether the order still accepts changes and new payments. An order
         * closed as paid reopens if reversing a recorded invoice payment leaves an outstanding
         * order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits
         * continue on a closed order. Value enum: "open", "closed". status.anyOf[1] (Value):
         * string. Whether the order still accepts changes and new payments. An order closed as
         * paid reopens if reversing a recorded invoice payment leaves an outstanding order
         * balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on
         * a closed order. Value enum: "open", "closed". status.anyOf[2] (Value): null.
         * subscription (Optional): {@link ExpandedSubscriptionSummaryPreviousAttributes} or null.
         * Subscription summary included when `expand` names `subscription`; `null` when expanded
         * and this order does not bill a subscription. Present only when `expand` includes
         * `subscription`; `null` when expanded and there is no related subscription.
         * subscription.anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}.
         * subscription.anyOf[2] (Value): null. subscription_cycle (Optional): integer or null.
         * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries
         * and skipped renewals do not advance the cycle. subscription_cycle.anyOf[1] (Value):
         * integer. Charged subscription cycle associated with this order. Signup is cycle 1;
         * unpaid retries and skipped renewals do not advance the cycle. Format: uint64. minimum:
         * 0. subscription_cycle.anyOf[2] (Value): null. subscription_delivery_changed_at
         * (Optional): string or null. Time the subscriber changed delivery after this paid renewal
         * was prepared. The order keeps its committed destination until you correct it or refund
         * and replace it. subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
         * subscriber changed delivery after this paid renewal was prepared. The order keeps its
         * committed destination until you correct it or refund and replace it. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". subscription_delivery_changed_at.anyOf[2] (Value):
         * null. subscription_delivery_number (Optional): integer or null. Position of this
         * delivery among the deliveries one charge paid for, starting at 2. Null when this is not
         * a prepaid delivery order. subscription_delivery_number.anyOf[1] (Value): integer.
         * Position of this delivery among the deliveries one charge paid for, starting at 2. Null
         * when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
         * subscription_delivery_number.anyOf[2] (Value): null. subscription_id (Optional): string
         * or null. ID of the subscription this order bills. Absent on an order that isn't from a
         * subscription. subscription_id.anyOf[1] (Value): string. ID of the subscription this
         * order bills. Absent on an order that isn't from a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Plan summary included when `expand` names `subscription_plan`; `null` when
         * expanded and this order does not bill a subscription plan. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan this
         * order bills. Absent on an order that isn't from a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan this order
         * bills. Absent on an order that isn't from a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, independent of permissions. Includes close when closure is allowed, and pay while
         * open without an active attempt and with an outstanding balance or payment-method setup
         * available. Always present with merchant credentials. [] enum: "close", "pay",
         * "resolve_inventory_exception". supported_actions.anyOf[1] (Value): Array of string.
         * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
         * closure is allowed, and pay while open without an active attempt and with an outstanding
         * balance or payment-method setup available. Always present with merchant credentials. []
         * enum: "close", "pay", "resolve_inventory_exception". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "close", "pay", "resolve_inventory_exception".
         * supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * OrderTaxPreviousAttributes} or null. The order's tax state: whether tax is enabled, its
         * status, location, exemption, and per-jurisdiction rows. tax.anyOf[1] (Value): {@link
         * OrderTaxPreviousAttributes}. tax.anyOf[2] (Value): null. ticketed_event (Optional):
         * {@link TicketedEventPreviousAttributes} or null. Event and tickets this order sold
         * through an event payment link. Absent on other orders. ticketed_event.anyOf[1] (Value):
         * {@link TicketedEventPreviousAttributes}. ticketed_event.anyOf[2] (Value): null. tips
         * (Optional): Array of {@link TipPreviousAttributes} or null. Tips on the order, each with
         * its requested, settled, and refunded amounts. A tip cleared before payment stays listed
         * as canceled. tips.anyOf[1] (Value): Array of {@link TipPreviousAttributes}. Tips on the
         * order, each with its requested, settled, and refunded amounts. A tip cleared before
         * payment stays listed as canceled. tips.anyOf[1][] (Value): {@link
         * TipPreviousAttributes}. tips.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Order version for optimistic concurrency. Send this value
         * as the expected version when changing the order. Increases with every change to the
         * order. Ignore an order webhook snapshot whose version is lower than one you have already
         * applied. version.anyOf[1] (Value): integer. Order version for optimistic concurrency.
         * Send this value as the expected version when changing the order. Increases with every
         * change to the order. Ignore an order webhook snapshot whose version is lower than one
         * you have already applied. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The earliest open or resolving payment review on this order's counted payments.
             * `null` when no review is open or resolving. List reviews with GET
             * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always
             * present with merchant credentials. anyOf[1] (Value): string. The earliest open or
             * resolving payment review on this order's counted payments. `null` when no review is
             * open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open.
             * Omitted for buyer credentials. Always present with merchant credentials. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "active_payment_review_id"?: ((string) | (null));
            /**
             * The amounts authorized and still capturable on the order's payments. anyOf[1]
             * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            /**
             * Spendable cards linked to the customer authorized to use store credit in this
             * checkout. Available with the headless checkout token for a merchant-named customer
             * or a credential issued by checkout email confirmation. Omitted when no credit is
             * available. anyOf[1] (Value): Array of {@link
             * OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the customer
             * authorized to use store credit in this checkout. Available with the headless
             * checkout token for a merchant-named customer or a credential issued by checkout
             * email confirmation. Omitted when no credit is available. anyOf[1][] (Value): {@link
             * OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * Email and phone saved when payment started, from the pay request or checkout
             * session. After payment, Flint can fill an empty phone field on the linked customer
             * and can also fill an empty email field for checkout sessions. anyOf[1] (Value):
             * {@link CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * A note to the buyer. anyOf[1] (Value): string. A note to the buyer. anyOf[2]
             * (Value): null.
             */
            "buyer_note"?: ((string) | (null));
            /**
             * Charges added to the order, such as delivery or service fees, each with its applied
             * amount, tax, and refunded amount. anyOf[1] (Value): Array of {@link
             * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or
             * service fees, each with its applied amount, tax, and refunded amount. anyOf[1][]
             * (Value): {@link OrderChargePreviousAttributes}. anyOf[2] (Value): null.
             */
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            /**
             * Read the order after payment settles for billing details supplied by its Checkout or
             * embedded payment credential. Omitted for buyer credentials and when no billing
             * details were recorded. anyOf[1] (Value): {@link
             * CheckoutBillingContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            /**
             * IDs of the checkout sessions opened for this order. anyOf[1] (Value): Array of
             * string. IDs of the checkout sessions opened for this order. anyOf[1][] (Value):
             * string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_ids"?: ((Array<string>) | (null));
            /**
             * The reference the payment link URL or resolve request carried, such as your user ID.
             * `null` when none was sent or checkout did not start from a payment link. Returned
             * only to merchant credentials; omitted for buyer credentials. Set by the buyer's
             * browser, so treat it as a claim, not proof of identity. Always present with merchant
             * credentials. anyOf[1] (Value): string. The reference the payment link URL or resolve
             * request carried, such as your user ID. `null` when none was sent or checkout did not
             * start from a payment link. Returned only to merchant credentials; omitted for buyer
             * credentials. Set by the buyer's browser, so treat it as a claim, not proof of
             * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * When the order last closed. Present exactly when status is closed. anyOf[1] (Value):
             * string. When the order last closed. Present exactly when status is closed. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * Why the order closed. Present exactly when status is closed. Flint returns other for
             * an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[1] (Value): string. Why the order
             * closed. Present exactly when status is closed. Flint returns other for an
             * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[2] (Value): null.
             */
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The caller note supplied when closing the order. System closures leave it absent. It
             * is not shown to the buyer. anyOf[1] (Value): string. The caller note supplied when
             * closing the order. System closures leave it absent. It is not shown to the buyer.
             * anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): Array of {@link CustomFieldAnswerPreviousAttributes}.
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Customer summary included when `expand` names `customer`; `null` when expanded and
             * no customer is linked. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer this order belongs to. anyOf[1] (Value): string. ID of the
             * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Promotions accepted at subscription signup. They attach when the subscription is
             * provisioned and first discount its first charged cycle. They do not discount this
             * order and are separate from discounts and order totals. Always present; empty when
             * no promotions are deferred. anyOf[1] (Value): Array of {@link
             * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup.
             * They attach when the subscription is provisioned and first discount its first
             * charged cycle. They do not discount this order and are separate from discounts and
             * order totals. Always present; empty when no promotions are deferred. anyOf[1][]
             * (Value): {@link DeferredPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            /**
             * Method, type and recipient of governing_delivery_selection_id. The address remains
             * in delivery_destination. Omitted when no shipment or local-delivery selection
             * governs the order. anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            /**
             * The shipment or local-delivery destination committed for this order. Payment freezes
             * this value; fulfillment recipient changes do not replace it. Omitted for a checkout
             * session credential that doesn't act for the customer the buyer verified. anyOf[1]
             * (Value): {@link OrderDeliveryDestinationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            /**
             * Discounts applied to the order, each with its amount, status, and the line items and
             * charges it covers. anyOf[1] (Value): Array of {@link
             * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order,
             * each with its amount, status, and the line items and charges it covers. anyOf[1][]
             * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            /**
             * Aggregate dispute state across the order's counted payment intents, excluding
             * payment_returned. Always returned to merchant credentials and omitted from buyer
             * reads. Open states take precedence in this order: needs_response, under_review,
             * inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe
             * closed state wins: lost, won, prevented, inquiry_closed; none when no disputes
             * count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
             * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
             * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
             * "lost", "prevented", "other". anyOf[1] (Value): string. Aggregate dispute state
             * across the order's counted payment intents, excluding payment_returned. Always
             * returned to merchant credentials and omitted from buyer reads. Open states take
             * precedence in this order: needs_response, under_review, inquiry_needs_response,
             * inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won,
             * prevented, inquiry_closed; none when no disputes count. List individual cases with
             * GET /v1/disputes?order_id={order_id}. Always present with merchant credentials.
             * Value enum: "none", "inquiry_needs_response", "inquiry_under_review",
             * "inquiry_closed", "needs_response", "under_review", "won", "lost", "prevented",
             * "other". anyOf[2] (Value): null.
             */
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[1] (Value): string.
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[2] (Value): null.
             */
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            /**
             * Fulfillments created for the order, each covering a set of its line items. anyOf[1]
             * (Value): Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for
             * the order, each covering a set of its line items. anyOf[1][] (Value): {@link
             * FulfillmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            /**
             * An estimate of how the order balance splits between gift cards and the payment
             * processor. anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            /**
             * The gift card redemptions applied to the order's payments. anyOf[1] (Value): Array
             * of {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions
             * applied to the order's payments. anyOf[1][] (Value): {@link
             * OrderGiftCardSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            /**
             * Whether gift cards can pay for this order now. Gift cards pay only USD orders that
             * still accept changes, are not subscription purchases, and whose merchant has at
             * least one gift card that is not closed in this environment. Gift cards cannot fund
             * gift card purchases; this is false when those purchases leave no amount eligible for
             * gift card tender. Recomputed on each read; a spent but open card still counts.
             * anyOf[1] (Value): boolean. Whether gift cards can pay for this order now. Gift cards
             * pay only USD orders that still accept changes, are not subscription purchases, and
             * whose merchant has at least one gift card that is not closed in this environment.
             * Gift cards cannot fund gift card purchases; this is false when those purchases leave
             * no amount eligible for gift card tender. Recomputed on each read; a spent but open
             * card still counts. anyOf[2] (Value): null.
             */
            "gift_card_tender_enabled"?: ((boolean) | (null));
            /**
             * Gift cards available to pay the order, with each card's available balance. anyOf[1]
             * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards
             * available to pay the order, with each card's available balance. anyOf[1][] (Value):
             * {@link OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * ID of the delivery selection that governs this order, including pickup choices
             * without a delivery destination: the checkout's provisional selection before payment,
             * and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. anyOf[1]
             * (Value): string. ID of the delivery selection that governs this order, including
             * pickup choices without a delivery destination: the checkout's provisional selection
             * before payment, and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. Example:
             * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2] (Value): null.
             */
            "governing_delivery_selection_id"?: ((string) | (null));
            /**
             * How the buyer receives goods at a location in place of a delivery selection. Payment
             * records a completed carry-out or creates an open pickup. Absent without a handover.
             * anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer receives
             * goods at a location in place of a delivery selection. Payment records a completed
             * carry-out or creates an open pickup. Absent without a handover. anyOf[1].anyOf[1]
             * (Value): {@link OrderHandoverPreviousAttributes}. anyOf[1].anyOf[2] (Value): object.
             * anyOf[1].anyOf[2].location_id (Optional): string or null. Active location with a
             * complete address where the buyer receives the goods. Inventory and automatic tax use
             * this location. anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
             * location with a complete address where the buyer receives the goods. Inventory and
             * automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             * anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                /**
                 * Active location with a complete address where the buyer receives the goods.
                 * Inventory and automatic tax use this location. anyOf[1] (Value): string. Active
                 * location with a complete address where the buyer receives the goods. Inventory
                 * and automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
                 * anyOf[2] (Value): null.
                 */
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            /**
             * Whether any quantity is still waiting for handoff. True when fulfillment_status is
             * not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
             * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
             * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still
             * count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
             * handed over. Failed and no-show fulfillments count only through quantity they
             * release. This field is computed at read time and is independent of payment status.
             * anyOf[1] (Value): boolean. Whether any quantity is still waiting for handoff. True
             * when fulfillment_status is not_fulfilled or partially_fulfilled and the order has
             * unassigned quantity or a shipment, pickup, or local delivery in pending, accepted,
             * scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and
             * local deliveries still count. Ready pickups, dispatched fulfillments, and completed
             * fulfillments count as handed over. Failed and no-show fulfillments count only
             * through quantity they release. This field is computed at read time and is
             * independent of payment status. anyOf[2] (Value): null.
             */
            "has_unshipped_quantity"?: ((boolean) | (null));
            /**
             * A note for your team. Buyer reads leave it out. anyOf[1] (Value): string. A note for
             * your team. Buyer reads leave it out. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Why inventory could not be committed after payment. The cause remains after
             * resolution. Omitted when no reason was recorded. Unrecognized reasons are returned
             * as other; new values may be added. Value enum: "inventory_deduction_failed",
             * "inventory_handoff_failed", "auto_refund_required", "auto_refund_failed",
             * "policy_resolution_failed", "other". anyOf[1] (Value): string. Why inventory could
             * not be committed after payment. The cause remains after resolution. Omitted when no
             * reason was recorded. Unrecognized reasons are returned as other; new values may be
             * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
             * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
             * anyOf[2] (Value): null.
             */
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The merchant note supplied when resolving the inventory exception. It is not shown
             * to the buyer. anyOf[1] (Value): string. The merchant note supplied when resolving
             * the inventory exception. It is not shown to the buyer. anyOf[2] (Value): null.
             */
            "inventory_exception_resolution_message"?: ((string) | (null));
            /**
             * Whether an inventory problem after payment needs attention. Value enum:
             * "paid_inventory_failed", "resolved". anyOf[1] (Value): string. Whether an inventory
             * problem after payment needs attention. Value enum: "paid_inventory_failed",
             * "resolved". anyOf[2] (Value): null.
             */
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            /**
             * The reservation holding stock for this order, when one exists. anyOf[1] (Value):
             * string. The reservation holding stock for this order, when one exists. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * Where this order's tracked demand is routed. Required before an order containing
             * tracked variants can hold stock. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * The invoice associated with this order. Null when the order has no linked invoice. A
             * replacement invoice updates this ID. Voiding an invoice preserves the link except
             * when a subscription renewal resumes payment on its order after stock becomes
             * available. anyOf[1] (Value): string. The invoice associated with this order. Null
             * when the order has no linked invoice. A replacement invoice updates this ID. Voiding
             * an invoice preserves the link except when a subscription renewal resumes payment on
             * its order after stock becomes available. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the order is on payment terms: its invoice is issued, has a balance, and was
             * due after the day it was issued. Fulfillment does not wait for payment while this is
             * true. It follows the invoice, so it changes without advancing the order's `version`.
             * `false` for an order with no invoice, a draft or voided invoice, an invoice due on
             * receipt, and an invoice that is paid, credited or written off. anyOf[1] (Value):
             * boolean. Whether the order is on payment terms: its invoice is issued, has a
             * balance, and was due after the day it was issued. Fulfillment does not wait for
             * payment while this is true. It follows the invoice, so it changes without advancing
             * the order's `version`. `false` for an order with no invoice, a draft or voided
             * invoice, an invoice due on receipt, and an invoice that is paid, credited or written
             * off. anyOf[2] (Value): null.
             */
            "is_on_payment_terms"?: ((boolean) | (null));
            /**
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}.
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1][] (Value): {@link WebhookSnapshotOrderLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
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
             * Unique identifier for this order, prefixed `ord_`. anyOf[1] (Value): string. Unique
             * identifier for this order, prefixed `ord_`. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Human-readable order number for receipts and merchant reference. anyOf[1] (Value):
             * string. Human-readable order number for receipts and merchant reference. anyOf[2]
             * (Value): null.
             */
            "order_number"?: ((string) | (null));
            /**
             * How the order was created. invoice means a Quick Pay invoice created the order;
             * attaching an invoice to an existing order preserves its origin. Value enum:
             * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
             * "invoice". anyOf[1] (Value): string. How the order was created. invoice means a
             * Quick Pay invoice created the order; attaching an invoice to an existing order
             * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop",
             * "checkout", "api", "subscription", "invoice". anyOf[2] (Value): null.
             */
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            /**
             * When the current paid state began, including a final capture that releases the
             * remaining balance. A reversal that reopens the order clears this timestamp. `null`
             * when `payment_status` isn't `paid`, including an order whose balance was written off
             * without being paid. anyOf[1] (Value): string. When the current paid state began,
             * including a final capture that releases the remaining balance. A reversal that
             * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
             * including an order whose balance was written off without being paid. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * IDs of the payment intents created to collect this order. anyOf[1] (Value): Array of
             * string. IDs of the payment intents created to collect this order. anyOf[1][]
             * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Payment intents included when `expand` names `payment_intents`. anyOf[1] (Value):
             * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents
             * included when `expand` names `payment_intents`. anyOf[1][] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Payment link that created this order or started the subscription it renews. Absent
             * for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders.
             * anyOf[1] (Value): string. Payment link that created this order or started the
             * subscription it renews. Absent for other orders. Filter GET /v1/orders by
             * payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
             * anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Collection progress. Reversing a recorded invoice payment can move this back to
             * unpaid or partially_paid. An invoice write-off also completes collection without
             * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
             * anyOf[1] (Value): string. Collection progress. Reversing a recorded invoice payment
             * can move this back to unpaid or partially_paid. An invoice write-off also completes
             * collection without receiving the written-off amount. Value enum: "unpaid",
             * "partially_paid", "paid". anyOf[2] (Value): null.
             */
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            /**
             * The order edit waiting for its balance payment. While it is set, the units that edit
             * removes can't join a fulfillment and the order refuses another edit. `null` when
             * there is none. Omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): string. The order edit waiting for its balance
             * payment. While it is set, the units that edit removes can't join a fulfillment and
             * the order refuses another edit. `null` when there is none. Omitted for buyer
             * credentials. Always present with merchant credentials. Example:
             * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". anyOf[2] (Value): null.
             */
            "pending_order_edit_id"?: ((string) | (null));
            /**
             * When the buyer placed this order on account at checkout. Null when it was not placed
             * on account. anyOf[1] (Value): string. When the buyer placed this order on account at
             * checkout. Null when it was not placed on account. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "placed_on_account_at"?: ((string) | (null));
            /**
             * Order that paid for this prepaid delivery. Null when this is not a prepaid delivery
             * order. anyOf[1] (Value): string. Order that paid for this prepaid delivery. Null
             * when this is not a prepaid delivery order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "prepayment_order_id"?: ((string) | (null));
            /**
             * The order's money totals: subtotal, discounts, charges, tax, requested tip, and
             * total. anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1] (Value): Array of string.
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1][] (Value): string.
             * Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
             */
            "refund_ids"?: ((Array<string>) | (null));
            /**
             * Refund progress for collected money. Refunds with `reason` `payment_returned` return
             * money the order never received and don't count. Value enum: "none",
             * "partially_refunded", "refunded". anyOf[1] (Value): string. Refund progress for
             * collected money. Refunds with `reason` `payment_returned` return money the order
             * never received and don't count. Value enum: "none", "partially_refunded",
             * "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Value applied to this order from items the buyer returned, such as an exchange's
             * replacement order. Included in settlement_amounts.paid_money. anyOf[1] (Value):
             * Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
             * this order from items the buyer returned, such as an exchange's replacement order.
             * Included in settlement_amounts.paid_money. anyOf[1][] (Value): {@link
             * OrderReturnCreditSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            /**
             * ID of the return resolution that created this order as a replacement. Omitted for
             * orders a return did not create. anyOf[1] (Value): string. ID of the return
             * resolution that created this order as a replacement. Omitted for orders a return did
             * not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". anyOf[2] (Value): null.
             */
            "return_resolution_id"?: ((string) | (null));
            /**
             * How much of the order has been paid, refunded, credited, written off, and settled as
             * tips, and what is still outstanding. anyOf[1] (Value): {@link
             * OrderSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Whether the order still accepts changes and new payments. An order closed as paid
             * reopens if reversing a recorded invoice payment leaves an outstanding order balance.
             * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a
             * closed order. Value enum: "open", "closed". anyOf[1] (Value): string. Whether the
             * order still accepts changes and new payments. An order closed as paid reopens if
             * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
             * fulfillment, disputes, returns, and metadata or note edits continue on a closed
             * order. Value enum: "open", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "closed" | (string & {})) | (null));
            /**
             * Subscription summary included when `expand` names `subscription`; `null` when
             * expanded and this order does not bill a subscription. Present only when `expand`
             * includes `subscription`; `null` when expanded and there is no related subscription.
             * anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            /**
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. anyOf[1] (Value): integer.
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "subscription_cycle"?: ((number) | (null));
            /**
             * Time the subscriber changed delivery after this paid renewal was prepared. The order
             * keeps its committed destination until you correct it or refund and replace it.
             * anyOf[1] (Value): string. Time the subscriber changed delivery after this paid
             * renewal was prepared. The order keeps its committed destination until you correct it
             * or refund and replace it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_changed_at"?: ((string) | (null));
            /**
             * Position of this delivery among the deliveries one charge paid for, starting at 2.
             * Null when this is not a prepaid delivery order. anyOf[1] (Value): integer. Position
             * of this delivery among the deliveries one charge paid for, starting at 2. Null when
             * this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_number"?: ((number) | (null));
            /**
             * ID of the subscription this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription this order bills.
             * Absent on an order that isn't from a subscription. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Plan summary included when `expand` names `subscription_plan`; `null` when expanded
             * and this order does not bill a subscription plan. Present only when `expand`
             * includes `subscription_plan`; `null` when expanded and there is no related
             * subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan this order
             * bills. Absent on an order that isn't from a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
             * closure is allowed, and pay while open without an active attempt and with an
             * outstanding balance or payment-method setup available. Always present with merchant
             * credentials. [] enum: "close", "pay", "resolve_inventory_exception". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts now, independent of
             * permissions. Includes close when closure is allowed, and pay while open without an
             * active attempt and with an outstanding balance or payment-method setup available.
             * Always present with merchant credentials. [] enum: "close", "pay",
             * "resolve_inventory_exception". anyOf[1][] (Value): string. Value enum: "close",
             * "pay", "resolve_inventory_exception". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            /**
             * The order's tax state: whether tax is enabled, its status, location, exemption, and
             * per-jurisdiction rows. anyOf[1] (Value): {@link OrderTaxPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            /**
             * Event and tickets this order sold through an event payment link. Absent on other
             * orders. anyOf[1] (Value): {@link TicketedEventPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            /**
             * Tips on the order, each with its requested, settled, and refunded amounts. A tip
             * cleared before payment stays listed as canceled. anyOf[1] (Value): Array of {@link
             * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and
             * refunded amounts. A tip cleared before payment stays listed as canceled. anyOf[1][]
             * (Value): {@link TipPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Order version for optimistic concurrency. Send this value as the expected version
             * when changing the order. Increases with every change to the order. Ignore an order
             * webhook snapshot whose version is lower than one you have already applied. anyOf[1]
             * (Value): integer. Order version for optimistic concurrency. Send this value as the
             * expected version when changing the order. Increases with every change to the order.
             * Ignore an order webhook snapshot whose version is lower than one you have already
             * applied. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "order.updated". */
    "event_type"?: "order.updated";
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
 * The `order.updated` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type OrderUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookOrder}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`,
     * `setup_collection`, `invoice`, `loyalty`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.active_payment_review_id (Optional): string or
     * null. The earliest open or resolving payment review on this order's counted payments. `null`
     * when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. previous_attributes.active_payment_review_id.anyOf[1] (Value):
     * string. The earliest open or resolving payment review on this order's counted payments.
     * `null` when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * previous_attributes.active_payment_review_id.anyOf[2] (Value): null.
     * previous_attributes.authorization_amounts (Optional): {@link
     * OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and still
     * capturable on the order's payments. previous_attributes.authorization_amounts.anyOf[1]
     * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}.
     * previous_attributes.authorization_amounts.anyOf[2] (Value): null.
     * previous_attributes.available_store_credit (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the customer
     * authorized to use store credit in this checkout. Available with the headless checkout token
     * for a merchant-named customer or a credential issued by checkout email confirmation. Omitted
     * when no credit is available. previous_attributes.available_store_credit.anyOf[1] (Value):
     * Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the
     * customer authorized to use store credit in this checkout. Available with the headless
     * checkout token for a merchant-named customer or a credential issued by checkout email
     * confirmation. Omitted when no credit is available.
     * previous_attributes.available_store_credit.anyOf[1][] (Value): {@link
     * OrderGiftCardSelectionPreviousAttributes}.
     * previous_attributes.available_store_credit.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Email and phone saved when payment started, from the pay request or checkout
     * session. After payment, Flint can fill an empty phone field on the linked customer and can
     * also fill an empty email field for checkout sessions.
     * previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_note (Optional): string or null. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[1] (Value): string. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[2] (Value): null. previous_attributes.charges
     * (Optional): Array of {@link OrderChargePreviousAttributes} or null. Charges added to the
     * order, such as delivery or service fees, each with its applied amount, tax, and refunded
     * amount. previous_attributes.charges.anyOf[1] (Value): Array of {@link
     * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or service
     * fees, each with its applied amount, tax, and refunded amount.
     * previous_attributes.charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
     * previous_attributes.charges.anyOf[2] (Value): null.
     * previous_attributes.checkout_billing_contact (Optional): {@link
     * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles for
     * billing details supplied by its Checkout or embedded payment credential. Omitted for buyer
     * credentials and when no billing details were recorded.
     * previous_attributes.checkout_billing_contact.anyOf[1] (Value): {@link
     * CheckoutBillingContactPreviousAttributes}.
     * previous_attributes.checkout_billing_contact.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_ids (Optional): Array of string or null. IDs of the
     * checkout sessions opened for this order. previous_attributes.checkout_session_ids.anyOf[1]
     * (Value): Array of string. IDs of the checkout sessions opened for this order.
     * previous_attributes.checkout_session_ids.anyOf[1][] (Value): string. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_ids.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The reference the
     * payment link URL or resolve request carried, such as your user ID. `null` when none was sent
     * or checkout did not start from a payment link. Returned only to merchant credentials;
     * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof
     * of identity. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The reference the payment
     * link URL or resolve request carried, such as your user ID. `null` when none was sent or
     * checkout did not start from a payment link. Returned only to merchant credentials; omitted
     * for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof of
     * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * previous_attributes.client_reference.anyOf[2] (Value): null. previous_attributes.closed_at
     * (Optional): string or null. When the order last closed. Present exactly when status is
     * closed. previous_attributes.closed_at.anyOf[1] (Value): string. When the order last closed.
     * Present exactly when status is closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.closed_at.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. Why the order closed. Present exactly when status is closed.
     * Flint returns other for an unrecognized reason and may add new values. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[1] (Value): string. Why the order closed. Present
     * exactly when status is closed. Flint returns other for an unrecognized reason and may add
     * new values. Value enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired",
     * "written_off", "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[1] (Value): string. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. previous_attributes.custom_field_answers.anyOf[1] (Value): Array of
     * {@link CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. maxItems: 20. previous_attributes.custom_field_answers.anyOf[1][]
     * (Value): {@link CustomFieldAnswerPreviousAttributes}.
     * previous_attributes.custom_field_answers.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Customer summary included when `expand` names `customer`; `null` when expanded and
     * no customer is linked. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer this
     * order belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. ID of the
     * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deferred_promotions (Optional): Array of {@link
     * DeferredPromotionPreviousAttributes} or null. Promotions accepted at subscription signup.
     * They attach when the subscription is provisioned and first discount its first charged cycle.
     * They do not discount this order and are separate from discounts and order totals. Always
     * present; empty when no promotions are deferred.
     * previous_attributes.deferred_promotions.anyOf[1] (Value): Array of {@link
     * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
     * attach when the subscription is provisioned and first discount its first charged cycle. They
     * do not discount this order and are separate from discounts and order totals. Always present;
     * empty when no promotions are deferred. previous_attributes.deferred_promotions.anyOf[1][]
     * (Value): {@link DeferredPromotionPreviousAttributes}.
     * previous_attributes.deferred_promotions.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method, type and
     * recipient of governing_delivery_selection_id. The address remains in delivery_destination.
     * Omitted when no shipment or local-delivery selection governs the order.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * OrderDeliverySummaryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_destination (Optional): {@link
     * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
     * destination committed for this order. Payment freezes this value; fulfillment recipient
     * changes do not replace it. Omitted for a checkout session credential that doesn't act for
     * the customer the buyer verified. previous_attributes.delivery_destination.anyOf[1] (Value):
     * {@link OrderDeliveryDestinationPreviousAttributes}.
     * previous_attributes.delivery_destination.anyOf[2] (Value): null.
     * previous_attributes.discounts (Optional): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
     * each with its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each with
     * its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. previous_attributes.discounts.anyOf[2]
     * (Value): null. previous_attributes.dispute_status (Optional): string or null. Aggregate
     * dispute state across the order's counted payment intents, excluding payment_returned. Always
     * returned to merchant credentials and omitted from buyer reads. Open states take precedence
     * in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
     * other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed;
     * none when no disputes count. List individual cases with GET
     * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
     * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
     * "needs_response", "under_review", "won", "lost", "prevented", "other".
     * previous_attributes.dispute_status.anyOf[1] (Value): string. Aggregate dispute state across
     * the order's counted payment intents, excluding payment_returned. Always returned to merchant
     * credentials and omitted from buyer reads. Open states take precedence in this order:
     * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise
     * the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no
     * disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
     * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
     * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost",
     * "prevented", "other". previous_attributes.dispute_status.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.fulfillment_status (Optional): string or null. Aggregate progress across
     * the order's fulfillment quantities. Units refunded before handoff are no longer required.
     * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[1] (Value): string.
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[2]
     * (Value): null. previous_attributes.fulfillments (Optional): Array of {@link
     * FulfillmentPreviousAttributes} or null. Fulfillments created for the order, each covering a
     * set of its line items. previous_attributes.fulfillments.anyOf[1] (Value): Array of {@link
     * FulfillmentPreviousAttributes}. Fulfillments created for the order, each covering a set of
     * its line items. previous_attributes.fulfillments.anyOf[1][] (Value): {@link
     * FulfillmentPreviousAttributes}. previous_attributes.fulfillments.anyOf[2] (Value): null.
     * previous_attributes.gift_card_estimate (Optional): {@link
     * OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how the order balance
     * splits between gift cards and the payment processor.
     * previous_attributes.gift_card_estimate.anyOf[1] (Value): {@link
     * OrderGiftCardEstimatePreviousAttributes}. previous_attributes.gift_card_estimate.anyOf[2]
     * (Value): null. previous_attributes.gift_card_settlements (Optional): Array of {@link
     * OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1] (Value): Array of
     * {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1][] (Value): {@link
     * OrderGiftCardSettlementPreviousAttributes}.
     * previous_attributes.gift_card_settlements.anyOf[2] (Value): null.
     * previous_attributes.gift_card_tender_enabled (Optional): boolean or null. Whether gift cards
     * can pay for this order now. Gift cards pay only USD orders that still accept changes, are
     * not subscription purchases, and whose merchant has at least one gift card that is not closed
     * in this environment. Gift cards cannot fund gift card purchases; this is false when those
     * purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent
     * but open card still counts. previous_attributes.gift_card_tender_enabled.anyOf[1] (Value):
     * boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that
     * still accept changes, are not subscription purchases, and whose merchant has at least one
     * gift card that is not closed in this environment. Gift cards cannot fund gift card
     * purchases; this is false when those purchases leave no amount eligible for gift card tender.
     * Recomputed on each read; a spent but open card still counts.
     * previous_attributes.gift_card_tender_enabled.anyOf[2] (Value): null.
     * previous_attributes.gift_cards (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1] (Value): Array
     * of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1][] (Value):
     * {@link OrderGiftCardSelectionPreviousAttributes}. previous_attributes.gift_cards.anyOf[2]
     * (Value): null. previous_attributes.governing_delivery_selection_id (Optional): string or
     * null. ID of the delivery selection that governs this order, including pickup choices without
     * a delivery destination: the checkout's provisional selection before payment, and the
     * selection a payment committed after. Read it with GET
     * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order.
     * While set, change the destination through the delivery selection.
     * previous_attributes.governing_delivery_selection_id.anyOf[1] (Value): string. ID of the
     * delivery selection that governs this order, including pickup choices without a delivery
     * destination: the checkout's provisional selection before payment, and the selection a
     * payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}.
     * Null when no selection governs the order. While set, change the destination through the
     * delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * previous_attributes.governing_delivery_selection_id.anyOf[2] (Value): null.
     * previous_attributes.handover (Optional): Alternative shapes (see declared variants) or null.
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1] (Value): Alternative shapes (see declared variants).
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1].anyOf[1] (Value): {@link
     * OrderHandoverPreviousAttributes}. previous_attributes.handover.anyOf[1].anyOf[2] (Value):
     * object. previous_attributes.handover.anyOf[1].anyOf[2].location_id (Optional): string or
     * null. Active location with a complete address where the buyer receives the goods. Inventory
     * and automatic tax use this location.
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
     * location with a complete address where the buyer receives the goods. Inventory and automatic
     * tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null.
     * previous_attributes.handover.anyOf[2] (Value): null.
     * previous_attributes.has_unshipped_quantity (Optional): boolean or null. Whether any quantity
     * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
     * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local
     * delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or
     * on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
     * fulfillments, and completed fulfillments count as handed over. Failed and no-show
     * fulfillments count only through quantity they release. This field is computed at read time
     * and is independent of payment status. previous_attributes.has_unshipped_quantity.anyOf[1]
     * (Value): boolean. Whether any quantity is still waiting for handoff. True when
     * fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned
     * quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled,
     * in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries
     * still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
     * handed over. Failed and no-show fulfillments count only through quantity they release. This
     * field is computed at read time and is independent of payment status.
     * previous_attributes.has_unshipped_quantity.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. A note for your team. Buyer
     * reads leave it out. previous_attributes.internal_note.anyOf[1] (Value): string. A note for
     * your team. Buyer reads leave it out. previous_attributes.internal_note.anyOf[2] (Value):
     * null. previous_attributes.inventory_exception_reason (Optional): string or null. Why
     * inventory could not be committed after payment. The cause remains after resolution. Omitted
     * when no reason was recorded. Unrecognized reasons are returned as other; new values may be
     * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
     * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[1] (Value): string. Why inventory could
     * not be committed after payment. The cause remains after resolution. Omitted when no reason
     * was recorded. Unrecognized reasons are returned as other; new values may be added. Value
     * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
     * "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_resolution_message (Optional): string or null. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[1] (Value): string. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_status (Optional): string or null. Whether an
     * inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[1] (Value): string. Whether
     * an inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. The reservation
     * holding stock for this order, when one exists.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. The reservation
     * holding stock for this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked demand is
     * routed. Required before an order containing tracked variants can hold stock.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.invoice_id (Optional): string or null. The invoice associated with this
     * order. Null when the order has no linked invoice. A replacement invoice updates this ID.
     * Voiding an invoice preserves the link except when a subscription renewal resumes payment on
     * its order after stock becomes available. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. The invoice associated with this order. Null when the order has no linked invoice. A
     * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
     * subscription renewal resumes payment on its order after stock becomes available. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_on_payment_terms (Optional): boolean or null. Whether the order is on
     * payment terms: its invoice is issued, has a balance, and was due after the day it was
     * issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so
     * it changes without advancing the order's `version`. `false` for an order with no invoice, a
     * draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or
     * written off. previous_attributes.is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
     * order is on payment terms: its invoice is issued, has a balance, and was due after the day
     * it was issued. Fulfillment does not wait for payment while this is true. It follows the
     * invoice, so it changes without advancing the order's `version`. `false` for an order with no
     * invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
     * credited or written off. previous_attributes.is_on_payment_terms.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes} or null. Items the order sells, each with
     * its pricing, tax, and fulfillment quantities. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order
     * sells, each with its pricing, tax, and fulfillment quantities.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. Unique identifier for this order,
     * prefixed `ord_`. previous_attributes.order_id.anyOf[1] (Value): string. Unique identifier
     * for this order, prefixed `ord_`. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_number
     * (Optional): string or null. Human-readable order number for receipts and merchant reference.
     * previous_attributes.order_number.anyOf[1] (Value): string. Human-readable order number for
     * receipts and merchant reference. previous_attributes.order_number.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. How the order was created. invoice
     * means a Quick Pay invoice created the order; attaching an invoice to an existing order
     * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout",
     * "api", "subscription", "invoice". previous_attributes.origin.anyOf[1] (Value): string. How
     * the order was created. invoice means a Quick Pay invoice created the order; attaching an
     * invoice to an existing order preserves its origin. Value enum: "virtual_terminal",
     * "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.paid_at (Optional):
     * string or null. When the current paid state began, including a final capture that releases
     * the remaining balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. previous_attributes.paid_at.anyOf[1] (Value): string. When the current paid
     * state began, including a final capture that releases the remaining balance. A reversal that
     * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
     * including an order whose balance was written off without being paid. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value): null.
     * previous_attributes.payment_intent_ids (Optional): Array of string or null. IDs of the
     * payment intents created to collect this order.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents created to collect this order. previous_attributes.payment_intent_ids.anyOf[1][]
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_ids.anyOf[2] (Value): null.
     * previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
     * `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1] (Value):
     * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included
     * when `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1][]
     * (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. Payment link that created
     * this order or started the subscription it renews. Absent for other orders. Filter GET
     * /v1/orders by payment_link_id to list a link's orders.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Payment link that created this
     * order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders
     * by payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_status (Optional): string or null. Collection progress.
     * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
     * invoice write-off also completes collection without receiving the written-off amount. Value
     * enum: "unpaid", "partially_paid", "paid". previous_attributes.payment_status.anyOf[1]
     * (Value): string. Collection progress. Reversing a recorded invoice payment can move this
     * back to unpaid or partially_paid. An invoice write-off also completes collection without
     * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     * previous_attributes.payment_status.anyOf[2] (Value): null.
     * previous_attributes.pending_order_edit_id (Optional): string or null. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.pending_order_edit_id.anyOf[1] (Value): string. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials. Example:
     * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". previous_attributes.pending_order_edit_id.anyOf[2]
     * (Value): null. previous_attributes.placed_on_account_at (Optional): string or null. When the
     * buyer placed this order on account at checkout. Null when it was not placed on account.
     * previous_attributes.placed_on_account_at.anyOf[1] (Value): string. When the buyer placed
     * this order on account at checkout. Null when it was not placed on account. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.placed_on_account_at.anyOf[2] (Value): null.
     * previous_attributes.prepayment_order_id (Optional): string or null. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order.
     * previous_attributes.prepayment_order_id.anyOf[1] (Value): string. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.prepayment_order_id.anyOf[2] (Value):
     * null. previous_attributes.pricing_amounts (Optional): {@link
     * PricingAmountsPreviousAttributes} or null. The order's money totals: subtotal, discounts,
     * charges, tax, requested tip, and total. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null. previous_attributes.refund_ids
     * (Optional): Array of string or null. IDs of the refunds that name this order. This includes
     * refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`),
     * which never count toward `refund_status` or the order's refunded amounts.
     * previous_attributes.refund_ids.anyOf[1] (Value): Array of string. IDs of the refunds that
     * name this order. This includes refunds Flint makes to return a payment it couldn't accept
     * (`reason` `payment_returned`), which never count toward `refund_status` or the order's
     * refunded amounts. previous_attributes.refund_ids.anyOf[1][] (Value): string. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_ids.anyOf[2] (Value): null.
     * previous_attributes.refund_status (Optional): string or null. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.return_credit_settlements (Optional): Array of {@link
     * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
     * items the buyer returned, such as an exchange's replacement order. Included in
     * settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1]
     * (Value): Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
     * this order from items the buyer returned, such as an exchange's replacement order. Included
     * in settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1][]
     * (Value): {@link OrderReturnCreditSettlementPreviousAttributes}.
     * previous_attributes.return_credit_settlements.anyOf[2] (Value): null.
     * previous_attributes.return_resolution_id (Optional): string or null. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. previous_attributes.return_resolution_id.anyOf[1] (Value): string. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * previous_attributes.return_resolution_id.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * OrderSettlementAmountsPreviousAttributes} or null. How much of the order has been paid,
     * refunded, credited, written off, and settled as tips, and what is still outstanding.
     * previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * OrderSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.shop_id (Optional): string or null. ID of the shop that
     * started checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that
     * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * previous_attributes.shop_id.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Whether the order still accepts changes and new payments. An order closed as
     * paid reopens if reversing a recorded invoice payment leaves an outstanding order balance.
     * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed
     * order. Value enum: "open", "closed". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.subscription (Optional): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes} or null. Subscription summary included when
     * `expand` names `subscription`; `null` when expanded and this order does not bill a
     * subscription. Present only when `expand` includes `subscription`; `null` when expanded and
     * there is no related subscription. previous_attributes.subscription.anyOf[1] (Value): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes}. previous_attributes.subscription.anyOf[2]
     * (Value): null. previous_attributes.subscription_cycle (Optional): integer or null. Charged
     * subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped
     * renewals do not advance the cycle. previous_attributes.subscription_cycle.anyOf[1] (Value):
     * integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
     * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     * previous_attributes.subscription_cycle.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_changed_at (Optional): string or null. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it.
     * previous_attributes.subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     * previous_attributes.subscription_delivery_changed_at.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_number (Optional): integer or null. Position of
     * this delivery among the deliveries one charge paid for, starting at 2. Null when this is not
     * a prepaid delivery order. previous_attributes.subscription_delivery_number.anyOf[1] (Value):
     * integer. Position of this delivery among the deliveries one charge paid for, starting at 2.
     * Null when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     * previous_attributes.subscription_delivery_number.anyOf[2] (Value): null.
     * previous_attributes.subscription_id (Optional): string or null. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_id.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Plan summary included when
     * `expand` names `subscription_plan`; `null` when expanded and this order does not bill a
     * subscription plan. Present only when `expand` includes `subscription_plan`; `null` when
     * expanded and there is no related subscription plan.
     * previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure
     * is allowed, and pay while open without an active attempt and with an outstanding balance or
     * payment-method setup available. Always present with merchant credentials. [] enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now, independent of permissions.
     * Includes close when closure is allowed, and pay while open without an active attempt and
     * with an outstanding balance or payment-method setup available. Always present with merchant
     * credentials. [] enum: "close", "pay", "resolve_inventory_exception".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link OrderTaxPreviousAttributes} or
     * null. The order's tax state: whether tax is enabled, its status, location, exemption, and
     * per-jurisdiction rows. previous_attributes.tax.anyOf[1] (Value): {@link
     * OrderTaxPreviousAttributes}. previous_attributes.tax.anyOf[2] (Value): null.
     * previous_attributes.ticketed_event (Optional): {@link TicketedEventPreviousAttributes} or
     * null. Event and tickets this order sold through an event payment link. Absent on other
     * orders. previous_attributes.ticketed_event.anyOf[1] (Value): {@link
     * TicketedEventPreviousAttributes}. previous_attributes.ticketed_event.anyOf[2] (Value): null.
     * previous_attributes.tips (Optional): Array of {@link TipPreviousAttributes} or null. Tips on
     * the order, each with its requested, settled, and refunded amounts. A tip cleared before
     * payment stays listed as canceled. previous_attributes.tips.anyOf[1] (Value): Array of {@link
     * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and refunded
     * amounts. A tip cleared before payment stays listed as canceled.
     * previous_attributes.tips.anyOf[1][] (Value): {@link TipPreviousAttributes}.
     * previous_attributes.tips.anyOf[2] (Value): null. previous_attributes.updated_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Order version for optimistic concurrency. Send this value as
     * the expected version when changing the order. Increases with every change to the order.
     * Ignore an order webhook snapshot whose version is lower than one you have already applied.
     * previous_attributes.version.anyOf[1] (Value): integer. Order version for optimistic
     * concurrency. Send this value as the expected version when changing the order. Increases with
     * every change to the order. Ignore an order webhook snapshot whose version is lower than one
     * you have already applied. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`,
         * `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`,
         * `loyalty`.
         */
        "object": WebhookOrder;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_review_id (Optional): string or
         * null. The earliest open or resolving payment review on this order's counted payments.
         * `null` when no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. active_payment_review_id.anyOf[1] (Value): string. The
         * earliest open or resolving payment review on this order's counted payments. `null` when
         * no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
         * active_payment_review_id.anyOf[2] (Value): null. authorization_amounts (Optional):
         * {@link OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and
         * still capturable on the order's payments. authorization_amounts.anyOf[1] (Value): {@link
         * OrderAuthorizationAmountsPreviousAttributes}. authorization_amounts.anyOf[2] (Value):
         * null. available_store_credit (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the
         * customer authorized to use store credit in this checkout. Available with the headless
         * checkout token for a merchant-named customer or a credential issued by checkout email
         * confirmation. Omitted when no credit is available. available_store_credit.anyOf[1]
         * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards
         * linked to the customer authorized to use store credit in this checkout. Available with
         * the headless checkout token for a merchant-named customer or a credential issued by
         * checkout email confirmation. Omitted when no credit is available.
         * available_store_credit.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. available_store_credit.anyOf[2] (Value):
         * null. buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes} or null.
         * Email and phone saved when payment started, from the pay request or checkout session.
         * After payment, Flint can fill an empty phone field on the linked customer and can also
         * fill an empty email field for checkout sessions. buyer_contact.anyOf[1] (Value): {@link
         * CheckoutBuyerContactPreviousAttributes}. buyer_contact.anyOf[2] (Value): null.
         * buyer_note (Optional): string or null. A note to the buyer. buyer_note.anyOf[1] (Value):
         * string. A note to the buyer. buyer_note.anyOf[2] (Value): null. charges (Optional):
         * Array of {@link OrderChargePreviousAttributes} or null. Charges added to the order, such
         * as delivery or service fees, each with its applied amount, tax, and refunded amount.
         * charges.anyOf[1] (Value): Array of {@link OrderChargePreviousAttributes}. Charges added
         * to the order, such as delivery or service fees, each with its applied amount, tax, and
         * refunded amount. charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
         * charges.anyOf[2] (Value): null. checkout_billing_contact (Optional): {@link
         * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles
         * for billing details supplied by its Checkout or embedded payment credential. Omitted for
         * buyer credentials and when no billing details were recorded.
         * checkout_billing_contact.anyOf[1] (Value): {@link
         * CheckoutBillingContactPreviousAttributes}. checkout_billing_contact.anyOf[2] (Value):
         * null. checkout_session_ids (Optional): Array of string or null. IDs of the checkout
         * sessions opened for this order. checkout_session_ids.anyOf[1] (Value): Array of string.
         * IDs of the checkout sessions opened for this order. checkout_session_ids.anyOf[1][]
         * (Value): string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". checkout_session_ids.anyOf[2]
         * (Value): null. client_reference (Optional): string or null. The reference the payment
         * link URL or resolve request carried, such as your user ID. `null` when none was sent or
         * checkout did not start from a payment link. Returned only to merchant credentials;
         * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not
         * proof of identity. Always present with merchant credentials. client_reference.anyOf[1]
         * (Value): string. The reference the payment link URL or resolve request carried, such as
         * your user ID. `null` when none was sent or checkout did not start from a payment link.
         * Returned only to merchant credentials; omitted for buyer credentials. Set by the buyer's
         * browser, so treat it as a claim, not proof of identity. Always present with merchant
         * credentials. minLength: 1. maxLength: 255. client_reference.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the order last closed. Present exactly when
         * status is closed. closed_at.anyOf[1] (Value): string. When the order last closed.
         * Present exactly when status is closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_reason (Optional):
         * string or null. Why the order closed. Present exactly when status is closed. Flint
         * returns other for an unrecognized reason and may add new values. Value enum:
         * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
         * "superseded", "return_resolution_canceled", "other". closed_reason.anyOf[1] (Value):
         * string. Why the order closed. Present exactly when status is closed. Flint returns other
         * for an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
         * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
         * "return_resolution_canceled", "other". closed_reason.anyOf[2] (Value): null.
         * closed_reason_message (Optional): string or null. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[1] (Value): string. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[2] (Value): null. created_at (Optional): string or null.
         * RFC3339 timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * custom_field_answers (Optional): Array of {@link CustomFieldAnswerPreviousAttributes} or
         * null. The buyer’s answers in question order. Flint records payment link answers when the
         * link is resolved and session-defined answers when payment starts. Each answer keeps the
         * field’s key, label, and type from that moment. Session-defined checkboxes appear even
         * when unchecked. Older payment link orders can instead have answers in metadata as
         * custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
         * records payment link answers when the link is resolved and session-defined answers when
         * payment starts. Each answer keeps the field’s key, label, and type from that moment.
         * Session-defined checkboxes appear even when unchecked. Older payment link orders can
         * instead have answers in metadata as custom_field_<key>. Deleting the customer removes
         * the answers. Returned only to merchant credentials; omitted for buyer credentials.
         * Always present with merchant credentials. maxItems: 20. custom_field_answers.anyOf[1][]
         * (Value): {@link CustomFieldAnswerPreviousAttributes}. custom_field_answers.anyOf[2]
         * (Value): null. customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or
         * null. Customer summary included when `expand` names `customer`; `null` when expanded and
         * no customer is linked. Present only when `expand` includes `customer`; `null` when
         * expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer this order belongs to.
         * customer_id.anyOf[1] (Value): string. ID of the customer this order belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * deferred_promotions (Optional): Array of {@link DeferredPromotionPreviousAttributes} or
         * null. Promotions accepted at subscription signup. They attach when the subscription is
         * provisioned and first discount its first charged cycle. They do not discount this order
         * and are separate from discounts and order totals. Always present; empty when no
         * promotions are deferred. deferred_promotions.anyOf[1] (Value): Array of {@link
         * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
         * attach when the subscription is provisioned and first discount its first charged cycle.
         * They do not discount this order and are separate from discounts and order totals. Always
         * present; empty when no promotions are deferred. deferred_promotions.anyOf[1][] (Value):
         * {@link DeferredPromotionPreviousAttributes}. deferred_promotions.anyOf[2] (Value): null.
         * delivery (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method,
         * type and recipient of governing_delivery_selection_id. The address remains in
         * delivery_destination. Omitted when no shipment or local-delivery selection governs the
         * order. delivery.anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_destination (Optional): {@link
         * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
         * destination committed for this order. Payment freezes this value; fulfillment recipient
         * changes do not replace it. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. delivery_destination.anyOf[1] (Value): {@link
         * OrderDeliveryDestinationPreviousAttributes}. delivery_destination.anyOf[2] (Value):
         * null. discounts (Optional): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
         * each with its amount, status, and the line items and charges it covers.
         * discounts.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each
         * with its amount, status, and the line items and charges it covers. discounts.anyOf[1][]
         * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. discounts.anyOf[2]
         * (Value): null. dispute_status (Optional): string or null. Aggregate dispute state across
         * the order's counted payment intents, excluding payment_returned. Always returned to
         * merchant credentials and omitted from buyer reads. Open states take precedence in this
         * order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
         * other. Otherwise the most severe closed state wins: lost, won, prevented,
         * inquiry_closed; none when no disputes count. List individual cases with GET
         * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
         * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
         * "needs_response", "under_review", "won", "lost", "prevented", "other".
         * dispute_status.anyOf[1] (Value): string. Aggregate dispute state across the order's
         * counted payment intents, excluding payment_returned. Always returned to merchant
         * credentials and omitted from buyer reads. Open states take precedence in this order:
         * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other.
         * Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none
         * when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}.
         * Always present with merchant credentials. Value enum: "none", "inquiry_needs_response",
         * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
         * "lost", "prevented", "other". dispute_status.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * fulfillment_status (Optional): string or null. Aggregate progress across the order's
         * fulfillment quantities. Units refunded before handoff are no longer required. Value
         * enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled", "not_applicable",
         * "closed". fulfillment_status.anyOf[1] (Value): string. Aggregate progress across the
         * order's fulfillment quantities. Units refunded before handoff are no longer required.
         * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
         * "not_applicable", "closed". fulfillment_status.anyOf[2] (Value): null. fulfillments
         * (Optional): Array of {@link FulfillmentPreviousAttributes} or null. Fulfillments created
         * for the order, each covering a set of its line items. fulfillments.anyOf[1] (Value):
         * Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for the order, each
         * covering a set of its line items. fulfillments.anyOf[1][] (Value): {@link
         * FulfillmentPreviousAttributes}. fulfillments.anyOf[2] (Value): null. gift_card_estimate
         * (Optional): {@link OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how
         * the order balance splits between gift cards and the payment processor.
         * gift_card_estimate.anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
         * gift_card_estimate.anyOf[2] (Value): null. gift_card_settlements (Optional): Array of
         * {@link OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions
         * applied to the order's payments. gift_card_settlements.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
         * order's payments. gift_card_settlements.anyOf[1][] (Value): {@link
         * OrderGiftCardSettlementPreviousAttributes}. gift_card_settlements.anyOf[2] (Value):
         * null. gift_card_tender_enabled (Optional): boolean or null. Whether gift cards can pay
         * for this order now. Gift cards pay only USD orders that still accept changes, are not
         * subscription purchases, and whose merchant has at least one gift card that is not closed
         * in this environment. Gift cards cannot fund gift card purchases; this is false when
         * those purchases leave no amount eligible for gift card tender. Recomputed on each read;
         * a spent but open card still counts. gift_card_tender_enabled.anyOf[1] (Value): boolean.
         * Whether gift cards can pay for this order now. Gift cards pay only USD orders that still
         * accept changes, are not subscription purchases, and whose merchant has at least one gift
         * card that is not closed in this environment. Gift cards cannot fund gift card purchases;
         * this is false when those purchases leave no amount eligible for gift card tender.
         * Recomputed on each read; a spent but open card still counts.
         * gift_card_tender_enabled.anyOf[2] (Value): null. gift_cards (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the
         * order, with each card's available balance. gift_cards.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order, with
         * each card's available balance. gift_cards.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. gift_cards.anyOf[2] (Value): null.
         * governing_delivery_selection_id (Optional): string or null. ID of the delivery selection
         * that governs this order, including pickup choices without a delivery destination: the
         * checkout's provisional selection before payment, and the selection a payment committed
         * after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no
         * selection governs the order. While set, change the destination through the delivery
         * selection. governing_delivery_selection_id.anyOf[1] (Value): string. ID of the delivery
         * selection that governs this order, including pickup choices without a delivery
         * destination: the checkout's provisional selection before payment, and the selection a
         * payment committed after. Read it with GET
         * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
         * order. While set, change the destination through the delivery selection. Example:
         * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". governing_delivery_selection_id.anyOf[2] (Value):
         * null. handover (Optional): Alternative shapes (see declared variants) or null. How the
         * buyer receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer
         * receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1].anyOf[1] (Value): {@link OrderHandoverPreviousAttributes}.
         * handover.anyOf[1].anyOf[2] (Value): object. handover.anyOf[1].anyOf[2].location_id
         * (Optional): string or null. Active location with a complete address where the buyer
         * receives the goods. Inventory and automatic tax use this location.
         * handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active location with a
         * complete address where the buyer receives the goods. Inventory and automatic tax use
         * this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. handover.anyOf[2]
         * (Value): null. has_unshipped_quantity (Optional): boolean or null. Whether any quantity
         * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
         * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or
         * local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed,
         * or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
         * fulfillments, and completed fulfillments count as handed over. Failed and no-show
         * fulfillments count only through quantity they release. This field is computed at read
         * time and is independent of payment status. has_unshipped_quantity.anyOf[1] (Value):
         * boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status
         * is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
         * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
         * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count.
         * Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over.
         * Failed and no-show fulfillments count only through quantity they release. This field is
         * computed at read time and is independent of payment status.
         * has_unshipped_quantity.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[1] (Value): string.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[2] (Value): null.
         * inventory_exception_reason (Optional): string or null. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[1] (Value): string. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[2] (Value): null.
         * inventory_exception_resolution_message (Optional): string or null. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[1] (Value): string. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[2] (Value): null.
         * inventory_exception_status (Optional): string or null. Whether an inventory problem
         * after payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[1] (Value): string. Whether an inventory problem after
         * payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[2] (Value): null. inventory_reservation_id (Optional):
         * string or null. The reservation holding stock for this order, when one exists.
         * inventory_reservation_id.anyOf[1] (Value): string. The reservation holding stock for
         * this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * inventory_reservation_id.anyOf[2] (Value): null. inventory_routing_source (Optional):
         * {@link InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked
         * demand is routed. Required before an order containing tracked variants can hold stock.
         * inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. invoice_id (Optional): string or null. The invoice associated with this order.
         * Null when the order has no linked invoice. A replacement invoice updates this ID.
         * Voiding an invoice preserves the link except when a subscription renewal resumes payment
         * on its order after stock becomes available. invoice_id.anyOf[1] (Value): string. The
         * invoice associated with this order. Null when the order has no linked invoice. A
         * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
         * subscription renewal resumes payment on its order after stock becomes available.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * is_on_payment_terms (Optional): boolean or null. Whether the order is on payment terms:
         * its invoice is issued, has a balance, and was due after the day it was issued.
         * Fulfillment does not wait for payment while this is true. It follows the invoice, so it
         * changes without advancing the order's `version`. `false` for an order with no invoice, a
         * draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
         * credited or written off. is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
         * order is on payment terms: its invoice is issued, has a balance, and was due after the
         * day it was issued. Fulfillment does not wait for payment while this is true. It follows
         * the invoice, so it changes without advancing the order's `version`. `false` for an order
         * with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice
         * that is paid, credited or written off. is_on_payment_terms.anyOf[2] (Value): null.
         * line_items (Optional): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}
         * or null. Items the order sells, each with its pricing, tax, and fulfillment quantities.
         * line_items.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order sells, each with its
         * pricing, tax, and fulfillment quantities. line_items.anyOf[1][] (Value): {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. line_items.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. order_id (Optional): string or null.
         * Unique identifier for this order, prefixed `ord_`. order_id.anyOf[1] (Value): string.
         * Unique identifier for this order, prefixed `ord_`. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_number
         * (Optional): string or null. Human-readable order number for receipts and merchant
         * reference. order_number.anyOf[1] (Value): string. Human-readable order number for
         * receipts and merchant reference. order_number.anyOf[2] (Value): null. origin (Optional):
         * string or null. How the order was created. invoice means a Quick Pay invoice created the
         * order; attaching an invoice to an existing order preserves its origin. Value enum:
         * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
         * "invoice". origin.anyOf[1] (Value): string. How the order was created. invoice means a
         * Quick Pay invoice created the order; attaching an invoice to an existing order preserves
         * its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout", "api",
         * "subscription", "invoice". origin.anyOf[2] (Value): null. paid_at (Optional): string or
         * null. When the current paid state began, including a final capture that releases the
         * remaining balance. A reversal that reopens the order clears this timestamp. `null` when
         * `payment_status` isn't `paid`, including an order whose balance was written off without
         * being paid. paid_at.anyOf[1] (Value): string. When the current paid state began,
         * including a final capture that releases the remaining balance. A reversal that reopens
         * the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an
         * order whose balance was written off without being paid. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_intent_ids (Optional):
         * Array of string or null. IDs of the payment intents created to collect this order.
         * payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment intents created
         * to collect this order. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
         * `expand` names `payment_intents`. payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included when `expand`
         * names `payment_intents`. payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. Payment link that created this order or
         * started the subscription it renews. Absent for other orders. Filter GET /v1/orders by
         * payment_link_id to list a link's orders. payment_link_id.anyOf[1] (Value): string.
         * Payment link that created this order or started the subscription it renews. Absent for
         * other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_status
         * (Optional): string or null. Collection progress. Reversing a recorded invoice payment
         * can move this back to unpaid or partially_paid. An invoice write-off also completes
         * collection without receiving the written-off amount. Value enum: "unpaid",
         * "partially_paid", "paid". payment_status.anyOf[1] (Value): string. Collection progress.
         * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
         * invoice write-off also completes collection without receiving the written-off amount.
         * Value enum: "unpaid", "partially_paid", "paid". payment_status.anyOf[2] (Value): null.
         * pending_order_edit_id (Optional): string or null. The order edit waiting for its balance
         * payment. While it is set, the units that edit removes can't join a fulfillment and the
         * order refuses another edit. `null` when there is none. Omitted for buyer credentials.
         * Always present with merchant credentials. pending_order_edit_id.anyOf[1] (Value):
         * string. The order edit waiting for its balance payment. While it is set, the units that
         * edit removes can't join a fulfillment and the order refuses another edit. `null` when
         * there is none. Omitted for buyer credentials. Always present with merchant credentials.
         * Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A". pending_order_edit_id.anyOf[2] (Value): null.
         * placed_on_account_at (Optional): string or null. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account.
         * placed_on_account_at.anyOf[1] (Value): string. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". placed_on_account_at.anyOf[2] (Value): null. prepayment_order_id
         * (Optional): string or null. Order that paid for this prepaid delivery. Null when this is
         * not a prepaid delivery order. prepayment_order_id.anyOf[1] (Value): string. Order that
         * paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". prepayment_order_id.anyOf[2] (Value): null.
         * pricing_amounts (Optional): {@link PricingAmountsPreviousAttributes} or null. The
         * order's money totals: subtotal, discounts, charges, tax, requested tip, and total.
         * pricing_amounts.anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}.
         * pricing_amounts.anyOf[2] (Value): null. refund_ids (Optional): Array of string or null.
         * IDs of the refunds that name this order. This includes refunds Flint makes to return a
         * payment it couldn't accept (`reason` `payment_returned`), which never count toward
         * `refund_status` or the order's refunded amounts. refund_ids.anyOf[1] (Value): Array of
         * string. IDs of the refunds that name this order. This includes refunds Flint makes to
         * return a payment it couldn't accept (`reason` `payment_returned`), which never count
         * toward `refund_status` or the order's refunded amounts. refund_ids.anyOf[1][] (Value):
         * string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refund_ids.anyOf[2] (Value): null.
         * refund_status (Optional): string or null. Refund progress for collected money. Refunds
         * with `reason` `payment_returned` return money the order never received and don't count.
         * Value enum: "none", "partially_refunded", "refunded". refund_status.anyOf[1] (Value):
         * string. Refund progress for collected money. Refunds with `reason` `payment_returned`
         * return money the order never received and don't count. Value enum: "none",
         * "partially_refunded", "refunded". refund_status.anyOf[2] (Value): null.
         * return_credit_settlements (Optional): Array of {@link
         * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1] (Value): Array of
         * {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1][] (Value): {@link
         * OrderReturnCreditSettlementPreviousAttributes}. return_credit_settlements.anyOf[2]
         * (Value): null. return_resolution_id (Optional): string or null. ID of the return
         * resolution that created this order as a replacement. Omitted for orders a return did not
         * create. return_resolution_id.anyOf[1] (Value): string. ID of the return resolution that
         * created this order as a replacement. Omitted for orders a return did not create.
         * Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". return_resolution_id.anyOf[2] (Value):
         * null. settlement_amounts (Optional): {@link OrderSettlementAmountsPreviousAttributes} or
         * null. How much of the order has been paid, refunded, credited, written off, and settled
         * as tips, and what is still outstanding. settlement_amounts.anyOf[1] (Value): {@link
         * OrderSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value): null.
         * shop_id (Optional): string or null. ID of the shop that started checkout.
         * shop_id.anyOf[1] (Value): string. ID of the shop that started checkout. Example:
         * "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value): null. status (Optional):
         * string or null. Whether the order still accepts changes and new payments. An order
         * closed as paid reopens if reversing a recorded invoice payment leaves an outstanding
         * order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits
         * continue on a closed order. Value enum: "open", "closed". status.anyOf[1] (Value):
         * string. Whether the order still accepts changes and new payments. An order closed as
         * paid reopens if reversing a recorded invoice payment leaves an outstanding order
         * balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on
         * a closed order. Value enum: "open", "closed". status.anyOf[2] (Value): null.
         * subscription (Optional): {@link ExpandedSubscriptionSummaryPreviousAttributes} or null.
         * Subscription summary included when `expand` names `subscription`; `null` when expanded
         * and this order does not bill a subscription. Present only when `expand` includes
         * `subscription`; `null` when expanded and there is no related subscription.
         * subscription.anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}.
         * subscription.anyOf[2] (Value): null. subscription_cycle (Optional): integer or null.
         * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries
         * and skipped renewals do not advance the cycle. subscription_cycle.anyOf[1] (Value):
         * integer. Charged subscription cycle associated with this order. Signup is cycle 1;
         * unpaid retries and skipped renewals do not advance the cycle. Format: uint64. minimum:
         * 0. subscription_cycle.anyOf[2] (Value): null. subscription_delivery_changed_at
         * (Optional): string or null. Time the subscriber changed delivery after this paid renewal
         * was prepared. The order keeps its committed destination until you correct it or refund
         * and replace it. subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
         * subscriber changed delivery after this paid renewal was prepared. The order keeps its
         * committed destination until you correct it or refund and replace it. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". subscription_delivery_changed_at.anyOf[2] (Value):
         * null. subscription_delivery_number (Optional): integer or null. Position of this
         * delivery among the deliveries one charge paid for, starting at 2. Null when this is not
         * a prepaid delivery order. subscription_delivery_number.anyOf[1] (Value): integer.
         * Position of this delivery among the deliveries one charge paid for, starting at 2. Null
         * when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
         * subscription_delivery_number.anyOf[2] (Value): null. subscription_id (Optional): string
         * or null. ID of the subscription this order bills. Absent on an order that isn't from a
         * subscription. subscription_id.anyOf[1] (Value): string. ID of the subscription this
         * order bills. Absent on an order that isn't from a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Plan summary included when `expand` names `subscription_plan`; `null` when
         * expanded and this order does not bill a subscription plan. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan this
         * order bills. Absent on an order that isn't from a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan this order
         * bills. Absent on an order that isn't from a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, independent of permissions. Includes close when closure is allowed, and pay while
         * open without an active attempt and with an outstanding balance or payment-method setup
         * available. Always present with merchant credentials. [] enum: "close", "pay",
         * "resolve_inventory_exception". supported_actions.anyOf[1] (Value): Array of string.
         * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
         * closure is allowed, and pay while open without an active attempt and with an outstanding
         * balance or payment-method setup available. Always present with merchant credentials. []
         * enum: "close", "pay", "resolve_inventory_exception". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "close", "pay", "resolve_inventory_exception".
         * supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * OrderTaxPreviousAttributes} or null. The order's tax state: whether tax is enabled, its
         * status, location, exemption, and per-jurisdiction rows. tax.anyOf[1] (Value): {@link
         * OrderTaxPreviousAttributes}. tax.anyOf[2] (Value): null. ticketed_event (Optional):
         * {@link TicketedEventPreviousAttributes} or null. Event and tickets this order sold
         * through an event payment link. Absent on other orders. ticketed_event.anyOf[1] (Value):
         * {@link TicketedEventPreviousAttributes}. ticketed_event.anyOf[2] (Value): null. tips
         * (Optional): Array of {@link TipPreviousAttributes} or null. Tips on the order, each with
         * its requested, settled, and refunded amounts. A tip cleared before payment stays listed
         * as canceled. tips.anyOf[1] (Value): Array of {@link TipPreviousAttributes}. Tips on the
         * order, each with its requested, settled, and refunded amounts. A tip cleared before
         * payment stays listed as canceled. tips.anyOf[1][] (Value): {@link
         * TipPreviousAttributes}. tips.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Order version for optimistic concurrency. Send this value
         * as the expected version when changing the order. Increases with every change to the
         * order. Ignore an order webhook snapshot whose version is lower than one you have already
         * applied. version.anyOf[1] (Value): integer. Order version for optimistic concurrency.
         * Send this value as the expected version when changing the order. Increases with every
         * change to the order. Ignore an order webhook snapshot whose version is lower than one
         * you have already applied. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The earliest open or resolving payment review on this order's counted payments.
             * `null` when no review is open or resolving. List reviews with GET
             * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always
             * present with merchant credentials. anyOf[1] (Value): string. The earliest open or
             * resolving payment review on this order's counted payments. `null` when no review is
             * open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open.
             * Omitted for buyer credentials. Always present with merchant credentials. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "active_payment_review_id"?: ((string) | (null));
            /**
             * The amounts authorized and still capturable on the order's payments. anyOf[1]
             * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            /**
             * Spendable cards linked to the customer authorized to use store credit in this
             * checkout. Available with the headless checkout token for a merchant-named customer
             * or a credential issued by checkout email confirmation. Omitted when no credit is
             * available. anyOf[1] (Value): Array of {@link
             * OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the customer
             * authorized to use store credit in this checkout. Available with the headless
             * checkout token for a merchant-named customer or a credential issued by checkout
             * email confirmation. Omitted when no credit is available. anyOf[1][] (Value): {@link
             * OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * Email and phone saved when payment started, from the pay request or checkout
             * session. After payment, Flint can fill an empty phone field on the linked customer
             * and can also fill an empty email field for checkout sessions. anyOf[1] (Value):
             * {@link CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * A note to the buyer. anyOf[1] (Value): string. A note to the buyer. anyOf[2]
             * (Value): null.
             */
            "buyer_note"?: ((string) | (null));
            /**
             * Charges added to the order, such as delivery or service fees, each with its applied
             * amount, tax, and refunded amount. anyOf[1] (Value): Array of {@link
             * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or
             * service fees, each with its applied amount, tax, and refunded amount. anyOf[1][]
             * (Value): {@link OrderChargePreviousAttributes}. anyOf[2] (Value): null.
             */
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            /**
             * Read the order after payment settles for billing details supplied by its Checkout or
             * embedded payment credential. Omitted for buyer credentials and when no billing
             * details were recorded. anyOf[1] (Value): {@link
             * CheckoutBillingContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            /**
             * IDs of the checkout sessions opened for this order. anyOf[1] (Value): Array of
             * string. IDs of the checkout sessions opened for this order. anyOf[1][] (Value):
             * string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_ids"?: ((Array<string>) | (null));
            /**
             * The reference the payment link URL or resolve request carried, such as your user ID.
             * `null` when none was sent or checkout did not start from a payment link. Returned
             * only to merchant credentials; omitted for buyer credentials. Set by the buyer's
             * browser, so treat it as a claim, not proof of identity. Always present with merchant
             * credentials. anyOf[1] (Value): string. The reference the payment link URL or resolve
             * request carried, such as your user ID. `null` when none was sent or checkout did not
             * start from a payment link. Returned only to merchant credentials; omitted for buyer
             * credentials. Set by the buyer's browser, so treat it as a claim, not proof of
             * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * When the order last closed. Present exactly when status is closed. anyOf[1] (Value):
             * string. When the order last closed. Present exactly when status is closed. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * Why the order closed. Present exactly when status is closed. Flint returns other for
             * an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[1] (Value): string. Why the order
             * closed. Present exactly when status is closed. Flint returns other for an
             * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[2] (Value): null.
             */
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The caller note supplied when closing the order. System closures leave it absent. It
             * is not shown to the buyer. anyOf[1] (Value): string. The caller note supplied when
             * closing the order. System closures leave it absent. It is not shown to the buyer.
             * anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): Array of {@link CustomFieldAnswerPreviousAttributes}.
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Customer summary included when `expand` names `customer`; `null` when expanded and
             * no customer is linked. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer this order belongs to. anyOf[1] (Value): string. ID of the
             * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Promotions accepted at subscription signup. They attach when the subscription is
             * provisioned and first discount its first charged cycle. They do not discount this
             * order and are separate from discounts and order totals. Always present; empty when
             * no promotions are deferred. anyOf[1] (Value): Array of {@link
             * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup.
             * They attach when the subscription is provisioned and first discount its first
             * charged cycle. They do not discount this order and are separate from discounts and
             * order totals. Always present; empty when no promotions are deferred. anyOf[1][]
             * (Value): {@link DeferredPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            /**
             * Method, type and recipient of governing_delivery_selection_id. The address remains
             * in delivery_destination. Omitted when no shipment or local-delivery selection
             * governs the order. anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            /**
             * The shipment or local-delivery destination committed for this order. Payment freezes
             * this value; fulfillment recipient changes do not replace it. Omitted for a checkout
             * session credential that doesn't act for the customer the buyer verified. anyOf[1]
             * (Value): {@link OrderDeliveryDestinationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            /**
             * Discounts applied to the order, each with its amount, status, and the line items and
             * charges it covers. anyOf[1] (Value): Array of {@link
             * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order,
             * each with its amount, status, and the line items and charges it covers. anyOf[1][]
             * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            /**
             * Aggregate dispute state across the order's counted payment intents, excluding
             * payment_returned. Always returned to merchant credentials and omitted from buyer
             * reads. Open states take precedence in this order: needs_response, under_review,
             * inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe
             * closed state wins: lost, won, prevented, inquiry_closed; none when no disputes
             * count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
             * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
             * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
             * "lost", "prevented", "other". anyOf[1] (Value): string. Aggregate dispute state
             * across the order's counted payment intents, excluding payment_returned. Always
             * returned to merchant credentials and omitted from buyer reads. Open states take
             * precedence in this order: needs_response, under_review, inquiry_needs_response,
             * inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won,
             * prevented, inquiry_closed; none when no disputes count. List individual cases with
             * GET /v1/disputes?order_id={order_id}. Always present with merchant credentials.
             * Value enum: "none", "inquiry_needs_response", "inquiry_under_review",
             * "inquiry_closed", "needs_response", "under_review", "won", "lost", "prevented",
             * "other". anyOf[2] (Value): null.
             */
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[1] (Value): string.
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[2] (Value): null.
             */
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            /**
             * Fulfillments created for the order, each covering a set of its line items. anyOf[1]
             * (Value): Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for
             * the order, each covering a set of its line items. anyOf[1][] (Value): {@link
             * FulfillmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            /**
             * An estimate of how the order balance splits between gift cards and the payment
             * processor. anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            /**
             * The gift card redemptions applied to the order's payments. anyOf[1] (Value): Array
             * of {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions
             * applied to the order's payments. anyOf[1][] (Value): {@link
             * OrderGiftCardSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            /**
             * Whether gift cards can pay for this order now. Gift cards pay only USD orders that
             * still accept changes, are not subscription purchases, and whose merchant has at
             * least one gift card that is not closed in this environment. Gift cards cannot fund
             * gift card purchases; this is false when those purchases leave no amount eligible for
             * gift card tender. Recomputed on each read; a spent but open card still counts.
             * anyOf[1] (Value): boolean. Whether gift cards can pay for this order now. Gift cards
             * pay only USD orders that still accept changes, are not subscription purchases, and
             * whose merchant has at least one gift card that is not closed in this environment.
             * Gift cards cannot fund gift card purchases; this is false when those purchases leave
             * no amount eligible for gift card tender. Recomputed on each read; a spent but open
             * card still counts. anyOf[2] (Value): null.
             */
            "gift_card_tender_enabled"?: ((boolean) | (null));
            /**
             * Gift cards available to pay the order, with each card's available balance. anyOf[1]
             * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards
             * available to pay the order, with each card's available balance. anyOf[1][] (Value):
             * {@link OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * ID of the delivery selection that governs this order, including pickup choices
             * without a delivery destination: the checkout's provisional selection before payment,
             * and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. anyOf[1]
             * (Value): string. ID of the delivery selection that governs this order, including
             * pickup choices without a delivery destination: the checkout's provisional selection
             * before payment, and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. Example:
             * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2] (Value): null.
             */
            "governing_delivery_selection_id"?: ((string) | (null));
            /**
             * How the buyer receives goods at a location in place of a delivery selection. Payment
             * records a completed carry-out or creates an open pickup. Absent without a handover.
             * anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer receives
             * goods at a location in place of a delivery selection. Payment records a completed
             * carry-out or creates an open pickup. Absent without a handover. anyOf[1].anyOf[1]
             * (Value): {@link OrderHandoverPreviousAttributes}. anyOf[1].anyOf[2] (Value): object.
             * anyOf[1].anyOf[2].location_id (Optional): string or null. Active location with a
             * complete address where the buyer receives the goods. Inventory and automatic tax use
             * this location. anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
             * location with a complete address where the buyer receives the goods. Inventory and
             * automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             * anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                /**
                 * Active location with a complete address where the buyer receives the goods.
                 * Inventory and automatic tax use this location. anyOf[1] (Value): string. Active
                 * location with a complete address where the buyer receives the goods. Inventory
                 * and automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
                 * anyOf[2] (Value): null.
                 */
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            /**
             * Whether any quantity is still waiting for handoff. True when fulfillment_status is
             * not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
             * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
             * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still
             * count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
             * handed over. Failed and no-show fulfillments count only through quantity they
             * release. This field is computed at read time and is independent of payment status.
             * anyOf[1] (Value): boolean. Whether any quantity is still waiting for handoff. True
             * when fulfillment_status is not_fulfilled or partially_fulfilled and the order has
             * unassigned quantity or a shipment, pickup, or local delivery in pending, accepted,
             * scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and
             * local deliveries still count. Ready pickups, dispatched fulfillments, and completed
             * fulfillments count as handed over. Failed and no-show fulfillments count only
             * through quantity they release. This field is computed at read time and is
             * independent of payment status. anyOf[2] (Value): null.
             */
            "has_unshipped_quantity"?: ((boolean) | (null));
            /**
             * A note for your team. Buyer reads leave it out. anyOf[1] (Value): string. A note for
             * your team. Buyer reads leave it out. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Why inventory could not be committed after payment. The cause remains after
             * resolution. Omitted when no reason was recorded. Unrecognized reasons are returned
             * as other; new values may be added. Value enum: "inventory_deduction_failed",
             * "inventory_handoff_failed", "auto_refund_required", "auto_refund_failed",
             * "policy_resolution_failed", "other". anyOf[1] (Value): string. Why inventory could
             * not be committed after payment. The cause remains after resolution. Omitted when no
             * reason was recorded. Unrecognized reasons are returned as other; new values may be
             * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
             * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
             * anyOf[2] (Value): null.
             */
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The merchant note supplied when resolving the inventory exception. It is not shown
             * to the buyer. anyOf[1] (Value): string. The merchant note supplied when resolving
             * the inventory exception. It is not shown to the buyer. anyOf[2] (Value): null.
             */
            "inventory_exception_resolution_message"?: ((string) | (null));
            /**
             * Whether an inventory problem after payment needs attention. Value enum:
             * "paid_inventory_failed", "resolved". anyOf[1] (Value): string. Whether an inventory
             * problem after payment needs attention. Value enum: "paid_inventory_failed",
             * "resolved". anyOf[2] (Value): null.
             */
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            /**
             * The reservation holding stock for this order, when one exists. anyOf[1] (Value):
             * string. The reservation holding stock for this order, when one exists. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * Where this order's tracked demand is routed. Required before an order containing
             * tracked variants can hold stock. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * The invoice associated with this order. Null when the order has no linked invoice. A
             * replacement invoice updates this ID. Voiding an invoice preserves the link except
             * when a subscription renewal resumes payment on its order after stock becomes
             * available. anyOf[1] (Value): string. The invoice associated with this order. Null
             * when the order has no linked invoice. A replacement invoice updates this ID. Voiding
             * an invoice preserves the link except when a subscription renewal resumes payment on
             * its order after stock becomes available. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the order is on payment terms: its invoice is issued, has a balance, and was
             * due after the day it was issued. Fulfillment does not wait for payment while this is
             * true. It follows the invoice, so it changes without advancing the order's `version`.
             * `false` for an order with no invoice, a draft or voided invoice, an invoice due on
             * receipt, and an invoice that is paid, credited or written off. anyOf[1] (Value):
             * boolean. Whether the order is on payment terms: its invoice is issued, has a
             * balance, and was due after the day it was issued. Fulfillment does not wait for
             * payment while this is true. It follows the invoice, so it changes without advancing
             * the order's `version`. `false` for an order with no invoice, a draft or voided
             * invoice, an invoice due on receipt, and an invoice that is paid, credited or written
             * off. anyOf[2] (Value): null.
             */
            "is_on_payment_terms"?: ((boolean) | (null));
            /**
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}.
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1][] (Value): {@link WebhookSnapshotOrderLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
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
             * Unique identifier for this order, prefixed `ord_`. anyOf[1] (Value): string. Unique
             * identifier for this order, prefixed `ord_`. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Human-readable order number for receipts and merchant reference. anyOf[1] (Value):
             * string. Human-readable order number for receipts and merchant reference. anyOf[2]
             * (Value): null.
             */
            "order_number"?: ((string) | (null));
            /**
             * How the order was created. invoice means a Quick Pay invoice created the order;
             * attaching an invoice to an existing order preserves its origin. Value enum:
             * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
             * "invoice". anyOf[1] (Value): string. How the order was created. invoice means a
             * Quick Pay invoice created the order; attaching an invoice to an existing order
             * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop",
             * "checkout", "api", "subscription", "invoice". anyOf[2] (Value): null.
             */
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            /**
             * When the current paid state began, including a final capture that releases the
             * remaining balance. A reversal that reopens the order clears this timestamp. `null`
             * when `payment_status` isn't `paid`, including an order whose balance was written off
             * without being paid. anyOf[1] (Value): string. When the current paid state began,
             * including a final capture that releases the remaining balance. A reversal that
             * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
             * including an order whose balance was written off without being paid. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * IDs of the payment intents created to collect this order. anyOf[1] (Value): Array of
             * string. IDs of the payment intents created to collect this order. anyOf[1][]
             * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Payment intents included when `expand` names `payment_intents`. anyOf[1] (Value):
             * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents
             * included when `expand` names `payment_intents`. anyOf[1][] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Payment link that created this order or started the subscription it renews. Absent
             * for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders.
             * anyOf[1] (Value): string. Payment link that created this order or started the
             * subscription it renews. Absent for other orders. Filter GET /v1/orders by
             * payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
             * anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Collection progress. Reversing a recorded invoice payment can move this back to
             * unpaid or partially_paid. An invoice write-off also completes collection without
             * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
             * anyOf[1] (Value): string. Collection progress. Reversing a recorded invoice payment
             * can move this back to unpaid or partially_paid. An invoice write-off also completes
             * collection without receiving the written-off amount. Value enum: "unpaid",
             * "partially_paid", "paid". anyOf[2] (Value): null.
             */
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            /**
             * The order edit waiting for its balance payment. While it is set, the units that edit
             * removes can't join a fulfillment and the order refuses another edit. `null` when
             * there is none. Omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): string. The order edit waiting for its balance
             * payment. While it is set, the units that edit removes can't join a fulfillment and
             * the order refuses another edit. `null` when there is none. Omitted for buyer
             * credentials. Always present with merchant credentials. Example:
             * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". anyOf[2] (Value): null.
             */
            "pending_order_edit_id"?: ((string) | (null));
            /**
             * When the buyer placed this order on account at checkout. Null when it was not placed
             * on account. anyOf[1] (Value): string. When the buyer placed this order on account at
             * checkout. Null when it was not placed on account. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "placed_on_account_at"?: ((string) | (null));
            /**
             * Order that paid for this prepaid delivery. Null when this is not a prepaid delivery
             * order. anyOf[1] (Value): string. Order that paid for this prepaid delivery. Null
             * when this is not a prepaid delivery order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "prepayment_order_id"?: ((string) | (null));
            /**
             * The order's money totals: subtotal, discounts, charges, tax, requested tip, and
             * total. anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1] (Value): Array of string.
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1][] (Value): string.
             * Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
             */
            "refund_ids"?: ((Array<string>) | (null));
            /**
             * Refund progress for collected money. Refunds with `reason` `payment_returned` return
             * money the order never received and don't count. Value enum: "none",
             * "partially_refunded", "refunded". anyOf[1] (Value): string. Refund progress for
             * collected money. Refunds with `reason` `payment_returned` return money the order
             * never received and don't count. Value enum: "none", "partially_refunded",
             * "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Value applied to this order from items the buyer returned, such as an exchange's
             * replacement order. Included in settlement_amounts.paid_money. anyOf[1] (Value):
             * Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
             * this order from items the buyer returned, such as an exchange's replacement order.
             * Included in settlement_amounts.paid_money. anyOf[1][] (Value): {@link
             * OrderReturnCreditSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            /**
             * ID of the return resolution that created this order as a replacement. Omitted for
             * orders a return did not create. anyOf[1] (Value): string. ID of the return
             * resolution that created this order as a replacement. Omitted for orders a return did
             * not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". anyOf[2] (Value): null.
             */
            "return_resolution_id"?: ((string) | (null));
            /**
             * How much of the order has been paid, refunded, credited, written off, and settled as
             * tips, and what is still outstanding. anyOf[1] (Value): {@link
             * OrderSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Whether the order still accepts changes and new payments. An order closed as paid
             * reopens if reversing a recorded invoice payment leaves an outstanding order balance.
             * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a
             * closed order. Value enum: "open", "closed". anyOf[1] (Value): string. Whether the
             * order still accepts changes and new payments. An order closed as paid reopens if
             * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
             * fulfillment, disputes, returns, and metadata or note edits continue on a closed
             * order. Value enum: "open", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "closed" | (string & {})) | (null));
            /**
             * Subscription summary included when `expand` names `subscription`; `null` when
             * expanded and this order does not bill a subscription. Present only when `expand`
             * includes `subscription`; `null` when expanded and there is no related subscription.
             * anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            /**
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. anyOf[1] (Value): integer.
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "subscription_cycle"?: ((number) | (null));
            /**
             * Time the subscriber changed delivery after this paid renewal was prepared. The order
             * keeps its committed destination until you correct it or refund and replace it.
             * anyOf[1] (Value): string. Time the subscriber changed delivery after this paid
             * renewal was prepared. The order keeps its committed destination until you correct it
             * or refund and replace it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_changed_at"?: ((string) | (null));
            /**
             * Position of this delivery among the deliveries one charge paid for, starting at 2.
             * Null when this is not a prepaid delivery order. anyOf[1] (Value): integer. Position
             * of this delivery among the deliveries one charge paid for, starting at 2. Null when
             * this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_number"?: ((number) | (null));
            /**
             * ID of the subscription this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription this order bills.
             * Absent on an order that isn't from a subscription. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Plan summary included when `expand` names `subscription_plan`; `null` when expanded
             * and this order does not bill a subscription plan. Present only when `expand`
             * includes `subscription_plan`; `null` when expanded and there is no related
             * subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan this order
             * bills. Absent on an order that isn't from a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
             * closure is allowed, and pay while open without an active attempt and with an
             * outstanding balance or payment-method setup available. Always present with merchant
             * credentials. [] enum: "close", "pay", "resolve_inventory_exception". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts now, independent of
             * permissions. Includes close when closure is allowed, and pay while open without an
             * active attempt and with an outstanding balance or payment-method setup available.
             * Always present with merchant credentials. [] enum: "close", "pay",
             * "resolve_inventory_exception". anyOf[1][] (Value): string. Value enum: "close",
             * "pay", "resolve_inventory_exception". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            /**
             * The order's tax state: whether tax is enabled, its status, location, exemption, and
             * per-jurisdiction rows. anyOf[1] (Value): {@link OrderTaxPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            /**
             * Event and tickets this order sold through an event payment link. Absent on other
             * orders. anyOf[1] (Value): {@link TicketedEventPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            /**
             * Tips on the order, each with its requested, settled, and refunded amounts. A tip
             * cleared before payment stays listed as canceled. anyOf[1] (Value): Array of {@link
             * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and
             * refunded amounts. A tip cleared before payment stays listed as canceled. anyOf[1][]
             * (Value): {@link TipPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Order version for optimistic concurrency. Send this value as the expected version
             * when changing the order. Increases with every change to the order. Ignore an order
             * webhook snapshot whose version is lower than one you have already applied. anyOf[1]
             * (Value): integer. Order version for optimistic concurrency. Send this value as the
             * expected version when changing the order. Increases with every change to the order.
             * Ignore an order webhook snapshot whose version is lower than one you have already
             * applied. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "order.updated". */
    "event_type"?: "order.updated";
});
export type OrdersApplyDiscountParams = (ApplyDiscountRequestInput)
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
export type OrdersApplyGiftCardParams = (ApplyOrderGiftCardRequestInput)
    & {
    /**
     * Single-use proof from the checkout's gift card challenge. Needed only after
     * GIFT_CARD_CHALLENGE_REQUIRED. While a challenge is required, every code needs a new proof,
     * for up to an hour after the failures that triggered it. Ignored for API keys.
     */
    "Flint-Gift-Card-Challenge"?: InputValue<string>;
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
export type OrdersCancelEditParams = (InputValue<CancelOrderEditRequestInput> | {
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
export type OrdersCancelPaymentAttemptParams = (InputValue<CancelOrderPaymentAttemptRequestInput> | {
    "cancellation_reason"?: never;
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
export type OrdersCloseParams = (InputValue<CloseOrderRequestInput>
    | {
    "collected_money_behavior"?: never;
    "expected_version"?: never;
    "reason_message"?: never;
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
export type OrdersCreateAccessLinkParams = ImportsCancelParams;
export type OrdersCreateChargeParams = (InputValue<AddOrderChargeRequestInput>)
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
export type OrdersCreateEditParams = (CreateOrderEditRequestInput)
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
export type OrdersCreateLineItemsParams = (InputValue<AddLineItemsRequestInput>)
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
export type OrdersCreateParams = (InputValue<CreateOrderRequestInput>)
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
export type OrdersDeleteChargeParams = {
    /**
     * Order version from the last order read. The mutation fails if the order changed. Format:
     * int64. minimum: 1. maximum: 9007199254740991.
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
export type OrdersDeleteLineItemParams = OrdersDeleteChargeParams;
export type OrdersGetEditParams = DisputesAcceptParams;
export type OrdersGetParams = {
    /**
     * Include related objects in the response. Supported expansions: customer,
     * fulfillments.packages, fulfillments.shipments, invoice, payment_intents, subscription,
     * subscription_plan. For merchant credentials, expansion requires the base order read scope
     * plus the read scope for each expanded resource. The invoice expansion requires
     * commerce.invoices.read. Limits: at most 10 unique expand paths per request. To-many
     * expansions are capped at 20 related objects per path. Checkout session credentials can
     * expand only fulfillments.packages, fulfillments.shipments. [] enum: "customer",
     * "fulfillments.packages", "fulfillments.shipments", "invoice", "payment_intents",
     * "subscription", "subscription_plan". Value enum: "customer", "fulfillments.packages",
     * "fulfillments.shipments", "invoice", "payment_intents", "subscription", "subscription_plan".
     * anyOf[1] (Value): Array of string. [] enum: "customer", "fulfillments.packages",
     * "fulfillments.shipments", "invoice", "payment_intents", "subscription", "subscription_plan".
     * anyOf[1][] (Value): string. Value enum: "customer", "fulfillments.packages",
     * "fulfillments.shipments", "invoice", "payment_intents", "subscription", "subscription_plan".
     * anyOf[2] (Value): string. Value enum: "customer", "fulfillments.packages",
     * "fulfillments.shipments", "invoice", "payment_intents", "subscription", "subscription_plan".
     */
    "expand"?: InputValue<("customer"
        | "fulfillments.packages"
        | "fulfillments.shipments"
        | "invoice"
        | "payment_intents"
        | "subscription"
        | "subscription_plan")
        | readonly ("customer"
        | "fulfillments.packages"
        | "fulfillments.shipments"
        | "invoice"
        | "payment_intents"
        | "subscription"
        | "subscription_plan")[]>;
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
export type OrdersGetPaymentAttemptParams = DisputesAcceptParams;
export type OrdersGetReceiptPDFParams = DisputesAcceptParams;
export type OrdersGetReceiptPDFResponse = Uint8Array;
export type OrdersListActivitiesParams = {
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
    /**
     * Filter by activity type. Values are trimmed and deduplicated in first-seen order; empty or
     * unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "created", "dispute_opened", "dispute_closed", "line_item_added",
     * "line_item_updated", "line_item_removed", "discount_applied", "discount_removed",
     * "tax_updated", "requested_tip_added", "requested_tip_updated", "requested_tip_removed",
     * "charge_added", "charge_updated", "charge_removed", "charge_fulfillment_updated",
     * "order_edited", "payment_review_opened", "payment_review_closed", "order_updated",
     * "customer_prices_applied", "placed_on_account", "adjustment", "closed", "payment",
     * "payment_failed", "refund", "refund_failed", "checkout_session_created",
     * "checkout_session_expired", "checkout_session_invalidated", "fulfillment_created",
     * "fulfillment_updated", "fulfillment_state_changed". Value enum: "created", "dispute_opened",
     * "dispute_closed", "line_item_added", "line_item_updated", "line_item_removed",
     * "discount_applied", "discount_removed", "tax_updated", "requested_tip_added",
     * "requested_tip_updated", "requested_tip_removed", "charge_added", "charge_updated",
     * "charge_removed", "charge_fulfillment_updated", "order_edited", "payment_review_opened",
     * "payment_review_closed", "order_updated", "customer_prices_applied", "placed_on_account",
     * "adjustment", "closed", "payment", "payment_failed", "refund", "refund_failed",
     * "checkout_session_created", "checkout_session_expired", "checkout_session_invalidated",
     * "fulfillment_created", "fulfillment_updated", "fulfillment_state_changed". anyOf[1] (Value):
     * Array of string. minItems: 1. [] enum: "created", "dispute_opened", "dispute_closed",
     * "line_item_added", "line_item_updated", "line_item_removed", "discount_applied",
     * "discount_removed", "tax_updated", "requested_tip_added", "requested_tip_updated",
     * "requested_tip_removed", "charge_added", "charge_updated", "charge_removed",
     * "charge_fulfillment_updated", "order_edited", "payment_review_opened",
     * "payment_review_closed", "order_updated", "customer_prices_applied", "placed_on_account",
     * "adjustment", "closed", "payment", "payment_failed", "refund", "refund_failed",
     * "checkout_session_created", "checkout_session_expired", "checkout_session_invalidated",
     * "fulfillment_created", "fulfillment_updated", "fulfillment_state_changed". anyOf[1][]
     * (Value): string. Value enum: "created", "dispute_opened", "dispute_closed",
     * "line_item_added", "line_item_updated", "line_item_removed", "discount_applied",
     * "discount_removed", "tax_updated", "requested_tip_added", "requested_tip_updated",
     * "requested_tip_removed", "charge_added", "charge_updated", "charge_removed",
     * "charge_fulfillment_updated", "order_edited", "payment_review_opened",
     * "payment_review_closed", "order_updated", "customer_prices_applied", "placed_on_account",
     * "adjustment", "closed", "payment", "payment_failed", "refund", "refund_failed",
     * "checkout_session_created", "checkout_session_expired", "checkout_session_invalidated",
     * "fulfillment_created", "fulfillment_updated", "fulfillment_state_changed". anyOf[2] (Value):
     * string. Value enum: "created", "dispute_opened", "dispute_closed", "line_item_added",
     * "line_item_updated", "line_item_removed", "discount_applied", "discount_removed",
     * "tax_updated", "requested_tip_added", "requested_tip_updated", "requested_tip_removed",
     * "charge_added", "charge_updated", "charge_removed", "charge_fulfillment_updated",
     * "order_edited", "payment_review_opened", "payment_review_closed", "order_updated",
     * "customer_prices_applied", "placed_on_account", "adjustment", "closed", "payment",
     * "payment_failed", "refund", "refund_failed", "checkout_session_created",
     * "checkout_session_expired", "checkout_session_invalidated", "fulfillment_created",
     * "fulfillment_updated", "fulfillment_state_changed".
     */
    "activity_type"?: InputValue<("created"
        | "dispute_opened"
        | "dispute_closed"
        | "line_item_added"
        | "line_item_updated"
        | "line_item_removed"
        | "discount_applied"
        | "discount_removed"
        | "tax_updated"
        | "requested_tip_added"
        | "requested_tip_updated"
        | "requested_tip_removed"
        | "charge_added"
        | "charge_updated"
        | "charge_removed"
        | "charge_fulfillment_updated"
        | "order_edited"
        | "payment_review_opened"
        | "payment_review_closed"
        | "order_updated"
        | "customer_prices_applied"
        | "placed_on_account"
        | "adjustment"
        | "closed"
        | "payment"
        | "payment_failed"
        | "refund"
        | "refund_failed"
        | "checkout_session_created"
        | "checkout_session_expired"
        | "checkout_session_invalidated"
        | "fulfillment_created"
        | "fulfillment_updated"
        | "fulfillment_state_changed")
        | readonly ("created"
        | "dispute_opened"
        | "dispute_closed"
        | "line_item_added"
        | "line_item_updated"
        | "line_item_removed"
        | "discount_applied"
        | "discount_removed"
        | "tax_updated"
        | "requested_tip_added"
        | "requested_tip_updated"
        | "requested_tip_removed"
        | "charge_added"
        | "charge_updated"
        | "charge_removed"
        | "charge_fulfillment_updated"
        | "order_edited"
        | "payment_review_opened"
        | "payment_review_closed"
        | "order_updated"
        | "customer_prices_applied"
        | "placed_on_account"
        | "adjustment"
        | "closed"
        | "payment"
        | "payment_failed"
        | "refund"
        | "refund_failed"
        | "checkout_session_created"
        | "checkout_session_expired"
        | "checkout_session_invalidated"
        | "fulfillment_created"
        | "fulfillment_updated"
        | "fulfillment_state_changed")[]>;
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
export type OrdersListChargesParams = CustomersListAddressesParams;
export type OrdersListEditsParams = {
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
     * Exact edit status. Values match any supplied status. Values are trimmed and deduplicated in
     * first-seen order; empty or unknown entries are rejected. Values within this filter are ORed;
     * separate filters are ANDed. [] enum: "pending", "completed", "canceled". Value enum:
     * "pending", "completed", "canceled". anyOf[1] (Value): Array of string. minItems: 1. [] enum:
     * "pending", "completed", "canceled". anyOf[1][] (Value): string. Value enum: "pending",
     * "completed", "canceled". anyOf[2] (Value): string. Value enum: "pending", "completed",
     * "canceled".
     */
    "status"?: InputValue<("pending" | "completed" | "canceled") | readonly ("pending" | "completed" | "canceled")[]>;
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
export type OrdersListLineItemsParams = CustomersListAddressesParams;
export type OrdersListParams = {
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
     * Filter by customer ID. pattern: ^cus_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
    /**
     * Filter to orders with any line item referencing this product ID. Bundle lines don't match
     * their component products. An unknown product ID returns an empty page. pattern:
     * ^prod_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id"?: InputValue<string>;
    /**
     * Filter to orders with any line item referencing this variant ID. Bundle lines don't match
     * their component variants. An unknown variant ID returns an empty page. pattern:
     * ^var_[0-9A-HJKMNP-TV-Z]{26}$. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id"?: InputValue<string>;
    /**
     * Filter to orders whose buyer_email or linked customer's email equals this address, ignoring
     * case and any whitespace stored around it, with accents preserved. Requires one bare email
     * address without surrounding whitespace. Format: email. Example: "buyer@example.com".
     */
    "email"?: InputValue<string>;
    /**
     * Exact-match filter on order IDs. Matches any of up to 100 distinct IDs. Unknown IDs and
     * orders outside your merchant or environment are absent. Other filters still apply, and
     * results keep the list's ordering and pagination. Keep the same ID set on subsequent pages.
     * anyOf[1] (Value): Array of string. minItems: 1. maxItems: 100. Example:
     * "ord_01ARZ3NDEKTSV4RRFFQ69G5FAV". anyOf[1][] (Value): string. pattern:
     * ^ord_[0-9A-HJKMNP-TV-Z]{26}$. anyOf[2] (Value): string. pattern:
     * ^ord_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "order_id"?: InputValue<(string) | readonly (string)[]>;
    /**
     * Why a closed order closed. Matches orders closed for any reason given. Values are trimmed
     * and deduplicated in first-seen order; empty or unknown entries are rejected. Values within
     * this filter are ORed; separate filters are ANDed. [] enum: "invoice_voided", "paid",
     * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
     * "return_resolution_canceled", "other". Value enum: "invoice_voided", "paid",
     * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
     * "return_resolution_canceled", "other". anyOf[1] (Value): Array of string. minItems: 1. []
     * enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other". anyOf[1][] (Value): string. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other". anyOf[2] (Value): string. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other".
     */
    "closed_reason"?: InputValue<("invoice_voided"
        | "paid"
        | "closed_by_merchant"
        | "checkout_expired"
        | "written_off"
        | "superseded"
        | "return_resolution_canceled"
        | "other")
        | readonly ("invoice_voided"
        | "paid"
        | "closed_by_merchant"
        | "checkout_expired"
        | "written_off"
        | "superseded"
        | "return_resolution_canceled"
        | "other")[]>;
    /**
     * Order status: open or closed. Selecting open and closed includes both statuses. Values are
     * trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values
     * within this filter are ORed; separate filters are ANDed. [] enum: "open", "closed". Value
     * enum: "open", "closed". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "open",
     * "closed". anyOf[1][] (Value): string. Value enum: "open", "closed". anyOf[2] (Value):
     * string. Value enum: "open", "closed".
     */
    "status"?: InputValue<("open" | "closed") | readonly ("open" | "closed")[]>;
    /**
     * Filter by settled collection status. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "unpaid", "partially_paid", "paid". Value enum: "unpaid",
     * "partially_paid", "paid". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "unpaid",
     * "partially_paid", "paid". anyOf[1][] (Value): string. Value enum: "unpaid",
     * "partially_paid", "paid". anyOf[2] (Value): string. Value enum: "unpaid", "partially_paid",
     * "paid".
     */
    "payment_status"?: InputValue<("unpaid" | "partially_paid" | "paid") | readonly ("unpaid" | "partially_paid" | "paid")[]>;
    /**
     * Filter by refund progress. Values are trimmed and deduplicated in first-seen order; empty or
     * unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "none", "partially_refunded", "refunded". Value enum: "none",
     * "partially_refunded", "refunded". anyOf[1] (Value): Array of string. minItems: 1. [] enum:
     * "none", "partially_refunded", "refunded". anyOf[1][] (Value): string. Value enum: "none",
     * "partially_refunded", "refunded". anyOf[2] (Value): string. Value enum: "none",
     * "partially_refunded", "refunded".
     */
    "refund_status"?: InputValue<("none" | "partially_refunded" | "refunded")
        | readonly ("none" | "partially_refunded" | "refunded")[]>;
    /**
     * Filter by aggregate order fulfillment status. Values are trimmed and deduplicated in
     * first-seen order; empty or unknown entries are rejected. Values within this filter are ORed;
     * separate filters are ANDed. [] enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". Value enum: "not_fulfilled", "partially_fulfilled",
     * "fulfilled", "canceled", "not_applicable", "closed". anyOf[1] (Value): Array of string.
     * minItems: 1. [] enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". anyOf[1][] (Value): string. Value enum: "not_fulfilled",
     * "partially_fulfilled", "fulfilled", "canceled", "not_applicable", "closed". anyOf[2]
     * (Value): string. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed".
     */
    "fulfillment_status"?: InputValue<("not_fulfilled" | "partially_fulfilled" | "fulfilled" | "canceled" | "not_applicable" | "closed")
        | readonly ("not_fulfilled" | "partially_fulfilled" | "fulfilled" | "canceled" | "not_applicable" | "closed")[]>;
    /** Filter by merchant-visible order number. */
    "order_number"?: InputValue<string>;
    /**
     * Filter by whether any tracked line has units waiting for stock. False includes orders with
     * no backordered units.
     */
    "has_backordered_quantity"?: InputValue<boolean>;
    /**
     * Filter by whether any required fulfillment quantity is unassigned. True includes orders with
     * a positive sum of line fulfillment_quantities.unassigned_quantity; false includes orders
     * with no unassigned quantity, including orders that need no fulfillment.
     */
    "has_unassigned_fulfillment_quantity"?: InputValue<boolean>;
    /**
     * Match orders whose has_unshipped_quantity equals true or false. Combine with payment_status
     * to find paid orders still waiting for handoff.
     */
    "has_unshipped_quantity"?: InputValue<boolean>;
    /** Filter by whether the order is on payment terms. */
    "is_on_payment_terms"?: InputValue<boolean>;
    /**
     * Filter by whether invoice_id is set. True includes orders whose link points to a voided
     * invoice. False includes orders without a current link, even if they have historical
     * invoices. To find those invoices, filter the invoice list by order_id.
     */
    "has_invoice"?: InputValue<boolean>;
    /**
     * Filter by whether the order has an open fulfillment. A fulfillment remains open until it
     * completes, is canceled, fails, or is marked as a no-show. False includes orders with no
     * fulfillments.
     */
    "has_open_fulfillment"?: InputValue<boolean>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /**
     * Filter by order origin. Values are trimmed and deduplicated in first-seen order; empty or
     * unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "virtual_terminal", "payment_link", "shop", "checkout", "api",
     * "subscription", "invoice". Value enum: "virtual_terminal", "payment_link", "shop",
     * "checkout", "api", "subscription", "invoice". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
     * "invoice". anyOf[1][] (Value): string. Value enum: "virtual_terminal", "payment_link",
     * "shop", "checkout", "api", "subscription", "invoice". anyOf[2] (Value): string. Value enum:
     * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     */
    "origin"?: InputValue<("virtual_terminal" | "payment_link" | "shop" | "checkout" | "api" | "subscription" | "invoice")
        | readonly ("virtual_terminal" | "payment_link" | "shop" | "checkout" | "api" | "subscription" | "invoice")[]>;
    /**
     * Search across order_id, order number, external_reference_id, fulfillment
     * external_reference_id, buyer_email, notes, and line item names and SKUs. With customer read
     * access (`customers.read` for API credentials), the query also matches the linked customer’s
     * name. Use email or customer_id to filter by the linked customer’s email or ID. Text fields
     * match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs
     * match from the start and need the type prefix, such as ord_01.
     */
    "query"?: InputValue<string>;
    /**
     * Filter by subscription ID. pattern: ^sub_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id"?: InputValue<string>;
    /** Filter by whether the subscriber changed delivery after this order was paid. */
    "subscription_delivery_changed"?: InputValue<boolean>;
    /**
     * Filter by the Return that created a replacement order. pattern:
     * ^ret_[0-9A-HJKMNP-TV-Z]{26}$. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: InputValue<string>;
    /**
     * Filter by the ReturnResolution that created a replacement order. pattern:
     * ^retres_[0-9A-HJKMNP-TV-Z]{26}$. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_id"?: InputValue<string>;
    /**
     * Filter by Flint shop ID. pattern: ^shop_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     */
    "shop_id"?: InputValue<string>;
    /**
     * Filter by the payment link whose checkout created the order. pattern:
     * ^pl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: InputValue<string>;
    /**
     * Inclusive lower bound on pricing_amounts.total_money.amount. Requires currency. Format:
     * int64. minimum: 1. Example: 500.
     */
    "min_amount"?: InputValue<number>;
    /**
     * Inclusive upper bound on pricing_amounts.total_money.amount. Requires currency. Format:
     * int64. minimum: 1. Example: 500.
     */
    "max_amount"?: InputValue<number>;
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". */
    "currency"?: InputValue<string>;
    /**
     * Field to sort by. Defaults to created_at; ties are broken by order_id. Default:
     * "created_at". Value enum: "created_at", "updated_at",
     * "settlement_amounts.outstanding_money", "pricing_amounts.total_money".
     */
    "sort_by"?: InputValue<"created_at" | "updated_at" | "settlement_amounts.outstanding_money" | "pricing_amounts.total_money">;
    /** Sort direction. Defaults to desc. Default: "desc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_before"?: InputValue<string | globalThis.Date>;
    /**
     * Include related objects in the response. Supported expansions: customer, invoice,
     * subscription, subscription_plan. Include the requested related resources using scoped batch
     * reads for this page. Each relationship requires its existing target read scopes. Expansion
     * changes the representation without changing pagination tokens. Limits: at most 10 unique
     * expand paths per request. [] enum: "customer", "invoice", "subscription",
     * "subscription_plan". Value enum: "customer", "invoice", "subscription", "subscription_plan".
     * anyOf[1] (Value): Array of string. [] enum: "customer", "invoice", "subscription",
     * "subscription_plan". anyOf[1][] (Value): string. Value enum: "customer", "invoice",
     * "subscription", "subscription_plan". anyOf[2] (Value): string. Value enum: "customer",
     * "invoice", "subscription", "subscription_plan".
     */
    "expand"?: InputValue<("customer" | "invoice" | "subscription" | "subscription_plan")
        | readonly ("customer" | "invoice" | "subscription" | "subscription_plan")[]>;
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
export type OrdersListPaymentAttemptsParams = {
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
export type OrdersPayParams = (PayOrderRequestInput)
    & {
    /**
     * A stable random device identifier, independent of the order or checkout session. Required
     * for checkout-session gift card purchases. Keep it for subsequent purchases from the same
     * device; it grants no access. pattern: ^[a-f0-9]{32}$.
     */
    "Flint-Buyer-Device"?: InputValue<string>;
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
export type OrdersRemoveDiscountsParams = (RemoveDiscountsRequestInput)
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
export type OrdersRemoveGiftCardParams = {
    /**
     * Order version from the last order read. The mutation fails if the order changed. Format:
     * int64. minimum: 1. maximum: 9007199254740991.
     */
    "expected_version": InputValue<number>;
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
export type OrdersRepriceDiscountsParams = (InputValue<RepriceDiscountsRequestInput> | {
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
export type OrdersResolveInventoryExceptionParams = (InputValue<ResolveOrderInventoryExceptionRequestInput> | {
    "reason_message"?: never;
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
export type OrdersRetryEditRefundParams = (InputValue<RetryOrderEditRefundRequestInput> | {
    "destinations"?: never;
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
export type OrdersSendReceiptParams = (InputValue<SendOrderReceiptRequestInput> | {
    "email"?: never;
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
export type OrdersUpdateChargeParams = (InputValue<UpdateOrderChargeRequestInput>)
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
export type OrdersUpdateLineItemParams = (InputValue<UpdateLineItemRequestInput>)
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
export type OrdersUpdateParams = (InputValue<UpdateOrderRequestInput>)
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
/** A package within a shipment. */
export type Package = {
    /** Carrier transporting the package. */
    "carrier"?: string;
    /** Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Package delivery timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "delivered_at"?: string;
    /**
     * Physical length, width, and height of the package. Package or item dimensions as `length`,
     * `width`, and `height` in the given `unit`.
     */
    "dimensions"?: Dimensions;
    /**
     * When the carrier or merchant expects this package to arrive. Null when no estimate is set.
     * Retained after delivery as history. This estimate is separate from the fulfillment's
     * promised shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries.
     */
    "external_system"?: string;
    /** Fulfillment whose items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". */
    "fulfillment_id": string;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. Omitted for a checkout
     * session credential that doesn't act for the customer the buyer verified.
     */
    "label_url"?: string;
    /**
     * Caller-owned key-value metadata associated with the package. Caller-owned key-value data
     * stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned.
     * Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those
     * limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * Order summary returned when the order relationship is expanded. Present only when `expand`
     * includes `order`; `null` when expanded and there is no related order. anyOf[1] (Value):
     * {@link ExpandedOrderSummary}. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /** Order whose items are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /** Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". */
    "package_id": string;
    /**
     * Return this package belongs to. Present only on packages of return shipments. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: string;
    /**
     * Return line quantities allocated to this parcel. Present only on packages of return
     * shipments. [] (Value): {@link ReturnHandoffRequirementLineItem}. A return line and the
     * quantity placed in a return shipment or package.
     */
    "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
    /** Carrier service used for the package. */
    "service_code"?: string;
    /** Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". */
    "shipment_id": string;
    /** Package handoff timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "shipped_at"?: string;
    /**
     * Current package lifecycle state. Package states are the source used to derive shipment
     * status. - `created`: The package record exists but has not been packed or handed off. -
     * `packed`: The package is packed and awaiting carrier handoff. - `shipped`: The package was
     * handed to the carrier. - `in_transit`: The carrier is moving the package through its
     * network. - `out_for_delivery`: The package is on its final delivery route. - `delivered`:
     * The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted
     * delivery but did not complete it. Follow the carrier instructions before retrying delivery.
     * - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported
     * issue. - `returned`: The package was returned toward or to its origin. - `voided`: The
     * package was voided and will not continue through delivery. Value enum: "created", "packed",
     * "shipped", "in_transit", "out_for_delivery", "delivered", "delivery_attempted", "exception",
     * "returned", "voided".
     */
    "status": "created"
        | "packed"
        | "shipped"
        | "in_transit"
        | "out_for_delivery"
        | "delivered"
        | "delivery_attempted"
        | "exception"
        | "returned"
        | "voided"
        | (string & {});
    /** Additional explanation of the package's current status. */
    "status_reason"?: string;
    /**
     * Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to refresh
     * expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
     * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
     * "mark_returned", "mark_shipped", "void". [] (Value): string. Value enum: "mark_delivered",
     * "mark_delivery_attempted", "mark_exception", "mark_in_transit", "mark_out_for_delivery",
     * "mark_packed", "mark_returned", "mark_shipped", "void".
     */
    "supported_actions": Array<"mark_delivered"
        | "mark_delivery_attempted"
        | "mark_exception"
        | "mark_in_transit"
        | "mark_out_for_delivery"
        | "mark_packed"
        | "mark_returned"
        | "mark_shipped"
        | "void"
        | (string & {})>;
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified.
     */
    "tracking_number"?: string;
    /**
     * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a
     * checkout session credential that doesn't act for the customer the buyer verified.
     */
    "tracking_url"?: string;
    /** Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /** Monotonic package version for expected_version checks. Format: uint64. minimum: 1. */
    "version": number;
    /**
     * Physical weight of the package. A weight value in grams, kilograms, ounces, or pounds, used
     * in delivery profile configuration.
     */
    "weight"?: Weight;
};
/**
 * Package to create inline with its enclosing shipment or fulfillment. Set status to created
 * before handoff, or shipped to report handoff during creation.
 */
export type PackageCreateInputCreated = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: Dimensions;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * Independent package-item collection. Required when status is shipped unless
     * pack_fulfillment_items is true. Inline creation uses the child-create shape and commits
     * atomically; edit items through the package item routes after creation. Each order line and
     * bundle component pair may appear once. minItems: 1. maxItems: 100. [] (Value): {@link
     * CreatePackageItemRequest}. The request body for: Create package item.
     */
    "items"?: Array<CreatePackageItemRequest>;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataMap;
    /**
     * Required for a package on a return shipment: allocates quantities from the shipment's
     * return_line_items to this parcel. Rejected on outbound shipments. [] (Value): {@link
     * ReturnResolutionLineItemRequest}. A Return line and the quantity to place in a return
     * shipment or package. The enclosing Return or shipment determines its parent.
     */
    "return_line_items"?: Array<ReturnResolutionLineItemRequest>;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "created".
     */
    "status": "created" | (string & {});
    /**
     * Explanation of the package's status, kept as the package's `status_reason`. At most 500
     * characters. `null` is the same as omitting the field. minLength: 1.
     */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: Weight;
});
/**
 * Package to create inline with its enclosing shipment or fulfillment. Set status to created
 * before handoff, or shipped to report handoff during creation.
 */
export type PackageCreateInputCreatedInput = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: DimensionsRequestInput;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | globalThis.Date | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * Independent package-item collection. Required when status is shipped unless
     * pack_fulfillment_items is true. Inline creation uses the child-create shape and commits
     * atomically; edit items through the package item routes after creation. Each order line and
     * bundle component pair may appear once. minItems: 1. maxItems: 100. [] (Value): {@link
     * CreatePackageItemRequestInput}. The request body for: Create package item.
     */
    "items"?: Array<CreatePackageItemRequestInput>;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataRequestInput;
    /**
     * Required for a package on a return shipment: allocates quantities from the shipment's
     * return_line_items to this parcel. Rejected on outbound shipments. [] (Value): {@link
     * ReturnShipmentLineItemAllocationRequestInput}. A Return line and the quantity to place in a
     * return shipment or package. The enclosing Return or shipment determines its parent.
     */
    "return_line_items"?: Array<ReturnShipmentLineItemAllocationRequestInput>;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string | globalThis.Date;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "created".
     */
    "status": "created";
    /**
     * Explanation of the package's status, kept as the package's `status_reason`. At most 500
     * characters. `null` is the same as omitting the field. minLength: 1.
     */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: WeightRequestInput;
})
    & (({
    "shipped_at"?: never;
}))
    & (({
    "buyer_notification_behavior"?: never;
}));
/**
 * Package to create inline with its enclosing shipment or fulfillment. Set status to created
 * before handoff, or shipped to report handoff during creation.
 */
export type PackageCreateInputShipped = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: Dimensions;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * Independent package-item collection. Required when status is shipped unless
     * pack_fulfillment_items is true. Inline creation uses the child-create shape and commits
     * atomically; edit items through the package item routes after creation. Each order line and
     * bundle component pair may appear once. minItems: 1. maxItems: 100. [] (Value): {@link
     * CreatePackageItemRequest}. The request body for: Create package item.
     */
    "items"?: Array<CreatePackageItemRequest>;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataMap;
    /**
     * Put every item in the fulfillment into this outbound package. Use with status shipped and a
     * single package. Omit items. Value enum: true.
     */
    "pack_fulfillment_items"?: boolean;
    /**
     * Required for a package on a return shipment: allocates quantities from the shipment's
     * return_line_items to this parcel. Rejected on outbound shipments. [] (Value): {@link
     * ReturnResolutionLineItemRequest}. A Return line and the quantity to place in a return
     * shipment or package. The enclosing Return or shipment determines its parent.
     */
    "return_line_items"?: Array<ReturnResolutionLineItemRequest>;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "shipped".
     */
    "status": "shipped" | (string & {});
    /**
     * Explanation of the package's status, kept as the package's `status_reason` and recorded as
     * the reason on the shipped status change. At most 500 characters. `null` is the same as
     * omitting the field. minLength: 1.
     */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: Weight;
});
/**
 * Package to create inline with its enclosing shipment or fulfillment. Set status to created
 * before handoff, or shipped to report handoff during creation.
 */
export type PackageCreateInputShippedInput = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: DimensionsRequestInput;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | globalThis.Date | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * Independent package-item collection. Required when status is shipped unless
     * pack_fulfillment_items is true. Inline creation uses the child-create shape and commits
     * atomically; edit items through the package item routes after creation. Each order line and
     * bundle component pair may appear once. minItems: 1. maxItems: 100. [] (Value): {@link
     * CreatePackageItemRequestInput}. The request body for: Create package item.
     */
    "items"?: Array<CreatePackageItemRequestInput>;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataRequestInput;
    /**
     * Put every item in the fulfillment into this outbound package. Use with status shipped and a
     * single package. Omit items. Value enum: true.
     */
    "pack_fulfillment_items"?: (true) & (true);
    /**
     * Required for a package on a return shipment: allocates quantities from the shipment's
     * return_line_items to this parcel. Rejected on outbound shipments. [] (Value): {@link
     * ReturnShipmentLineItemAllocationRequestInput}. A Return line and the quantity to place in a
     * return shipment or package. The enclosing Return or shipment determines its parent.
     */
    "return_line_items"?: Array<ReturnShipmentLineItemAllocationRequestInput>;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string | globalThis.Date;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "shipped".
     */
    "status": "shipped";
    /**
     * Explanation of the package's status, kept as the package's `status_reason` and recorded as
     * the reason on the shipped status change. At most 500 characters. `null` is the same as
     * omitting the field. minLength: 1.
     */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: WeightRequestInput;
})
    & (({
    "return_line_items"?: never;
}));
/**
 * Package to create inline with its enclosing shipment or fulfillment. Set status to created
 * before handoff, or shipped to report handoff during creation.
 */
export type PackageCreateRequest = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: Dimensions;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * Independent package-item collection. Required when status is shipped unless
     * pack_fulfillment_items is true. Inline creation uses the child-create shape and commits
     * atomically; edit items through the package item routes after creation. Each order line and
     * bundle component pair may appear once. minItems: 1. maxItems: 100. [] (Value): {@link
     * CreatePackageItemRequest}. The request body for: Create package item.
     */
    "items"?: Array<CreatePackageItemRequest>;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataMap;
    /**
     * Put every item in the fulfillment into this outbound package. Use with status shipped and a
     * single package. Omit items. Value enum: true.
     */
    "pack_fulfillment_items"?: boolean;
    /**
     * Required for a package on a return shipment: allocates quantities from the shipment's
     * return_line_items to this parcel. Rejected on outbound shipments. [] (Value): {@link
     * ReturnResolutionLineItemRequest}. A Return line and the quantity to place in a return
     * shipment or package. The enclosing Return or shipment determines its parent.
     */
    "return_line_items"?: Array<ReturnResolutionLineItemRequest>;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "created", "shipped".
     */
    "status": "created" | "shipped" | (string & {});
    /** Additional explanation of the package's starting status. minLength: 1. */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: Weight;
})
    & ((Exclude<PackageCreateInputCreated & object, readonly unknown[]>)
    | (Exclude<PackageCreateInputShipped & object, readonly unknown[]>)
    | (Record<string, unknown>));
/**
 * Package to create inline with its enclosing shipment or fulfillment. Set status to created
 * before handoff, or shipped to report handoff during creation.
 */
export type PackageCreateRequestInput = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: DimensionsRequestInput;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | globalThis.Date | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * Independent package-item collection. Required when status is shipped unless
     * pack_fulfillment_items is true. Inline creation uses the child-create shape and commits
     * atomically; edit items through the package item routes after creation. Each order line and
     * bundle component pair may appear once. minItems: 1. maxItems: 100. [] (Value): {@link
     * CreatePackageItemRequestInput}. The request body for: Create package item.
     */
    "items"?: Array<CreatePackageItemRequestInput>;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataRequestInput;
    /**
     * Put every item in the fulfillment into this outbound package. Use with status shipped and a
     * single package. Omit items. Value enum: true.
     */
    "pack_fulfillment_items"?: (true) & (true);
    /**
     * Required for a package on a return shipment: allocates quantities from the shipment's
     * return_line_items to this parcel. Rejected on outbound shipments. [] (Value): {@link
     * ReturnShipmentLineItemAllocationRequestInput}. A Return line and the quantity to place in a
     * return shipment or package. The enclosing Return or shipment determines its parent.
     */
    "return_line_items"?: Array<ReturnShipmentLineItemAllocationRequestInput>;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string | globalThis.Date;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "created", "shipped".
     */
    "status": "created" | "shipped";
    /** Additional explanation of the package's starting status. minLength: 1. */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: WeightRequestInput;
})
    & ((Exclude<PackageCreateInputCreatedInput & object, readonly unknown[]>)
    | (Exclude<PackageCreateInputShippedInput & object, readonly unknown[]>));
export type PackageCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "carrier"?: string;
            "created_at": string;
            "delivered_at"?: string;
            "dimensions"?: Dimensions;
            "expected_delivery_at"?: string | null;
            "external_reference_id"?: string;
            "external_system"?: string;
            "fulfillment_id": string;
            "label_url"?: string;
            "metadata"?: MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string;
            "package_id": string;
            "return_id"?: string;
            "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
            "service_code"?: string;
            "shipment_id": string;
            "shipped_at"?: string;
            "status": "created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {});
            "status_reason"?: string;
            "supported_actions": Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>;
            "tracking_number"?: string;
            "tracking_url"?: string;
            "updated_at": string;
            "version": number;
            "weight"?: Weight;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "package.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "carrier"?: string;
            "created_at": string;
            "delivered_at"?: string;
            "dimensions"?: Dimensions;
            "expected_delivery_at"?: string | null;
            "external_reference_id"?: string;
            "external_system"?: string;
            "fulfillment_id": string;
            "label_url"?: string;
            "metadata"?: MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string;
            "package_id": string;
            "return_id"?: string;
            "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
            "service_code"?: string;
            "shipment_id": string;
            "shipped_at"?: string;
            "status": "created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {});
            "status_reason"?: string;
            "supported_actions": Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>;
            "tracking_number"?: string;
            "tracking_url"?: string;
            "updated_at": string;
            "version": number;
            "weight"?: Weight;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "package.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "package.created";
});
/**
 * The `package.created` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type PackageCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.carrier (Optional): string. Carrier transporting the package.
     * object.created_at (Required): string. Creation timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.delivered_at (Optional): string. Package delivery timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.dimensions (Optional): {@link
     * Dimensions}. Physical length, width, and height of the package. Package or item dimensions
     * as `length`, `width`, and `height` in the given `unit`. object.expected_delivery_at
     * (Optional): string or null. When the carrier or merchant expects this package to arrive.
     * Null when no estimate is set. Retained after delivery as history. This estimate is separate
     * from the fulfillment's promised shipment window. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.external_reference_id (Optional): string. Caller-owned
     * identifier for this resource in an external system. Requires external_system. External
     * references are not unique. Use Idempotency-Key for retries. maxLength: 255. Example:
     * "warehouse-1842". object.external_system (Optional): string. Name of the external system
     * that external_reference_id belongs to. External references are not unique. Use
     * Idempotency-Key for retries. object.fulfillment_id (Required): string. Fulfillment whose
     * items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". object.label_url
     * (Optional): string. HTTPS shipping-label URL supplied by your integration. Non-Flint URLs
     * require external_system for provenance. Flint does not host the label file. Omitted for a
     * checkout session credential that doesn't act for the customer the buyer verified.
     * object.metadata (Optional): {@link MetadataMap}. Caller-owned key-value metadata associated
     * with the package. Caller-owned key-value data stored on a resource. Keys starting with
     * flint_ are reserved for Flint and are not returned. Writes follow the limits on
     * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.order (Optional): {@link ExpandedOrderSummary} or null. Order summary returned when
     * the order relationship is expanded. Present only when `expand` includes `order`; `null` when
     * expanded and there is no related order. object.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummary}. An order's summary fields, including status, payment and refund
     * status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order.anyOf[2] (Value): null. object.order_id (Required): string. Order whose items
     * are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.package_id (Required):
     * string. Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R".
     * object.return_id (Optional): string. Return this package belongs to. Present only on
     * packages of return shipments. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     * object.return_line_items (Optional): Array of {@link ReturnHandoffRequirementLineItem}.
     * Return line quantities allocated to this parcel. Present only on packages of return
     * shipments. object.return_line_items[] (Value): {@link ReturnHandoffRequirementLineItem}. A
     * return line and the quantity placed in a return shipment or package. object.service_code
     * (Optional): string. Carrier service used for the package. object.shipment_id (Required):
     * string. Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68".
     * object.shipped_at (Optional): string. Package handoff timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. Current package lifecycle state.
     * Package states are the source used to derive shipment status. - `created`: The package
     * record exists but has not been packed or handed off. - `packed`: The package is packed and
     * awaiting carrier handoff. - `shipped`: The package was handed to the carrier. -
     * `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`:
     * The package is on its final delivery route. - `delivered`: The carrier reported successful
     * delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it.
     * Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception
     * is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package
     * was returned toward or to its origin. - `voided`: The package was voided and will not
     * continue through delivery. Value enum: "created", "packed", "shipped", "in_transit",
     * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided".
     * object.status_reason (Optional): string. Additional explanation of the package's current
     * status. object.supported_actions (Required): Array of string. Lifecycle actions Flint
     * accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. []
     * enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
     * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
     * object.supported_actions[] (Value): string. Value enum: "mark_delivered",
     * "mark_delivery_attempted", "mark_exception", "mark_in_transit", "mark_out_for_delivery",
     * "mark_packed", "mark_returned", "mark_shipped", "void". object.tracking_number (Optional):
     * string. Omitted for a checkout session credential that doesn't act for the customer the
     * buyer verified. object.tracking_url (Optional): string. Absolute HTTPS carrier tracking URL.
     * Embedded URL credentials are rejected. Omitted for a checkout session credential that
     * doesn't act for the customer the buyer verified. object.updated_at (Required): string. Last
     * update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Monotonic package version for expected_version checks. Format: uint64.
     * minimum: 1. object.weight (Optional): {@link Weight}. Physical weight of the package. A
     * weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. carrier
         * (Optional): string. Carrier transporting the package. created_at (Required): string.
         * Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". delivered_at
         * (Optional): string. Package delivery timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". dimensions (Optional): {@link Dimensions}. Physical length,
         * width, and height of the package. Package or item dimensions as `length`, `width`, and
         * `height` in the given `unit`. expected_delivery_at (Optional): string or null. When the
         * carrier or merchant expects this package to arrive. Null when no estimate is set.
         * Retained after delivery as history. This estimate is separate from the fulfillment's
         * promised shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. Requires external_system. External references are not unique. Use
         * Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842". external_system
         * (Optional): string. Name of the external system that external_reference_id belongs to.
         * External references are not unique. Use Idempotency-Key for retries. fulfillment_id
         * (Required): string. Fulfillment whose items are in the package. Example:
         * "ful_01KEZF7C00F24WVSTTWR1FQX5T". label_url (Optional): string. HTTPS shipping-label URL
         * supplied by your integration. Non-Flint URLs require external_system for provenance.
         * Flint does not host the label file. Omitted for a checkout session credential that
         * doesn't act for the customer the buyer verified. metadata (Optional): {@link
         * MetadataMap}. Caller-owned key-value metadata associated with the package. Caller-owned
         * key-value data stored on a resource. Keys starting with flint_ are reserved for Flint
         * and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput;
         * maps written before those limits may not satisfy them. order (Optional): {@link
         * ExpandedOrderSummary} or null. Order summary returned when the order relationship is
         * expanded. Present only when `expand` includes `order`; `null` when expanded and there is
         * no related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's
         * summary fields, including status, payment and refund status, and pricing and settlement
         * amounts, returned when the order is expanded. order.anyOf[2] (Value): null. order_id
         * (Required): string. Order whose items are in the package. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". package_id (Required): string. Stable identifier of
         * the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". return_id (Optional): string.
         * Return this package belongs to. Present only on packages of return shipments. Example:
         * "ret_01KEZF7C00PG93650ZKVQNGF7X". return_line_items (Optional): Array of {@link
         * ReturnHandoffRequirementLineItem}. Return line quantities allocated to this parcel.
         * Present only on packages of return shipments. return_line_items[] (Value): {@link
         * ReturnHandoffRequirementLineItem}. A return line and the quantity placed in a return
         * shipment or package. service_code (Optional): string. Carrier service used for the
         * package. shipment_id (Required): string. Shipment carrying this package. Example:
         * "shp_01KEZF7C00Q2AFXWXHMCDR3F68". shipped_at (Optional): string. Package handoff
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". status (Required):
         * string. Current package lifecycle state. Package states are the source used to derive
         * shipment status. - `created`: The package record exists but has not been packed or
         * handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`:
         * The package was handed to the carrier. - `in_transit`: The carrier is moving the package
         * through its network. - `out_for_delivery`: The package is on its final delivery route. -
         * `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The
         * carrier attempted delivery but did not complete it. Follow the carrier instructions
         * before retrying delivery. - `exception`: A carrier exception is blocking normal
         * progress. Resolve the carrier-reported issue. - `returned`: The package was returned
         * toward or to its origin. - `voided`: The package was voided and will not continue
         * through delivery. Value enum: "created", "packed", "shipped", "in_transit",
         * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned",
         * "voided". status_reason (Optional): string. Additional explanation of the package's
         * current status. supported_actions (Required): Array of string. Lifecycle actions Flint
         * accepts now. mark_in_transit can repeat while in transit to refresh
         * expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
         * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
         * "mark_returned", "mark_shipped", "void". supported_actions[] (Value): string. Value
         * enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
         * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
         * tracking_number (Optional): string. Omitted for a checkout session credential that
         * doesn't act for the customer the buyer verified. tracking_url (Optional): string.
         * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for
         * a checkout session credential that doesn't act for the customer the buyer verified.
         * updated_at (Required): string. Last update timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Monotonic package version for
         * expected_version checks. Format: uint64. minimum: 1. weight (Optional): {@link Weight}.
         * Physical weight of the package. A weight value in grams, kilograms, ounces, or pounds,
         * used in delivery profile configuration.
         */
        "object": {
            /** Carrier transporting the package. */
            "carrier"?: string;
            /** Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /** Package delivery timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "delivered_at"?: string;
            /**
             * Physical length, width, and height of the package. Package or item dimensions as
             * `length`, `width`, and `height` in the given `unit`.
             */
            "dimensions"?: Dimensions;
            /**
             * When the carrier or merchant expects this package to arrive. Null when no estimate
             * is set. Retained after delivery as history. This estimate is separate from the
             * fulfillment's promised shipment window. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expected_delivery_at"?: string | null;
            /**
             * Caller-owned identifier for this resource in an external system. Requires
             * external_system. External references are not unique. Use Idempotency-Key for
             * retries. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Name of the external system that external_reference_id belongs to. External
             * references are not unique. Use Idempotency-Key for retries.
             */
            "external_system"?: string;
            /**
             * Fulfillment whose items are in the package. Example:
             * "ful_01KEZF7C00F24WVSTTWR1FQX5T".
             */
            "fulfillment_id": string;
            /**
             * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
             * external_system for provenance. Flint does not host the label file. Omitted for a
             * checkout session credential that doesn't act for the customer the buyer verified.
             */
            "label_url"?: string;
            /**
             * Caller-owned key-value metadata associated with the package. Caller-owned key-value
             * data stored on a resource. Keys starting with flint_ are reserved for Flint and are
             * not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps
             * written before those limits may not satisfy them.
             */
            "metadata"?: MetadataMap;
            /**
             * Order summary returned when the order relationship is expanded. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields, including
             * status, payment and refund status, and pricing and settlement amounts, returned when
             * the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /** Order whose items are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". */
            "package_id": string;
            /**
             * Return this package belongs to. Present only on packages of return shipments.
             * Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
             */
            "return_id"?: string;
            /**
             * Return line quantities allocated to this parcel. Present only on packages of return
             * shipments. [] (Value): {@link ReturnHandoffRequirementLineItem}. A return line and
             * the quantity placed in a return shipment or package.
             */
            "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
            /** Carrier service used for the package. */
            "service_code"?: string;
            /** Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". */
            "shipment_id": string;
            /** Package handoff timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "shipped_at"?: string;
            /**
             * Current package lifecycle state. Package states are the source used to derive
             * shipment status. - `created`: The package record exists but has not been packed or
             * handed off. - `packed`: The package is packed and awaiting carrier handoff. -
             * `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is
             * moving the package through its network. - `out_for_delivery`: The package is on its
             * final delivery route. - `delivered`: The carrier reported successful delivery. -
             * `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow
             * the carrier instructions before retrying delivery. - `exception`: A carrier
             * exception is blocking normal progress. Resolve the carrier-reported issue. -
             * `returned`: The package was returned toward or to its origin. - `voided`: The
             * package was voided and will not continue through delivery. Value enum: "created",
             * "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
             * "delivery_attempted", "exception", "returned", "voided".
             */
            "status": "created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {});
            /** Additional explanation of the package's current status. */
            "status_reason"?: string;
            /**
             * Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to
             * refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
             * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
             * "mark_returned", "mark_shipped", "void". [] (Value): string. Value enum:
             * "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
             * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
             */
            "supported_actions": Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>;
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified.
             */
            "tracking_number"?: string;
            /**
             * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted
             * for a checkout session credential that doesn't act for the customer the buyer
             * verified.
             */
            "tracking_url"?: string;
            /** Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Monotonic package version for expected_version checks. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * Physical weight of the package. A weight value in grams, kilograms, ounces, or
             * pounds, used in delivery profile configuration.
             */
            "weight"?: Weight;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "package.created". */
    "event_type"?: "package.created";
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
 * The `package.created` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type PackageCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.carrier (Optional): string. Carrier transporting the package.
     * object.created_at (Required): string. Creation timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.delivered_at (Optional): string. Package delivery timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.dimensions (Optional): {@link
     * Dimensions}. Physical length, width, and height of the package. Package or item dimensions
     * as `length`, `width`, and `height` in the given `unit`. object.expected_delivery_at
     * (Optional): string or null. When the carrier or merchant expects this package to arrive.
     * Null when no estimate is set. Retained after delivery as history. This estimate is separate
     * from the fulfillment's promised shipment window. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.external_reference_id (Optional): string. Caller-owned
     * identifier for this resource in an external system. Requires external_system. External
     * references are not unique. Use Idempotency-Key for retries. maxLength: 255. Example:
     * "warehouse-1842". object.external_system (Optional): string. Name of the external system
     * that external_reference_id belongs to. External references are not unique. Use
     * Idempotency-Key for retries. object.fulfillment_id (Required): string. Fulfillment whose
     * items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". object.label_url
     * (Optional): string. HTTPS shipping-label URL supplied by your integration. Non-Flint URLs
     * require external_system for provenance. Flint does not host the label file. Omitted for a
     * checkout session credential that doesn't act for the customer the buyer verified.
     * object.metadata (Optional): {@link MetadataMap}. Caller-owned key-value metadata associated
     * with the package. Caller-owned key-value data stored on a resource. Keys starting with
     * flint_ are reserved for Flint and are not returned. Writes follow the limits on
     * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.order (Optional): {@link ExpandedOrderSummary} or null. Order summary returned when
     * the order relationship is expanded. Present only when `expand` includes `order`; `null` when
     * expanded and there is no related order. object.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummary}. An order's summary fields, including status, payment and refund
     * status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order.anyOf[2] (Value): null. object.order_id (Required): string. Order whose items
     * are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.package_id (Required):
     * string. Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R".
     * object.return_id (Optional): string. Return this package belongs to. Present only on
     * packages of return shipments. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     * object.return_line_items (Optional): Array of {@link ReturnHandoffRequirementLineItem}.
     * Return line quantities allocated to this parcel. Present only on packages of return
     * shipments. object.return_line_items[] (Value): {@link ReturnHandoffRequirementLineItem}. A
     * return line and the quantity placed in a return shipment or package. object.service_code
     * (Optional): string. Carrier service used for the package. object.shipment_id (Required):
     * string. Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68".
     * object.shipped_at (Optional): string. Package handoff timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. Current package lifecycle state.
     * Package states are the source used to derive shipment status. - `created`: The package
     * record exists but has not been packed or handed off. - `packed`: The package is packed and
     * awaiting carrier handoff. - `shipped`: The package was handed to the carrier. -
     * `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`:
     * The package is on its final delivery route. - `delivered`: The carrier reported successful
     * delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it.
     * Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception
     * is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package
     * was returned toward or to its origin. - `voided`: The package was voided and will not
     * continue through delivery. Value enum: "created", "packed", "shipped", "in_transit",
     * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided".
     * object.status_reason (Optional): string. Additional explanation of the package's current
     * status. object.supported_actions (Required): Array of string. Lifecycle actions Flint
     * accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. []
     * enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
     * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
     * object.supported_actions[] (Value): string. Value enum: "mark_delivered",
     * "mark_delivery_attempted", "mark_exception", "mark_in_transit", "mark_out_for_delivery",
     * "mark_packed", "mark_returned", "mark_shipped", "void". object.tracking_number (Optional):
     * string. Omitted for a checkout session credential that doesn't act for the customer the
     * buyer verified. object.tracking_url (Optional): string. Absolute HTTPS carrier tracking URL.
     * Embedded URL credentials are rejected. Omitted for a checkout session credential that
     * doesn't act for the customer the buyer verified. object.updated_at (Required): string. Last
     * update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Monotonic package version for expected_version checks. Format: uint64.
     * minimum: 1. object.weight (Optional): {@link Weight}. Physical weight of the package. A
     * weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. carrier
         * (Optional): string. Carrier transporting the package. created_at (Required): string.
         * Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". delivered_at
         * (Optional): string. Package delivery timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". dimensions (Optional): {@link Dimensions}. Physical length,
         * width, and height of the package. Package or item dimensions as `length`, `width`, and
         * `height` in the given `unit`. expected_delivery_at (Optional): string or null. When the
         * carrier or merchant expects this package to arrive. Null when no estimate is set.
         * Retained after delivery as history. This estimate is separate from the fulfillment's
         * promised shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. Requires external_system. External references are not unique. Use
         * Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842". external_system
         * (Optional): string. Name of the external system that external_reference_id belongs to.
         * External references are not unique. Use Idempotency-Key for retries. fulfillment_id
         * (Required): string. Fulfillment whose items are in the package. Example:
         * "ful_01KEZF7C00F24WVSTTWR1FQX5T". label_url (Optional): string. HTTPS shipping-label URL
         * supplied by your integration. Non-Flint URLs require external_system for provenance.
         * Flint does not host the label file. Omitted for a checkout session credential that
         * doesn't act for the customer the buyer verified. metadata (Optional): {@link
         * MetadataMap}. Caller-owned key-value metadata associated with the package. Caller-owned
         * key-value data stored on a resource. Keys starting with flint_ are reserved for Flint
         * and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput;
         * maps written before those limits may not satisfy them. order (Optional): {@link
         * ExpandedOrderSummary} or null. Order summary returned when the order relationship is
         * expanded. Present only when `expand` includes `order`; `null` when expanded and there is
         * no related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's
         * summary fields, including status, payment and refund status, and pricing and settlement
         * amounts, returned when the order is expanded. order.anyOf[2] (Value): null. order_id
         * (Required): string. Order whose items are in the package. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". package_id (Required): string. Stable identifier of
         * the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". return_id (Optional): string.
         * Return this package belongs to. Present only on packages of return shipments. Example:
         * "ret_01KEZF7C00PG93650ZKVQNGF7X". return_line_items (Optional): Array of {@link
         * ReturnHandoffRequirementLineItem}. Return line quantities allocated to this parcel.
         * Present only on packages of return shipments. return_line_items[] (Value): {@link
         * ReturnHandoffRequirementLineItem}. A return line and the quantity placed in a return
         * shipment or package. service_code (Optional): string. Carrier service used for the
         * package. shipment_id (Required): string. Shipment carrying this package. Example:
         * "shp_01KEZF7C00Q2AFXWXHMCDR3F68". shipped_at (Optional): string. Package handoff
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". status (Required):
         * string. Current package lifecycle state. Package states are the source used to derive
         * shipment status. - `created`: The package record exists but has not been packed or
         * handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`:
         * The package was handed to the carrier. - `in_transit`: The carrier is moving the package
         * through its network. - `out_for_delivery`: The package is on its final delivery route. -
         * `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The
         * carrier attempted delivery but did not complete it. Follow the carrier instructions
         * before retrying delivery. - `exception`: A carrier exception is blocking normal
         * progress. Resolve the carrier-reported issue. - `returned`: The package was returned
         * toward or to its origin. - `voided`: The package was voided and will not continue
         * through delivery. Value enum: "created", "packed", "shipped", "in_transit",
         * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned",
         * "voided". status_reason (Optional): string. Additional explanation of the package's
         * current status. supported_actions (Required): Array of string. Lifecycle actions Flint
         * accepts now. mark_in_transit can repeat while in transit to refresh
         * expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
         * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
         * "mark_returned", "mark_shipped", "void". supported_actions[] (Value): string. Value
         * enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
         * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
         * tracking_number (Optional): string. Omitted for a checkout session credential that
         * doesn't act for the customer the buyer verified. tracking_url (Optional): string.
         * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for
         * a checkout session credential that doesn't act for the customer the buyer verified.
         * updated_at (Required): string. Last update timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Monotonic package version for
         * expected_version checks. Format: uint64. minimum: 1. weight (Optional): {@link Weight}.
         * Physical weight of the package. A weight value in grams, kilograms, ounces, or pounds,
         * used in delivery profile configuration.
         */
        "object": {
            /** Carrier transporting the package. */
            "carrier"?: string;
            /** Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /** Package delivery timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "delivered_at"?: string;
            /**
             * Physical length, width, and height of the package. Package or item dimensions as
             * `length`, `width`, and `height` in the given `unit`.
             */
            "dimensions"?: Dimensions;
            /**
             * When the carrier or merchant expects this package to arrive. Null when no estimate
             * is set. Retained after delivery as history. This estimate is separate from the
             * fulfillment's promised shipment window. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expected_delivery_at"?: string | null;
            /**
             * Caller-owned identifier for this resource in an external system. Requires
             * external_system. External references are not unique. Use Idempotency-Key for
             * retries. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Name of the external system that external_reference_id belongs to. External
             * references are not unique. Use Idempotency-Key for retries.
             */
            "external_system"?: string;
            /**
             * Fulfillment whose items are in the package. Example:
             * "ful_01KEZF7C00F24WVSTTWR1FQX5T".
             */
            "fulfillment_id": string;
            /**
             * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
             * external_system for provenance. Flint does not host the label file. Omitted for a
             * checkout session credential that doesn't act for the customer the buyer verified.
             */
            "label_url"?: string;
            /**
             * Caller-owned key-value metadata associated with the package. Caller-owned key-value
             * data stored on a resource. Keys starting with flint_ are reserved for Flint and are
             * not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps
             * written before those limits may not satisfy them.
             */
            "metadata"?: MetadataMap;
            /**
             * Order summary returned when the order relationship is expanded. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields, including
             * status, payment and refund status, and pricing and settlement amounts, returned when
             * the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /** Order whose items are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". */
            "package_id": string;
            /**
             * Return this package belongs to. Present only on packages of return shipments.
             * Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
             */
            "return_id"?: string;
            /**
             * Return line quantities allocated to this parcel. Present only on packages of return
             * shipments. [] (Value): {@link ReturnHandoffRequirementLineItem}. A return line and
             * the quantity placed in a return shipment or package.
             */
            "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
            /** Carrier service used for the package. */
            "service_code"?: string;
            /** Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". */
            "shipment_id": string;
            /** Package handoff timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "shipped_at"?: string;
            /**
             * Current package lifecycle state. Package states are the source used to derive
             * shipment status. - `created`: The package record exists but has not been packed or
             * handed off. - `packed`: The package is packed and awaiting carrier handoff. -
             * `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is
             * moving the package through its network. - `out_for_delivery`: The package is on its
             * final delivery route. - `delivered`: The carrier reported successful delivery. -
             * `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow
             * the carrier instructions before retrying delivery. - `exception`: A carrier
             * exception is blocking normal progress. Resolve the carrier-reported issue. -
             * `returned`: The package was returned toward or to its origin. - `voided`: The
             * package was voided and will not continue through delivery. Value enum: "created",
             * "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
             * "delivery_attempted", "exception", "returned", "voided".
             */
            "status": "created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {});
            /** Additional explanation of the package's current status. */
            "status_reason"?: string;
            /**
             * Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to
             * refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
             * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
             * "mark_returned", "mark_shipped", "void". [] (Value): string. Value enum:
             * "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
             * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
             */
            "supported_actions": Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>;
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified.
             */
            "tracking_number"?: string;
            /**
             * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted
             * for a checkout session credential that doesn't act for the customer the buyer
             * verified.
             */
            "tracking_url"?: string;
            /** Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Monotonic package version for expected_version checks. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * Physical weight of the package. A weight value in grams, kilograms, ounces, or
             * pounds, used in delivery profile configuration.
             */
            "weight"?: Weight;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "package.created". */
    "event_type"?: "package.created";
});
/** An order item assigned to a package. */
export type PackageItem = {
    /**
     * Bundle component this item counts, in component units. `null` when the line isn't a bundle
     * component or a legacy allocation has no component recorded. Look the component up in the
     * order line's bundle_components. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id": string | null;
    /** Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Fulfillment containing this package item. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". */
    "fulfillment_id": string;
    /**
     * Caller-owned metadata for this package item. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields, including
     * status, payment and refund status, and pricing and settlement amounts, returned when the
     * order is expanded. anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /** Order containing the allocated line item. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /**
     * Order line whose quantity this package item allocates. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id": string;
    /** Package containing this item. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". */
    "package_id": string;
    /** Unique identifier for this package allocation. Example: "pki_01KEZF7C00CEFTYV5RD7XVYQ7B". */
    "package_item_id": string;
    /**
     * Whole-number quantity in component units for a bundle component, or line units otherwise;
     * fractional quantities are not supported. Format: int64.
     */
    "quantity": number;
    /** Shipment containing the package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". */
    "shipment_id": string;
    /** Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Persisted item version, independent of package shipment and capacity guards. Format: uint64.
     * minimum: 1.
     */
    "version": number;
};
/** A page of `PackageItem` objects. */
export type PackageItemListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * PackageItem}. An order item assigned to a package.
     */
    "data": Array<PackageItem>;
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
/** A response containing `PackageItem` data. */
export type PackageItemResponse = {
    /**
     * Resource, collection, or operation result returned by this request. An order item assigned
     * to a package.
     */
    "data": PackageItem;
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
/** A page of `Package` objects. */
export type PackageListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * Package}. A package within a shipment.
     */
    "data": Array<Package>;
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
/** A response containing `Package` data. */
export type PackageResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A package within a
     * shipment.
     */
    "data": Package;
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
export type PackageUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "carrier"?: string;
            "created_at": string;
            "delivered_at"?: string;
            "dimensions"?: Dimensions;
            "expected_delivery_at"?: string | null;
            "external_reference_id"?: string;
            "external_system"?: string;
            "fulfillment_id": string;
            "label_url"?: string;
            "metadata"?: MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string;
            "package_id": string;
            "return_id"?: string;
            "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
            "service_code"?: string;
            "shipment_id": string;
            "shipped_at"?: string;
            "status": "created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {});
            "status_reason"?: string;
            "supported_actions": Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>;
            "tracking_number"?: string;
            "tracking_url"?: string;
            "updated_at": string;
            "version": number;
            "weight"?: Weight;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "carrier"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "delivered_at"?: ((string) | (null));
            "dimensions"?: ((DimensionsPreviousAttributes) | (null));
            "expected_delivery_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "external_system"?: ((string) | (null));
            "fulfillment_id"?: ((string) | (null));
            "label_url"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "package_id"?: ((string) | (null));
            "return_id"?: ((string) | (null));
            "return_line_items"?: ((Array<ReturnHandoffRequirementLineItemPreviousAttributes>) | (null));
            "service_code"?: ((string) | (null));
            "shipment_id"?: ((string) | (null));
            "shipped_at"?: ((string) | (null));
            "status"?: (("created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {}))
                | (null));
            "status_reason"?: ((string) | (null));
            "supported_actions"?: ((Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>)
                | (null));
            "tracking_number"?: ((string) | (null));
            "tracking_url"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "weight"?: ((WeightPreviousAttributes) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "package.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "carrier"?: string;
            "created_at": string;
            "delivered_at"?: string;
            "dimensions"?: Dimensions;
            "expected_delivery_at"?: string | null;
            "external_reference_id"?: string;
            "external_system"?: string;
            "fulfillment_id": string;
            "label_url"?: string;
            "metadata"?: MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string;
            "package_id": string;
            "return_id"?: string;
            "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
            "service_code"?: string;
            "shipment_id": string;
            "shipped_at"?: string;
            "status": "created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {});
            "status_reason"?: string;
            "supported_actions": Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>;
            "tracking_number"?: string;
            "tracking_url"?: string;
            "updated_at": string;
            "version": number;
            "weight"?: Weight;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "carrier"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "delivered_at"?: ((string) | (null));
            "dimensions"?: ((DimensionsPreviousAttributes) | (null));
            "expected_delivery_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "external_system"?: ((string) | (null));
            "fulfillment_id"?: ((string) | (null));
            "label_url"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "package_id"?: ((string) | (null));
            "return_id"?: ((string) | (null));
            "return_line_items"?: ((Array<ReturnHandoffRequirementLineItemPreviousAttributes>) | (null));
            "service_code"?: ((string) | (null));
            "shipment_id"?: ((string) | (null));
            "shipped_at"?: ((string) | (null));
            "status"?: (("created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {}))
                | (null));
            "status_reason"?: ((string) | (null));
            "supported_actions"?: ((Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>)
                | (null));
            "tracking_number"?: ((string) | (null));
            "tracking_url"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "weight"?: ((WeightPreviousAttributes) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "package.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "package.updated";
});
/**
 * The `package.updated` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type PackageUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.carrier (Optional): string. Carrier transporting the package.
     * object.created_at (Required): string. Creation timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.delivered_at (Optional): string. Package delivery timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.dimensions (Optional): {@link
     * Dimensions}. Physical length, width, and height of the package. Package or item dimensions
     * as `length`, `width`, and `height` in the given `unit`. object.expected_delivery_at
     * (Optional): string or null. When the carrier or merchant expects this package to arrive.
     * Null when no estimate is set. Retained after delivery as history. This estimate is separate
     * from the fulfillment's promised shipment window. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.external_reference_id (Optional): string. Caller-owned
     * identifier for this resource in an external system. Requires external_system. External
     * references are not unique. Use Idempotency-Key for retries. maxLength: 255. Example:
     * "warehouse-1842". object.external_system (Optional): string. Name of the external system
     * that external_reference_id belongs to. External references are not unique. Use
     * Idempotency-Key for retries. object.fulfillment_id (Required): string. Fulfillment whose
     * items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". object.label_url
     * (Optional): string. HTTPS shipping-label URL supplied by your integration. Non-Flint URLs
     * require external_system for provenance. Flint does not host the label file. Omitted for a
     * checkout session credential that doesn't act for the customer the buyer verified.
     * object.metadata (Optional): {@link MetadataMap}. Caller-owned key-value metadata associated
     * with the package. Caller-owned key-value data stored on a resource. Keys starting with
     * flint_ are reserved for Flint and are not returned. Writes follow the limits on
     * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.order (Optional): {@link ExpandedOrderSummary} or null. Order summary returned when
     * the order relationship is expanded. Present only when `expand` includes `order`; `null` when
     * expanded and there is no related order. object.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummary}. An order's summary fields, including status, payment and refund
     * status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order.anyOf[2] (Value): null. object.order_id (Required): string. Order whose items
     * are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.package_id (Required):
     * string. Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R".
     * object.return_id (Optional): string. Return this package belongs to. Present only on
     * packages of return shipments. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     * object.return_line_items (Optional): Array of {@link ReturnHandoffRequirementLineItem}.
     * Return line quantities allocated to this parcel. Present only on packages of return
     * shipments. object.return_line_items[] (Value): {@link ReturnHandoffRequirementLineItem}. A
     * return line and the quantity placed in a return shipment or package. object.service_code
     * (Optional): string. Carrier service used for the package. object.shipment_id (Required):
     * string. Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68".
     * object.shipped_at (Optional): string. Package handoff timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. Current package lifecycle state.
     * Package states are the source used to derive shipment status. - `created`: The package
     * record exists but has not been packed or handed off. - `packed`: The package is packed and
     * awaiting carrier handoff. - `shipped`: The package was handed to the carrier. -
     * `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`:
     * The package is on its final delivery route. - `delivered`: The carrier reported successful
     * delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it.
     * Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception
     * is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package
     * was returned toward or to its origin. - `voided`: The package was voided and will not
     * continue through delivery. Value enum: "created", "packed", "shipped", "in_transit",
     * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided".
     * object.status_reason (Optional): string. Additional explanation of the package's current
     * status. object.supported_actions (Required): Array of string. Lifecycle actions Flint
     * accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. []
     * enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
     * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
     * object.supported_actions[] (Value): string. Value enum: "mark_delivered",
     * "mark_delivery_attempted", "mark_exception", "mark_in_transit", "mark_out_for_delivery",
     * "mark_packed", "mark_returned", "mark_shipped", "void". object.tracking_number (Optional):
     * string. Omitted for a checkout session credential that doesn't act for the customer the
     * buyer verified. object.tracking_url (Optional): string. Absolute HTTPS carrier tracking URL.
     * Embedded URL credentials are rejected. Omitted for a checkout session credential that
     * doesn't act for the customer the buyer verified. object.updated_at (Required): string. Last
     * update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Monotonic package version for expected_version checks. Format: uint64.
     * minimum: 1. object.weight (Optional): {@link Weight}. Physical weight of the package. A
     * weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.carrier (Optional): string or null. Carrier transporting the package.
     * previous_attributes.carrier.anyOf[1] (Value): string. Carrier transporting the package.
     * previous_attributes.carrier.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. Creation timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.delivered_at
     * (Optional): string or null. Package delivery timestamp.
     * previous_attributes.delivered_at.anyOf[1] (Value): string. Package delivery timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.delivered_at.anyOf[2] (Value): null. previous_attributes.dimensions
     * (Optional): {@link DimensionsPreviousAttributes} or null. Physical length, width, and height
     * of the package. previous_attributes.dimensions.anyOf[1] (Value): {@link
     * DimensionsPreviousAttributes}. previous_attributes.dimensions.anyOf[2] (Value): null.
     * previous_attributes.expected_delivery_at (Optional): string or null. When the carrier or
     * merchant expects this package to arrive. Null when no estimate is set. Retained after
     * delivery as history. This estimate is separate from the fulfillment's promised shipment
     * window. previous_attributes.expected_delivery_at.anyOf[1] (Value): string. When the carrier
     * or merchant expects this package to arrive. Null when no estimate is set. Retained after
     * delivery as history. This estimate is separate from the fulfillment's promised shipment
     * window. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expected_delivery_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system. Requires external_system. External
     * references are not unique. Use Idempotency-Key for retries.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. Requires external_system. External references are
     * not unique. Use Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.external_system (Optional): string or null. Name of the external system
     * that external_reference_id belongs to. External references are not unique. Use
     * Idempotency-Key for retries. previous_attributes.external_system.anyOf[1] (Value): string.
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. previous_attributes.external_system.anyOf[2]
     * (Value): null. previous_attributes.fulfillment_id (Optional): string or null. Fulfillment
     * whose items are in the package. previous_attributes.fulfillment_id.anyOf[1] (Value): string.
     * Fulfillment whose items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T".
     * previous_attributes.fulfillment_id.anyOf[2] (Value): null. previous_attributes.label_url
     * (Optional): string or null. HTTPS shipping-label URL supplied by your integration. Non-Flint
     * URLs require external_system for provenance. Flint does not host the label file. Omitted for
     * a checkout session credential that doesn't act for the customer the buyer verified.
     * previous_attributes.label_url.anyOf[1] (Value): string. HTTPS shipping-label URL supplied by
     * your integration. Non-Flint URLs require external_system for provenance. Flint does not host
     * the label file. Omitted for a checkout session credential that doesn't act for the customer
     * the buyer verified. previous_attributes.label_url.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Caller-owned key-value
     * metadata associated with the package. previous_attributes.metadata.anyOf[1] (Value): {@link
     * MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order
     * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Order summary returned
     * when the order relationship is expanded. Present only when `expand` includes `order`; `null`
     * when expanded and there is no related order. previous_attributes.order.anyOf[1] (Value):
     * {@link ExpandedOrderSummaryPreviousAttributes}. previous_attributes.order.anyOf[2] (Value):
     * null. previous_attributes.order_id (Optional): string or null. Order whose items are in the
     * package. previous_attributes.order_id.anyOf[1] (Value): string. Order whose items are in the
     * package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2]
     * (Value): null. previous_attributes.package_id (Optional): string or null. Stable identifier
     * of the package. previous_attributes.package_id.anyOf[1] (Value): string. Stable identifier
     * of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R".
     * previous_attributes.package_id.anyOf[2] (Value): null. previous_attributes.return_id
     * (Optional): string or null. Return this package belongs to. Present only on packages of
     * return shipments. previous_attributes.return_id.anyOf[1] (Value): string. Return this
     * package belongs to. Present only on packages of return shipments. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X". previous_attributes.return_id.anyOf[2] (Value): null.
     * previous_attributes.return_line_items (Optional): Array of {@link
     * ReturnHandoffRequirementLineItemPreviousAttributes} or null. Return line quantities
     * allocated to this parcel. Present only on packages of return shipments.
     * previous_attributes.return_line_items.anyOf[1] (Value): Array of {@link
     * ReturnHandoffRequirementLineItemPreviousAttributes}. Return line quantities allocated to
     * this parcel. Present only on packages of return shipments.
     * previous_attributes.return_line_items.anyOf[1][] (Value): {@link
     * ReturnHandoffRequirementLineItemPreviousAttributes}.
     * previous_attributes.return_line_items.anyOf[2] (Value): null.
     * previous_attributes.service_code (Optional): string or null. Carrier service used for the
     * package. previous_attributes.service_code.anyOf[1] (Value): string. Carrier service used for
     * the package. previous_attributes.service_code.anyOf[2] (Value): null.
     * previous_attributes.shipment_id (Optional): string or null. Shipment carrying this package.
     * previous_attributes.shipment_id.anyOf[1] (Value): string. Shipment carrying this package.
     * Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". previous_attributes.shipment_id.anyOf[2] (Value):
     * null. previous_attributes.shipped_at (Optional): string or null. Package handoff timestamp.
     * previous_attributes.shipped_at.anyOf[1] (Value): string. Package handoff timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.shipped_at.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Current package lifecycle
     * state. Package states are the source used to derive shipment status. - `created`: The
     * package record exists but has not been packed or handed off. - `packed`: The package is
     * packed and awaiting carrier handoff. - `shipped`: The package was handed to the carrier. -
     * `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`:
     * The package is on its final delivery route. - `delivered`: The carrier reported successful
     * delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it.
     * Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception
     * is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package
     * was returned toward or to its origin. - `voided`: The package was voided and will not
     * continue through delivery. Value enum: "created", "packed", "shipped", "in_transit",
     * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided".
     * previous_attributes.status.anyOf[1] (Value): string. Current package lifecycle state.
     * Package states are the source used to derive shipment status. - `created`: The package
     * record exists but has not been packed or handed off. - `packed`: The package is packed and
     * awaiting carrier handoff. - `shipped`: The package was handed to the carrier. -
     * `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`:
     * The package is on its final delivery route. - `delivered`: The carrier reported successful
     * delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it.
     * Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception
     * is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package
     * was returned toward or to its origin. - `voided`: The package was voided and will not
     * continue through delivery. Value enum: "created", "packed", "shipped", "in_transit",
     * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.status_reason
     * (Optional): string or null. Additional explanation of the package's current status.
     * previous_attributes.status_reason.anyOf[1] (Value): string. Additional explanation of the
     * package's current status. previous_attributes.status_reason.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts now. mark_in_transit can repeat while in transit to refresh
     * expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
     * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
     * "mark_returned", "mark_shipped", "void". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now. mark_in_transit can repeat
     * while in transit to refresh expected_delivery_at. [] enum: "mark_delivered",
     * "mark_delivery_attempted", "mark_exception", "mark_in_transit", "mark_out_for_delivery",
     * "mark_packed", "mark_returned", "mark_shipped", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum:
     * "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
     * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
     * previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.tracking_number (Optional): string or null. Omitted for a checkout
     * session credential that doesn't act for the customer the buyer verified.
     * previous_attributes.tracking_number.anyOf[1] (Value): string. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.tracking_number.anyOf[2] (Value): null. previous_attributes.tracking_url
     * (Optional): string or null. Absolute HTTPS carrier tracking URL. Embedded URL credentials
     * are rejected. Omitted for a checkout session credential that doesn't act for the customer
     * the buyer verified. previous_attributes.tracking_url.anyOf[1] (Value): string. Absolute
     * HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout
     * session credential that doesn't act for the customer the buyer verified.
     * previous_attributes.tracking_url.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. Last update timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Monotonic package version for expected_version checks.
     * previous_attributes.version.anyOf[1] (Value): integer. Monotonic package version for
     * expected_version checks. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2]
     * (Value): null. previous_attributes.weight (Optional): {@link WeightPreviousAttributes} or
     * null. Physical weight of the package. previous_attributes.weight.anyOf[1] (Value): {@link
     * WeightPreviousAttributes}. previous_attributes.weight.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. carrier
         * (Optional): string. Carrier transporting the package. created_at (Required): string.
         * Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". delivered_at
         * (Optional): string. Package delivery timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". dimensions (Optional): {@link Dimensions}. Physical length,
         * width, and height of the package. Package or item dimensions as `length`, `width`, and
         * `height` in the given `unit`. expected_delivery_at (Optional): string or null. When the
         * carrier or merchant expects this package to arrive. Null when no estimate is set.
         * Retained after delivery as history. This estimate is separate from the fulfillment's
         * promised shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. Requires external_system. External references are not unique. Use
         * Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842". external_system
         * (Optional): string. Name of the external system that external_reference_id belongs to.
         * External references are not unique. Use Idempotency-Key for retries. fulfillment_id
         * (Required): string. Fulfillment whose items are in the package. Example:
         * "ful_01KEZF7C00F24WVSTTWR1FQX5T". label_url (Optional): string. HTTPS shipping-label URL
         * supplied by your integration. Non-Flint URLs require external_system for provenance.
         * Flint does not host the label file. Omitted for a checkout session credential that
         * doesn't act for the customer the buyer verified. metadata (Optional): {@link
         * MetadataMap}. Caller-owned key-value metadata associated with the package. Caller-owned
         * key-value data stored on a resource. Keys starting with flint_ are reserved for Flint
         * and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput;
         * maps written before those limits may not satisfy them. order (Optional): {@link
         * ExpandedOrderSummary} or null. Order summary returned when the order relationship is
         * expanded. Present only when `expand` includes `order`; `null` when expanded and there is
         * no related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's
         * summary fields, including status, payment and refund status, and pricing and settlement
         * amounts, returned when the order is expanded. order.anyOf[2] (Value): null. order_id
         * (Required): string. Order whose items are in the package. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". package_id (Required): string. Stable identifier of
         * the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". return_id (Optional): string.
         * Return this package belongs to. Present only on packages of return shipments. Example:
         * "ret_01KEZF7C00PG93650ZKVQNGF7X". return_line_items (Optional): Array of {@link
         * ReturnHandoffRequirementLineItem}. Return line quantities allocated to this parcel.
         * Present only on packages of return shipments. return_line_items[] (Value): {@link
         * ReturnHandoffRequirementLineItem}. A return line and the quantity placed in a return
         * shipment or package. service_code (Optional): string. Carrier service used for the
         * package. shipment_id (Required): string. Shipment carrying this package. Example:
         * "shp_01KEZF7C00Q2AFXWXHMCDR3F68". shipped_at (Optional): string. Package handoff
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". status (Required):
         * string. Current package lifecycle state. Package states are the source used to derive
         * shipment status. - `created`: The package record exists but has not been packed or
         * handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`:
         * The package was handed to the carrier. - `in_transit`: The carrier is moving the package
         * through its network. - `out_for_delivery`: The package is on its final delivery route. -
         * `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The
         * carrier attempted delivery but did not complete it. Follow the carrier instructions
         * before retrying delivery. - `exception`: A carrier exception is blocking normal
         * progress. Resolve the carrier-reported issue. - `returned`: The package was returned
         * toward or to its origin. - `voided`: The package was voided and will not continue
         * through delivery. Value enum: "created", "packed", "shipped", "in_transit",
         * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned",
         * "voided". status_reason (Optional): string. Additional explanation of the package's
         * current status. supported_actions (Required): Array of string. Lifecycle actions Flint
         * accepts now. mark_in_transit can repeat while in transit to refresh
         * expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
         * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
         * "mark_returned", "mark_shipped", "void". supported_actions[] (Value): string. Value
         * enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
         * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
         * tracking_number (Optional): string. Omitted for a checkout session credential that
         * doesn't act for the customer the buyer verified. tracking_url (Optional): string.
         * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for
         * a checkout session credential that doesn't act for the customer the buyer verified.
         * updated_at (Required): string. Last update timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Monotonic package version for
         * expected_version checks. Format: uint64. minimum: 1. weight (Optional): {@link Weight}.
         * Physical weight of the package. A weight value in grams, kilograms, ounces, or pounds,
         * used in delivery profile configuration.
         */
        "object": {
            /** Carrier transporting the package. */
            "carrier"?: string;
            /** Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /** Package delivery timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "delivered_at"?: string;
            /**
             * Physical length, width, and height of the package. Package or item dimensions as
             * `length`, `width`, and `height` in the given `unit`.
             */
            "dimensions"?: Dimensions;
            /**
             * When the carrier or merchant expects this package to arrive. Null when no estimate
             * is set. Retained after delivery as history. This estimate is separate from the
             * fulfillment's promised shipment window. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expected_delivery_at"?: string | null;
            /**
             * Caller-owned identifier for this resource in an external system. Requires
             * external_system. External references are not unique. Use Idempotency-Key for
             * retries. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Name of the external system that external_reference_id belongs to. External
             * references are not unique. Use Idempotency-Key for retries.
             */
            "external_system"?: string;
            /**
             * Fulfillment whose items are in the package. Example:
             * "ful_01KEZF7C00F24WVSTTWR1FQX5T".
             */
            "fulfillment_id": string;
            /**
             * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
             * external_system for provenance. Flint does not host the label file. Omitted for a
             * checkout session credential that doesn't act for the customer the buyer verified.
             */
            "label_url"?: string;
            /**
             * Caller-owned key-value metadata associated with the package. Caller-owned key-value
             * data stored on a resource. Keys starting with flint_ are reserved for Flint and are
             * not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps
             * written before those limits may not satisfy them.
             */
            "metadata"?: MetadataMap;
            /**
             * Order summary returned when the order relationship is expanded. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields, including
             * status, payment and refund status, and pricing and settlement amounts, returned when
             * the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /** Order whose items are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". */
            "package_id": string;
            /**
             * Return this package belongs to. Present only on packages of return shipments.
             * Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
             */
            "return_id"?: string;
            /**
             * Return line quantities allocated to this parcel. Present only on packages of return
             * shipments. [] (Value): {@link ReturnHandoffRequirementLineItem}. A return line and
             * the quantity placed in a return shipment or package.
             */
            "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
            /** Carrier service used for the package. */
            "service_code"?: string;
            /** Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". */
            "shipment_id": string;
            /** Package handoff timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "shipped_at"?: string;
            /**
             * Current package lifecycle state. Package states are the source used to derive
             * shipment status. - `created`: The package record exists but has not been packed or
             * handed off. - `packed`: The package is packed and awaiting carrier handoff. -
             * `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is
             * moving the package through its network. - `out_for_delivery`: The package is on its
             * final delivery route. - `delivered`: The carrier reported successful delivery. -
             * `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow
             * the carrier instructions before retrying delivery. - `exception`: A carrier
             * exception is blocking normal progress. Resolve the carrier-reported issue. -
             * `returned`: The package was returned toward or to its origin. - `voided`: The
             * package was voided and will not continue through delivery. Value enum: "created",
             * "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
             * "delivery_attempted", "exception", "returned", "voided".
             */
            "status": "created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {});
            /** Additional explanation of the package's current status. */
            "status_reason"?: string;
            /**
             * Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to
             * refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
             * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
             * "mark_returned", "mark_shipped", "void". [] (Value): string. Value enum:
             * "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
             * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
             */
            "supported_actions": Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>;
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified.
             */
            "tracking_number"?: string;
            /**
             * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted
             * for a checkout session credential that doesn't act for the customer the buyer
             * verified.
             */
            "tracking_url"?: string;
            /** Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Monotonic package version for expected_version checks. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * Physical weight of the package. A weight value in grams, kilograms, ounces, or
             * pounds, used in delivery profile configuration.
             */
            "weight"?: Weight;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. carrier (Optional): string or null. Carrier
         * transporting the package. carrier.anyOf[1] (Value): string. Carrier transporting the
         * package. carrier.anyOf[2] (Value): null. created_at (Optional): string or null. Creation
         * timestamp. created_at.anyOf[1] (Value): string. Creation timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. delivered_at
         * (Optional): string or null. Package delivery timestamp. delivered_at.anyOf[1] (Value):
         * string. Package delivery timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * delivered_at.anyOf[2] (Value): null. dimensions (Optional): {@link
         * DimensionsPreviousAttributes} or null. Physical length, width, and height of the
         * package. dimensions.anyOf[1] (Value): {@link DimensionsPreviousAttributes}.
         * dimensions.anyOf[2] (Value): null. expected_delivery_at (Optional): string or null. When
         * the carrier or merchant expects this package to arrive. Null when no estimate is set.
         * Retained after delivery as history. This estimate is separate from the fulfillment's
         * promised shipment window. expected_delivery_at.anyOf[1] (Value): string. When the
         * carrier or merchant expects this package to arrive. Null when no estimate is set.
         * Retained after delivery as history. This estimate is separate from the fulfillment's
         * promised shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expected_delivery_at.anyOf[2] (Value): null. external_reference_id (Optional): string or
         * null. Caller-owned identifier for this resource in an external system. Requires
         * external_system. External references are not unique. Use Idempotency-Key for retries.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. Requires external_system. External references are not
         * unique. Use Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. external_system (Optional): string or
         * null. Name of the external system that external_reference_id belongs to. External
         * references are not unique. Use Idempotency-Key for retries. external_system.anyOf[1]
         * (Value): string. Name of the external system that external_reference_id belongs to.
         * External references are not unique. Use Idempotency-Key for retries.
         * external_system.anyOf[2] (Value): null. fulfillment_id (Optional): string or null.
         * Fulfillment whose items are in the package. fulfillment_id.anyOf[1] (Value): string.
         * Fulfillment whose items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T".
         * fulfillment_id.anyOf[2] (Value): null. label_url (Optional): string or null. HTTPS
         * shipping-label URL supplied by your integration. Non-Flint URLs require external_system
         * for provenance. Flint does not host the label file. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified. label_url.anyOf[1]
         * (Value): string. HTTPS shipping-label URL supplied by your integration. Non-Flint URLs
         * require external_system for provenance. Flint does not host the label file. Omitted for
         * a checkout session credential that doesn't act for the customer the buyer verified.
         * label_url.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap} or null.
         * Caller-owned key-value metadata associated with the package. metadata.anyOf[1] (Value):
         * {@link MetadataMap}. metadata.anyOf[2] (Value): null. order (Optional): {@link
         * ExpandedOrderSummaryPreviousAttributes} or null. Order summary returned when the order
         * relationship is expanded. Present only when `expand` includes `order`; `null` when
         * expanded and there is no related order. order.anyOf[1] (Value): {@link
         * ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. Order whose items are in the package. order_id.anyOf[1]
         * (Value): string. Order whose items are in the package. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. package_id
         * (Optional): string or null. Stable identifier of the package. package_id.anyOf[1]
         * (Value): string. Stable identifier of the package. Example:
         * "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". package_id.anyOf[2] (Value): null. return_id
         * (Optional): string or null. Return this package belongs to. Present only on packages of
         * return shipments. return_id.anyOf[1] (Value): string. Return this package belongs to.
         * Present only on packages of return shipments. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
         * return_id.anyOf[2] (Value): null. return_line_items (Optional): Array of {@link
         * ReturnHandoffRequirementLineItemPreviousAttributes} or null. Return line quantities
         * allocated to this parcel. Present only on packages of return shipments.
         * return_line_items.anyOf[1] (Value): Array of {@link
         * ReturnHandoffRequirementLineItemPreviousAttributes}. Return line quantities allocated to
         * this parcel. Present only on packages of return shipments. return_line_items.anyOf[1][]
         * (Value): {@link ReturnHandoffRequirementLineItemPreviousAttributes}.
         * return_line_items.anyOf[2] (Value): null. service_code (Optional): string or null.
         * Carrier service used for the package. service_code.anyOf[1] (Value): string. Carrier
         * service used for the package. service_code.anyOf[2] (Value): null. shipment_id
         * (Optional): string or null. Shipment carrying this package. shipment_id.anyOf[1]
         * (Value): string. Shipment carrying this package. Example:
         * "shp_01KEZF7C00Q2AFXWXHMCDR3F68". shipment_id.anyOf[2] (Value): null. shipped_at
         * (Optional): string or null. Package handoff timestamp. shipped_at.anyOf[1] (Value):
         * string. Package handoff timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * shipped_at.anyOf[2] (Value): null. status (Optional): string or null. Current package
         * lifecycle state. Package states are the source used to derive shipment status. -
         * `created`: The package record exists but has not been packed or handed off. - `packed`:
         * The package is packed and awaiting carrier handoff. - `shipped`: The package was handed
         * to the carrier. - `in_transit`: The carrier is moving the package through its network. -
         * `out_for_delivery`: The package is on its final delivery route. - `delivered`: The
         * carrier reported successful delivery. - `delivery_attempted`: The carrier attempted
         * delivery but did not complete it. Follow the carrier instructions before retrying
         * delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the
         * carrier-reported issue. - `returned`: The package was returned toward or to its origin.
         * - `voided`: The package was voided and will not continue through delivery. Value enum:
         * "created", "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
         * "delivery_attempted", "exception", "returned", "voided". status.anyOf[1] (Value):
         * string. Current package lifecycle state. Package states are the source used to derive
         * shipment status. - `created`: The package record exists but has not been packed or
         * handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`:
         * The package was handed to the carrier. - `in_transit`: The carrier is moving the package
         * through its network. - `out_for_delivery`: The package is on its final delivery route. -
         * `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The
         * carrier attempted delivery but did not complete it. Follow the carrier instructions
         * before retrying delivery. - `exception`: A carrier exception is blocking normal
         * progress. Resolve the carrier-reported issue. - `returned`: The package was returned
         * toward or to its origin. - `voided`: The package was voided and will not continue
         * through delivery. Value enum: "created", "packed", "shipped", "in_transit",
         * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned",
         * "voided". status.anyOf[2] (Value): null. status_reason (Optional): string or null.
         * Additional explanation of the package's current status. status_reason.anyOf[1] (Value):
         * string. Additional explanation of the package's current status. status_reason.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Lifecycle actions
         * Flint accepts now. mark_in_transit can repeat while in transit to refresh
         * expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
         * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
         * "mark_returned", "mark_shipped", "void". supported_actions.anyOf[1] (Value): Array of
         * string. Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit
         * to refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
         * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
         * "mark_returned", "mark_shipped", "void". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "mark_delivered", "mark_delivery_attempted", "mark_exception",
         * "mark_in_transit", "mark_out_for_delivery", "mark_packed", "mark_returned",
         * "mark_shipped", "void". supported_actions.anyOf[2] (Value): null. tracking_number
         * (Optional): string or null. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. tracking_number.anyOf[1] (Value): string. Omitted
         * for a checkout session credential that doesn't act for the customer the buyer verified.
         * tracking_number.anyOf[2] (Value): null. tracking_url (Optional): string or null.
         * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for
         * a checkout session credential that doesn't act for the customer the buyer verified.
         * tracking_url.anyOf[1] (Value): string. Absolute HTTPS carrier tracking URL. Embedded URL
         * credentials are rejected. Omitted for a checkout session credential that doesn't act for
         * the customer the buyer verified. tracking_url.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. Last update timestamp. updated_at.anyOf[1] (Value): string.
         * Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null. Monotonic
         * package version for expected_version checks. version.anyOf[1] (Value): integer.
         * Monotonic package version for expected_version checks. Format: uint64. minimum: 1.
         * version.anyOf[2] (Value): null. weight (Optional): {@link WeightPreviousAttributes} or
         * null. Physical weight of the package. weight.anyOf[1] (Value): {@link
         * WeightPreviousAttributes}. weight.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Carrier transporting the package. anyOf[1] (Value): string. Carrier transporting the
             * package. anyOf[2] (Value): null.
             */
            "carrier"?: ((string) | (null));
            /**
             * Creation timestamp. anyOf[1] (Value): string. Creation timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Package delivery timestamp. anyOf[1] (Value): string. Package delivery timestamp.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "delivered_at"?: ((string) | (null));
            /**
             * Physical length, width, and height of the package. anyOf[1] (Value): {@link
             * DimensionsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "dimensions"?: ((DimensionsPreviousAttributes) | (null));
            /**
             * When the carrier or merchant expects this package to arrive. Null when no estimate
             * is set. Retained after delivery as history. This estimate is separate from the
             * fulfillment's promised shipment window. anyOf[1] (Value): string. When the carrier
             * or merchant expects this package to arrive. Null when no estimate is set. Retained
             * after delivery as history. This estimate is separate from the fulfillment's promised
             * shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expected_delivery_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. Requires
             * external_system. External references are not unique. Use Idempotency-Key for
             * retries. anyOf[1] (Value): string. Caller-owned identifier for this resource in an
             * external system. Requires external_system. External references are not unique. Use
             * Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842". anyOf[2]
             * (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Name of the external system that external_reference_id belongs to. External
             * references are not unique. Use Idempotency-Key for retries. anyOf[1] (Value):
             * string. Name of the external system that external_reference_id belongs to. External
             * references are not unique. Use Idempotency-Key for retries. anyOf[2] (Value): null.
             */
            "external_system"?: ((string) | (null));
            /**
             * Fulfillment whose items are in the package. anyOf[1] (Value): string. Fulfillment
             * whose items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". anyOf[2]
             * (Value): null.
             */
            "fulfillment_id"?: ((string) | (null));
            /**
             * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
             * external_system for provenance. Flint does not host the label file. Omitted for a
             * checkout session credential that doesn't act for the customer the buyer verified.
             * anyOf[1] (Value): string. HTTPS shipping-label URL supplied by your integration.
             * Non-Flint URLs require external_system for provenance. Flint does not host the label
             * file. Omitted for a checkout session credential that doesn't act for the customer
             * the buyer verified. anyOf[2] (Value): null.
             */
            "label_url"?: ((string) | (null));
            /**
             * Caller-owned key-value metadata associated with the package. anyOf[1] (Value):
             * {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Order summary returned when the order relationship is expanded. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * Order whose items are in the package. anyOf[1] (Value): string. Order whose items
             * are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value):
             * null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Stable identifier of the package. anyOf[1] (Value): string. Stable identifier of the
             * package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". anyOf[2] (Value): null.
             */
            "package_id"?: ((string) | (null));
            /**
             * Return this package belongs to. Present only on packages of return shipments.
             * anyOf[1] (Value): string. Return this package belongs to. Present only on packages
             * of return shipments. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". anyOf[2] (Value):
             * null.
             */
            "return_id"?: ((string) | (null));
            /**
             * Return line quantities allocated to this parcel. Present only on packages of return
             * shipments. anyOf[1] (Value): Array of {@link
             * ReturnHandoffRequirementLineItemPreviousAttributes}. Return line quantities
             * allocated to this parcel. Present only on packages of return shipments. anyOf[1][]
             * (Value): {@link ReturnHandoffRequirementLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "return_line_items"?: ((Array<ReturnHandoffRequirementLineItemPreviousAttributes>) | (null));
            /**
             * Carrier service used for the package. anyOf[1] (Value): string. Carrier service used
             * for the package. anyOf[2] (Value): null.
             */
            "service_code"?: ((string) | (null));
            /**
             * Shipment carrying this package. anyOf[1] (Value): string. Shipment carrying this
             * package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". anyOf[2] (Value): null.
             */
            "shipment_id"?: ((string) | (null));
            /**
             * Package handoff timestamp. anyOf[1] (Value): string. Package handoff timestamp.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "shipped_at"?: ((string) | (null));
            /**
             * Current package lifecycle state. Package states are the source used to derive
             * shipment status. - `created`: The package record exists but has not been packed or
             * handed off. - `packed`: The package is packed and awaiting carrier handoff. -
             * `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is
             * moving the package through its network. - `out_for_delivery`: The package is on its
             * final delivery route. - `delivered`: The carrier reported successful delivery. -
             * `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow
             * the carrier instructions before retrying delivery. - `exception`: A carrier
             * exception is blocking normal progress. Resolve the carrier-reported issue. -
             * `returned`: The package was returned toward or to its origin. - `voided`: The
             * package was voided and will not continue through delivery. Value enum: "created",
             * "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
             * "delivery_attempted", "exception", "returned", "voided". anyOf[1] (Value): string.
             * Current package lifecycle state. Package states are the source used to derive
             * shipment status. - `created`: The package record exists but has not been packed or
             * handed off. - `packed`: The package is packed and awaiting carrier handoff. -
             * `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is
             * moving the package through its network. - `out_for_delivery`: The package is on its
             * final delivery route. - `delivered`: The carrier reported successful delivery. -
             * `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow
             * the carrier instructions before retrying delivery. - `exception`: A carrier
             * exception is blocking normal progress. Resolve the carrier-reported issue. -
             * `returned`: The package was returned toward or to its origin. - `voided`: The
             * package was voided and will not continue through delivery. Value enum: "created",
             * "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
             * "delivery_attempted", "exception", "returned", "voided". anyOf[2] (Value): null.
             */
            "status"?: (("created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {}))
                | (null));
            /**
             * Additional explanation of the package's current status. anyOf[1] (Value): string.
             * Additional explanation of the package's current status. anyOf[2] (Value): null.
             */
            "status_reason"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to
             * refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
             * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
             * "mark_returned", "mark_shipped", "void". anyOf[1] (Value): Array of string.
             * Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to
             * refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
             * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
             * "mark_returned", "mark_shipped", "void". anyOf[1][] (Value): string. Value enum:
             * "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
             * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>)
                | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): string. Omitted for a checkout session credential
             * that doesn't act for the customer the buyer verified. anyOf[2] (Value): null.
             */
            "tracking_number"?: ((string) | (null));
            /**
             * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted
             * for a checkout session credential that doesn't act for the customer the buyer
             * verified. anyOf[1] (Value): string. Absolute HTTPS carrier tracking URL. Embedded
             * URL credentials are rejected. Omitted for a checkout session credential that doesn't
             * act for the customer the buyer verified. anyOf[2] (Value): null.
             */
            "tracking_url"?: ((string) | (null));
            /**
             * Last update timestamp. anyOf[1] (Value): string. Last update timestamp. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Monotonic package version for expected_version checks. anyOf[1] (Value): integer.
             * Monotonic package version for expected_version checks. Format: uint64. minimum: 1.
             * anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * Physical weight of the package. anyOf[1] (Value): {@link WeightPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "weight"?: ((WeightPreviousAttributes) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "package.updated". */
    "event_type"?: "package.updated";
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
 * The `package.updated` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type PackageUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.carrier (Optional): string. Carrier transporting the package.
     * object.created_at (Required): string. Creation timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.delivered_at (Optional): string. Package delivery timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.dimensions (Optional): {@link
     * Dimensions}. Physical length, width, and height of the package. Package or item dimensions
     * as `length`, `width`, and `height` in the given `unit`. object.expected_delivery_at
     * (Optional): string or null. When the carrier or merchant expects this package to arrive.
     * Null when no estimate is set. Retained after delivery as history. This estimate is separate
     * from the fulfillment's promised shipment window. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.external_reference_id (Optional): string. Caller-owned
     * identifier for this resource in an external system. Requires external_system. External
     * references are not unique. Use Idempotency-Key for retries. maxLength: 255. Example:
     * "warehouse-1842". object.external_system (Optional): string. Name of the external system
     * that external_reference_id belongs to. External references are not unique. Use
     * Idempotency-Key for retries. object.fulfillment_id (Required): string. Fulfillment whose
     * items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". object.label_url
     * (Optional): string. HTTPS shipping-label URL supplied by your integration. Non-Flint URLs
     * require external_system for provenance. Flint does not host the label file. Omitted for a
     * checkout session credential that doesn't act for the customer the buyer verified.
     * object.metadata (Optional): {@link MetadataMap}. Caller-owned key-value metadata associated
     * with the package. Caller-owned key-value data stored on a resource. Keys starting with
     * flint_ are reserved for Flint and are not returned. Writes follow the limits on
     * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * object.order (Optional): {@link ExpandedOrderSummary} or null. Order summary returned when
     * the order relationship is expanded. Present only when `expand` includes `order`; `null` when
     * expanded and there is no related order. object.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummary}. An order's summary fields, including status, payment and refund
     * status, and pricing and settlement amounts, returned when the order is expanded.
     * object.order.anyOf[2] (Value): null. object.order_id (Required): string. Order whose items
     * are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.package_id (Required):
     * string. Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R".
     * object.return_id (Optional): string. Return this package belongs to. Present only on
     * packages of return shipments. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     * object.return_line_items (Optional): Array of {@link ReturnHandoffRequirementLineItem}.
     * Return line quantities allocated to this parcel. Present only on packages of return
     * shipments. object.return_line_items[] (Value): {@link ReturnHandoffRequirementLineItem}. A
     * return line and the quantity placed in a return shipment or package. object.service_code
     * (Optional): string. Carrier service used for the package. object.shipment_id (Required):
     * string. Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68".
     * object.shipped_at (Optional): string. Package handoff timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. Current package lifecycle state.
     * Package states are the source used to derive shipment status. - `created`: The package
     * record exists but has not been packed or handed off. - `packed`: The package is packed and
     * awaiting carrier handoff. - `shipped`: The package was handed to the carrier. -
     * `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`:
     * The package is on its final delivery route. - `delivered`: The carrier reported successful
     * delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it.
     * Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception
     * is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package
     * was returned toward or to its origin. - `voided`: The package was voided and will not
     * continue through delivery. Value enum: "created", "packed", "shipped", "in_transit",
     * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided".
     * object.status_reason (Optional): string. Additional explanation of the package's current
     * status. object.supported_actions (Required): Array of string. Lifecycle actions Flint
     * accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. []
     * enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
     * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
     * object.supported_actions[] (Value): string. Value enum: "mark_delivered",
     * "mark_delivery_attempted", "mark_exception", "mark_in_transit", "mark_out_for_delivery",
     * "mark_packed", "mark_returned", "mark_shipped", "void". object.tracking_number (Optional):
     * string. Omitted for a checkout session credential that doesn't act for the customer the
     * buyer verified. object.tracking_url (Optional): string. Absolute HTTPS carrier tracking URL.
     * Embedded URL credentials are rejected. Omitted for a checkout session credential that
     * doesn't act for the customer the buyer verified. object.updated_at (Required): string. Last
     * update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version
     * (Required): integer. Monotonic package version for expected_version checks. Format: uint64.
     * minimum: 1. object.weight (Optional): {@link Weight}. Physical weight of the package. A
     * weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.carrier (Optional): string or null. Carrier transporting the package.
     * previous_attributes.carrier.anyOf[1] (Value): string. Carrier transporting the package.
     * previous_attributes.carrier.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. Creation timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.delivered_at
     * (Optional): string or null. Package delivery timestamp.
     * previous_attributes.delivered_at.anyOf[1] (Value): string. Package delivery timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.delivered_at.anyOf[2] (Value): null. previous_attributes.dimensions
     * (Optional): {@link DimensionsPreviousAttributes} or null. Physical length, width, and height
     * of the package. previous_attributes.dimensions.anyOf[1] (Value): {@link
     * DimensionsPreviousAttributes}. previous_attributes.dimensions.anyOf[2] (Value): null.
     * previous_attributes.expected_delivery_at (Optional): string or null. When the carrier or
     * merchant expects this package to arrive. Null when no estimate is set. Retained after
     * delivery as history. This estimate is separate from the fulfillment's promised shipment
     * window. previous_attributes.expected_delivery_at.anyOf[1] (Value): string. When the carrier
     * or merchant expects this package to arrive. Null when no estimate is set. Retained after
     * delivery as history. This estimate is separate from the fulfillment's promised shipment
     * window. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expected_delivery_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system. Requires external_system. External
     * references are not unique. Use Idempotency-Key for retries.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. Requires external_system. External references are
     * not unique. Use Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.external_system (Optional): string or null. Name of the external system
     * that external_reference_id belongs to. External references are not unique. Use
     * Idempotency-Key for retries. previous_attributes.external_system.anyOf[1] (Value): string.
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. previous_attributes.external_system.anyOf[2]
     * (Value): null. previous_attributes.fulfillment_id (Optional): string or null. Fulfillment
     * whose items are in the package. previous_attributes.fulfillment_id.anyOf[1] (Value): string.
     * Fulfillment whose items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T".
     * previous_attributes.fulfillment_id.anyOf[2] (Value): null. previous_attributes.label_url
     * (Optional): string or null. HTTPS shipping-label URL supplied by your integration. Non-Flint
     * URLs require external_system for provenance. Flint does not host the label file. Omitted for
     * a checkout session credential that doesn't act for the customer the buyer verified.
     * previous_attributes.label_url.anyOf[1] (Value): string. HTTPS shipping-label URL supplied by
     * your integration. Non-Flint URLs require external_system for provenance. Flint does not host
     * the label file. Omitted for a checkout session credential that doesn't act for the customer
     * the buyer verified. previous_attributes.label_url.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Caller-owned key-value
     * metadata associated with the package. previous_attributes.metadata.anyOf[1] (Value): {@link
     * MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order
     * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Order summary returned
     * when the order relationship is expanded. Present only when `expand` includes `order`; `null`
     * when expanded and there is no related order. previous_attributes.order.anyOf[1] (Value):
     * {@link ExpandedOrderSummaryPreviousAttributes}. previous_attributes.order.anyOf[2] (Value):
     * null. previous_attributes.order_id (Optional): string or null. Order whose items are in the
     * package. previous_attributes.order_id.anyOf[1] (Value): string. Order whose items are in the
     * package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2]
     * (Value): null. previous_attributes.package_id (Optional): string or null. Stable identifier
     * of the package. previous_attributes.package_id.anyOf[1] (Value): string. Stable identifier
     * of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R".
     * previous_attributes.package_id.anyOf[2] (Value): null. previous_attributes.return_id
     * (Optional): string or null. Return this package belongs to. Present only on packages of
     * return shipments. previous_attributes.return_id.anyOf[1] (Value): string. Return this
     * package belongs to. Present only on packages of return shipments. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X". previous_attributes.return_id.anyOf[2] (Value): null.
     * previous_attributes.return_line_items (Optional): Array of {@link
     * ReturnHandoffRequirementLineItemPreviousAttributes} or null. Return line quantities
     * allocated to this parcel. Present only on packages of return shipments.
     * previous_attributes.return_line_items.anyOf[1] (Value): Array of {@link
     * ReturnHandoffRequirementLineItemPreviousAttributes}. Return line quantities allocated to
     * this parcel. Present only on packages of return shipments.
     * previous_attributes.return_line_items.anyOf[1][] (Value): {@link
     * ReturnHandoffRequirementLineItemPreviousAttributes}.
     * previous_attributes.return_line_items.anyOf[2] (Value): null.
     * previous_attributes.service_code (Optional): string or null. Carrier service used for the
     * package. previous_attributes.service_code.anyOf[1] (Value): string. Carrier service used for
     * the package. previous_attributes.service_code.anyOf[2] (Value): null.
     * previous_attributes.shipment_id (Optional): string or null. Shipment carrying this package.
     * previous_attributes.shipment_id.anyOf[1] (Value): string. Shipment carrying this package.
     * Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". previous_attributes.shipment_id.anyOf[2] (Value):
     * null. previous_attributes.shipped_at (Optional): string or null. Package handoff timestamp.
     * previous_attributes.shipped_at.anyOf[1] (Value): string. Package handoff timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.shipped_at.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Current package lifecycle
     * state. Package states are the source used to derive shipment status. - `created`: The
     * package record exists but has not been packed or handed off. - `packed`: The package is
     * packed and awaiting carrier handoff. - `shipped`: The package was handed to the carrier. -
     * `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`:
     * The package is on its final delivery route. - `delivered`: The carrier reported successful
     * delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it.
     * Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception
     * is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package
     * was returned toward or to its origin. - `voided`: The package was voided and will not
     * continue through delivery. Value enum: "created", "packed", "shipped", "in_transit",
     * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided".
     * previous_attributes.status.anyOf[1] (Value): string. Current package lifecycle state.
     * Package states are the source used to derive shipment status. - `created`: The package
     * record exists but has not been packed or handed off. - `packed`: The package is packed and
     * awaiting carrier handoff. - `shipped`: The package was handed to the carrier. -
     * `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`:
     * The package is on its final delivery route. - `delivered`: The carrier reported successful
     * delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it.
     * Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception
     * is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package
     * was returned toward or to its origin. - `voided`: The package was voided and will not
     * continue through delivery. Value enum: "created", "packed", "shipped", "in_transit",
     * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.status_reason
     * (Optional): string or null. Additional explanation of the package's current status.
     * previous_attributes.status_reason.anyOf[1] (Value): string. Additional explanation of the
     * package's current status. previous_attributes.status_reason.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts now. mark_in_transit can repeat while in transit to refresh
     * expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
     * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
     * "mark_returned", "mark_shipped", "void". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now. mark_in_transit can repeat
     * while in transit to refresh expected_delivery_at. [] enum: "mark_delivered",
     * "mark_delivery_attempted", "mark_exception", "mark_in_transit", "mark_out_for_delivery",
     * "mark_packed", "mark_returned", "mark_shipped", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum:
     * "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
     * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
     * previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.tracking_number (Optional): string or null. Omitted for a checkout
     * session credential that doesn't act for the customer the buyer verified.
     * previous_attributes.tracking_number.anyOf[1] (Value): string. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.tracking_number.anyOf[2] (Value): null. previous_attributes.tracking_url
     * (Optional): string or null. Absolute HTTPS carrier tracking URL. Embedded URL credentials
     * are rejected. Omitted for a checkout session credential that doesn't act for the customer
     * the buyer verified. previous_attributes.tracking_url.anyOf[1] (Value): string. Absolute
     * HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout
     * session credential that doesn't act for the customer the buyer verified.
     * previous_attributes.tracking_url.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. Last update timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Monotonic package version for expected_version checks.
     * previous_attributes.version.anyOf[1] (Value): integer. Monotonic package version for
     * expected_version checks. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2]
     * (Value): null. previous_attributes.weight (Optional): {@link WeightPreviousAttributes} or
     * null. Physical weight of the package. previous_attributes.weight.anyOf[1] (Value): {@link
     * WeightPreviousAttributes}. previous_attributes.weight.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. carrier
         * (Optional): string. Carrier transporting the package. created_at (Required): string.
         * Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". delivered_at
         * (Optional): string. Package delivery timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". dimensions (Optional): {@link Dimensions}. Physical length,
         * width, and height of the package. Package or item dimensions as `length`, `width`, and
         * `height` in the given `unit`. expected_delivery_at (Optional): string or null. When the
         * carrier or merchant expects this package to arrive. Null when no estimate is set.
         * Retained after delivery as history. This estimate is separate from the fulfillment's
         * promised shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. Requires external_system. External references are not unique. Use
         * Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842". external_system
         * (Optional): string. Name of the external system that external_reference_id belongs to.
         * External references are not unique. Use Idempotency-Key for retries. fulfillment_id
         * (Required): string. Fulfillment whose items are in the package. Example:
         * "ful_01KEZF7C00F24WVSTTWR1FQX5T". label_url (Optional): string. HTTPS shipping-label URL
         * supplied by your integration. Non-Flint URLs require external_system for provenance.
         * Flint does not host the label file. Omitted for a checkout session credential that
         * doesn't act for the customer the buyer verified. metadata (Optional): {@link
         * MetadataMap}. Caller-owned key-value metadata associated with the package. Caller-owned
         * key-value data stored on a resource. Keys starting with flint_ are reserved for Flint
         * and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput;
         * maps written before those limits may not satisfy them. order (Optional): {@link
         * ExpandedOrderSummary} or null. Order summary returned when the order relationship is
         * expanded. Present only when `expand` includes `order`; `null` when expanded and there is
         * no related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's
         * summary fields, including status, payment and refund status, and pricing and settlement
         * amounts, returned when the order is expanded. order.anyOf[2] (Value): null. order_id
         * (Required): string. Order whose items are in the package. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". package_id (Required): string. Stable identifier of
         * the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". return_id (Optional): string.
         * Return this package belongs to. Present only on packages of return shipments. Example:
         * "ret_01KEZF7C00PG93650ZKVQNGF7X". return_line_items (Optional): Array of {@link
         * ReturnHandoffRequirementLineItem}. Return line quantities allocated to this parcel.
         * Present only on packages of return shipments. return_line_items[] (Value): {@link
         * ReturnHandoffRequirementLineItem}. A return line and the quantity placed in a return
         * shipment or package. service_code (Optional): string. Carrier service used for the
         * package. shipment_id (Required): string. Shipment carrying this package. Example:
         * "shp_01KEZF7C00Q2AFXWXHMCDR3F68". shipped_at (Optional): string. Package handoff
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". status (Required):
         * string. Current package lifecycle state. Package states are the source used to derive
         * shipment status. - `created`: The package record exists but has not been packed or
         * handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`:
         * The package was handed to the carrier. - `in_transit`: The carrier is moving the package
         * through its network. - `out_for_delivery`: The package is on its final delivery route. -
         * `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The
         * carrier attempted delivery but did not complete it. Follow the carrier instructions
         * before retrying delivery. - `exception`: A carrier exception is blocking normal
         * progress. Resolve the carrier-reported issue. - `returned`: The package was returned
         * toward or to its origin. - `voided`: The package was voided and will not continue
         * through delivery. Value enum: "created", "packed", "shipped", "in_transit",
         * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned",
         * "voided". status_reason (Optional): string. Additional explanation of the package's
         * current status. supported_actions (Required): Array of string. Lifecycle actions Flint
         * accepts now. mark_in_transit can repeat while in transit to refresh
         * expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
         * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
         * "mark_returned", "mark_shipped", "void". supported_actions[] (Value): string. Value
         * enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
         * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
         * tracking_number (Optional): string. Omitted for a checkout session credential that
         * doesn't act for the customer the buyer verified. tracking_url (Optional): string.
         * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for
         * a checkout session credential that doesn't act for the customer the buyer verified.
         * updated_at (Required): string. Last update timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Monotonic package version for
         * expected_version checks. Format: uint64. minimum: 1. weight (Optional): {@link Weight}.
         * Physical weight of the package. A weight value in grams, kilograms, ounces, or pounds,
         * used in delivery profile configuration.
         */
        "object": {
            /** Carrier transporting the package. */
            "carrier"?: string;
            /** Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /** Package delivery timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "delivered_at"?: string;
            /**
             * Physical length, width, and height of the package. Package or item dimensions as
             * `length`, `width`, and `height` in the given `unit`.
             */
            "dimensions"?: Dimensions;
            /**
             * When the carrier or merchant expects this package to arrive. Null when no estimate
             * is set. Retained after delivery as history. This estimate is separate from the
             * fulfillment's promised shipment window. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expected_delivery_at"?: string | null;
            /**
             * Caller-owned identifier for this resource in an external system. Requires
             * external_system. External references are not unique. Use Idempotency-Key for
             * retries. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Name of the external system that external_reference_id belongs to. External
             * references are not unique. Use Idempotency-Key for retries.
             */
            "external_system"?: string;
            /**
             * Fulfillment whose items are in the package. Example:
             * "ful_01KEZF7C00F24WVSTTWR1FQX5T".
             */
            "fulfillment_id": string;
            /**
             * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
             * external_system for provenance. Flint does not host the label file. Omitted for a
             * checkout session credential that doesn't act for the customer the buyer verified.
             */
            "label_url"?: string;
            /**
             * Caller-owned key-value metadata associated with the package. Caller-owned key-value
             * data stored on a resource. Keys starting with flint_ are reserved for Flint and are
             * not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps
             * written before those limits may not satisfy them.
             */
            "metadata"?: MetadataMap;
            /**
             * Order summary returned when the order relationship is expanded. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields, including
             * status, payment and refund status, and pricing and settlement amounts, returned when
             * the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /** Order whose items are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
            "order_id": string;
            /** Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". */
            "package_id": string;
            /**
             * Return this package belongs to. Present only on packages of return shipments.
             * Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
             */
            "return_id"?: string;
            /**
             * Return line quantities allocated to this parcel. Present only on packages of return
             * shipments. [] (Value): {@link ReturnHandoffRequirementLineItem}. A return line and
             * the quantity placed in a return shipment or package.
             */
            "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
            /** Carrier service used for the package. */
            "service_code"?: string;
            /** Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". */
            "shipment_id": string;
            /** Package handoff timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "shipped_at"?: string;
            /**
             * Current package lifecycle state. Package states are the source used to derive
             * shipment status. - `created`: The package record exists but has not been packed or
             * handed off. - `packed`: The package is packed and awaiting carrier handoff. -
             * `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is
             * moving the package through its network. - `out_for_delivery`: The package is on its
             * final delivery route. - `delivered`: The carrier reported successful delivery. -
             * `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow
             * the carrier instructions before retrying delivery. - `exception`: A carrier
             * exception is blocking normal progress. Resolve the carrier-reported issue. -
             * `returned`: The package was returned toward or to its origin. - `voided`: The
             * package was voided and will not continue through delivery. Value enum: "created",
             * "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
             * "delivery_attempted", "exception", "returned", "voided".
             */
            "status": "created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {});
            /** Additional explanation of the package's current status. */
            "status_reason"?: string;
            /**
             * Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to
             * refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
             * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
             * "mark_returned", "mark_shipped", "void". [] (Value): string. Value enum:
             * "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
             * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
             */
            "supported_actions": Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>;
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified.
             */
            "tracking_number"?: string;
            /**
             * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted
             * for a checkout session credential that doesn't act for the customer the buyer
             * verified.
             */
            "tracking_url"?: string;
            /** Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Monotonic package version for expected_version checks. Format: uint64. minimum: 1.
             */
            "version": number;
            /**
             * Physical weight of the package. A weight value in grams, kilograms, ounces, or
             * pounds, used in delivery profile configuration.
             */
            "weight"?: Weight;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. carrier (Optional): string or null. Carrier
         * transporting the package. carrier.anyOf[1] (Value): string. Carrier transporting the
         * package. carrier.anyOf[2] (Value): null. created_at (Optional): string or null. Creation
         * timestamp. created_at.anyOf[1] (Value): string. Creation timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. delivered_at
         * (Optional): string or null. Package delivery timestamp. delivered_at.anyOf[1] (Value):
         * string. Package delivery timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * delivered_at.anyOf[2] (Value): null. dimensions (Optional): {@link
         * DimensionsPreviousAttributes} or null. Physical length, width, and height of the
         * package. dimensions.anyOf[1] (Value): {@link DimensionsPreviousAttributes}.
         * dimensions.anyOf[2] (Value): null. expected_delivery_at (Optional): string or null. When
         * the carrier or merchant expects this package to arrive. Null when no estimate is set.
         * Retained after delivery as history. This estimate is separate from the fulfillment's
         * promised shipment window. expected_delivery_at.anyOf[1] (Value): string. When the
         * carrier or merchant expects this package to arrive. Null when no estimate is set.
         * Retained after delivery as history. This estimate is separate from the fulfillment's
         * promised shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expected_delivery_at.anyOf[2] (Value): null. external_reference_id (Optional): string or
         * null. Caller-owned identifier for this resource in an external system. Requires
         * external_system. External references are not unique. Use Idempotency-Key for retries.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. Requires external_system. External references are not
         * unique. Use Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. external_system (Optional): string or
         * null. Name of the external system that external_reference_id belongs to. External
         * references are not unique. Use Idempotency-Key for retries. external_system.anyOf[1]
         * (Value): string. Name of the external system that external_reference_id belongs to.
         * External references are not unique. Use Idempotency-Key for retries.
         * external_system.anyOf[2] (Value): null. fulfillment_id (Optional): string or null.
         * Fulfillment whose items are in the package. fulfillment_id.anyOf[1] (Value): string.
         * Fulfillment whose items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T".
         * fulfillment_id.anyOf[2] (Value): null. label_url (Optional): string or null. HTTPS
         * shipping-label URL supplied by your integration. Non-Flint URLs require external_system
         * for provenance. Flint does not host the label file. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified. label_url.anyOf[1]
         * (Value): string. HTTPS shipping-label URL supplied by your integration. Non-Flint URLs
         * require external_system for provenance. Flint does not host the label file. Omitted for
         * a checkout session credential that doesn't act for the customer the buyer verified.
         * label_url.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap} or null.
         * Caller-owned key-value metadata associated with the package. metadata.anyOf[1] (Value):
         * {@link MetadataMap}. metadata.anyOf[2] (Value): null. order (Optional): {@link
         * ExpandedOrderSummaryPreviousAttributes} or null. Order summary returned when the order
         * relationship is expanded. Present only when `expand` includes `order`; `null` when
         * expanded and there is no related order. order.anyOf[1] (Value): {@link
         * ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. Order whose items are in the package. order_id.anyOf[1]
         * (Value): string. Order whose items are in the package. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. package_id
         * (Optional): string or null. Stable identifier of the package. package_id.anyOf[1]
         * (Value): string. Stable identifier of the package. Example:
         * "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". package_id.anyOf[2] (Value): null. return_id
         * (Optional): string or null. Return this package belongs to. Present only on packages of
         * return shipments. return_id.anyOf[1] (Value): string. Return this package belongs to.
         * Present only on packages of return shipments. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
         * return_id.anyOf[2] (Value): null. return_line_items (Optional): Array of {@link
         * ReturnHandoffRequirementLineItemPreviousAttributes} or null. Return line quantities
         * allocated to this parcel. Present only on packages of return shipments.
         * return_line_items.anyOf[1] (Value): Array of {@link
         * ReturnHandoffRequirementLineItemPreviousAttributes}. Return line quantities allocated to
         * this parcel. Present only on packages of return shipments. return_line_items.anyOf[1][]
         * (Value): {@link ReturnHandoffRequirementLineItemPreviousAttributes}.
         * return_line_items.anyOf[2] (Value): null. service_code (Optional): string or null.
         * Carrier service used for the package. service_code.anyOf[1] (Value): string. Carrier
         * service used for the package. service_code.anyOf[2] (Value): null. shipment_id
         * (Optional): string or null. Shipment carrying this package. shipment_id.anyOf[1]
         * (Value): string. Shipment carrying this package. Example:
         * "shp_01KEZF7C00Q2AFXWXHMCDR3F68". shipment_id.anyOf[2] (Value): null. shipped_at
         * (Optional): string or null. Package handoff timestamp. shipped_at.anyOf[1] (Value):
         * string. Package handoff timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * shipped_at.anyOf[2] (Value): null. status (Optional): string or null. Current package
         * lifecycle state. Package states are the source used to derive shipment status. -
         * `created`: The package record exists but has not been packed or handed off. - `packed`:
         * The package is packed and awaiting carrier handoff. - `shipped`: The package was handed
         * to the carrier. - `in_transit`: The carrier is moving the package through its network. -
         * `out_for_delivery`: The package is on its final delivery route. - `delivered`: The
         * carrier reported successful delivery. - `delivery_attempted`: The carrier attempted
         * delivery but did not complete it. Follow the carrier instructions before retrying
         * delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the
         * carrier-reported issue. - `returned`: The package was returned toward or to its origin.
         * - `voided`: The package was voided and will not continue through delivery. Value enum:
         * "created", "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
         * "delivery_attempted", "exception", "returned", "voided". status.anyOf[1] (Value):
         * string. Current package lifecycle state. Package states are the source used to derive
         * shipment status. - `created`: The package record exists but has not been packed or
         * handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`:
         * The package was handed to the carrier. - `in_transit`: The carrier is moving the package
         * through its network. - `out_for_delivery`: The package is on its final delivery route. -
         * `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The
         * carrier attempted delivery but did not complete it. Follow the carrier instructions
         * before retrying delivery. - `exception`: A carrier exception is blocking normal
         * progress. Resolve the carrier-reported issue. - `returned`: The package was returned
         * toward or to its origin. - `voided`: The package was voided and will not continue
         * through delivery. Value enum: "created", "packed", "shipped", "in_transit",
         * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned",
         * "voided". status.anyOf[2] (Value): null. status_reason (Optional): string or null.
         * Additional explanation of the package's current status. status_reason.anyOf[1] (Value):
         * string. Additional explanation of the package's current status. status_reason.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Lifecycle actions
         * Flint accepts now. mark_in_transit can repeat while in transit to refresh
         * expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
         * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
         * "mark_returned", "mark_shipped", "void". supported_actions.anyOf[1] (Value): Array of
         * string. Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit
         * to refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
         * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
         * "mark_returned", "mark_shipped", "void". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "mark_delivered", "mark_delivery_attempted", "mark_exception",
         * "mark_in_transit", "mark_out_for_delivery", "mark_packed", "mark_returned",
         * "mark_shipped", "void". supported_actions.anyOf[2] (Value): null. tracking_number
         * (Optional): string or null. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. tracking_number.anyOf[1] (Value): string. Omitted
         * for a checkout session credential that doesn't act for the customer the buyer verified.
         * tracking_number.anyOf[2] (Value): null. tracking_url (Optional): string or null.
         * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for
         * a checkout session credential that doesn't act for the customer the buyer verified.
         * tracking_url.anyOf[1] (Value): string. Absolute HTTPS carrier tracking URL. Embedded URL
         * credentials are rejected. Omitted for a checkout session credential that doesn't act for
         * the customer the buyer verified. tracking_url.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. Last update timestamp. updated_at.anyOf[1] (Value): string.
         * Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null. Monotonic
         * package version for expected_version checks. version.anyOf[1] (Value): integer.
         * Monotonic package version for expected_version checks. Format: uint64. minimum: 1.
         * version.anyOf[2] (Value): null. weight (Optional): {@link WeightPreviousAttributes} or
         * null. Physical weight of the package. weight.anyOf[1] (Value): {@link
         * WeightPreviousAttributes}. weight.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Carrier transporting the package. anyOf[1] (Value): string. Carrier transporting the
             * package. anyOf[2] (Value): null.
             */
            "carrier"?: ((string) | (null));
            /**
             * Creation timestamp. anyOf[1] (Value): string. Creation timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Package delivery timestamp. anyOf[1] (Value): string. Package delivery timestamp.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "delivered_at"?: ((string) | (null));
            /**
             * Physical length, width, and height of the package. anyOf[1] (Value): {@link
             * DimensionsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "dimensions"?: ((DimensionsPreviousAttributes) | (null));
            /**
             * When the carrier or merchant expects this package to arrive. Null when no estimate
             * is set. Retained after delivery as history. This estimate is separate from the
             * fulfillment's promised shipment window. anyOf[1] (Value): string. When the carrier
             * or merchant expects this package to arrive. Null when no estimate is set. Retained
             * after delivery as history. This estimate is separate from the fulfillment's promised
             * shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "expected_delivery_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. Requires
             * external_system. External references are not unique. Use Idempotency-Key for
             * retries. anyOf[1] (Value): string. Caller-owned identifier for this resource in an
             * external system. Requires external_system. External references are not unique. Use
             * Idempotency-Key for retries. maxLength: 255. Example: "warehouse-1842". anyOf[2]
             * (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Name of the external system that external_reference_id belongs to. External
             * references are not unique. Use Idempotency-Key for retries. anyOf[1] (Value):
             * string. Name of the external system that external_reference_id belongs to. External
             * references are not unique. Use Idempotency-Key for retries. anyOf[2] (Value): null.
             */
            "external_system"?: ((string) | (null));
            /**
             * Fulfillment whose items are in the package. anyOf[1] (Value): string. Fulfillment
             * whose items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". anyOf[2]
             * (Value): null.
             */
            "fulfillment_id"?: ((string) | (null));
            /**
             * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
             * external_system for provenance. Flint does not host the label file. Omitted for a
             * checkout session credential that doesn't act for the customer the buyer verified.
             * anyOf[1] (Value): string. HTTPS shipping-label URL supplied by your integration.
             * Non-Flint URLs require external_system for provenance. Flint does not host the label
             * file. Omitted for a checkout session credential that doesn't act for the customer
             * the buyer verified. anyOf[2] (Value): null.
             */
            "label_url"?: ((string) | (null));
            /**
             * Caller-owned key-value metadata associated with the package. anyOf[1] (Value):
             * {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Order summary returned when the order relationship is expanded. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * Order whose items are in the package. anyOf[1] (Value): string. Order whose items
             * are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value):
             * null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Stable identifier of the package. anyOf[1] (Value): string. Stable identifier of the
             * package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". anyOf[2] (Value): null.
             */
            "package_id"?: ((string) | (null));
            /**
             * Return this package belongs to. Present only on packages of return shipments.
             * anyOf[1] (Value): string. Return this package belongs to. Present only on packages
             * of return shipments. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". anyOf[2] (Value):
             * null.
             */
            "return_id"?: ((string) | (null));
            /**
             * Return line quantities allocated to this parcel. Present only on packages of return
             * shipments. anyOf[1] (Value): Array of {@link
             * ReturnHandoffRequirementLineItemPreviousAttributes}. Return line quantities
             * allocated to this parcel. Present only on packages of return shipments. anyOf[1][]
             * (Value): {@link ReturnHandoffRequirementLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "return_line_items"?: ((Array<ReturnHandoffRequirementLineItemPreviousAttributes>) | (null));
            /**
             * Carrier service used for the package. anyOf[1] (Value): string. Carrier service used
             * for the package. anyOf[2] (Value): null.
             */
            "service_code"?: ((string) | (null));
            /**
             * Shipment carrying this package. anyOf[1] (Value): string. Shipment carrying this
             * package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". anyOf[2] (Value): null.
             */
            "shipment_id"?: ((string) | (null));
            /**
             * Package handoff timestamp. anyOf[1] (Value): string. Package handoff timestamp.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "shipped_at"?: ((string) | (null));
            /**
             * Current package lifecycle state. Package states are the source used to derive
             * shipment status. - `created`: The package record exists but has not been packed or
             * handed off. - `packed`: The package is packed and awaiting carrier handoff. -
             * `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is
             * moving the package through its network. - `out_for_delivery`: The package is on its
             * final delivery route. - `delivered`: The carrier reported successful delivery. -
             * `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow
             * the carrier instructions before retrying delivery. - `exception`: A carrier
             * exception is blocking normal progress. Resolve the carrier-reported issue. -
             * `returned`: The package was returned toward or to its origin. - `voided`: The
             * package was voided and will not continue through delivery. Value enum: "created",
             * "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
             * "delivery_attempted", "exception", "returned", "voided". anyOf[1] (Value): string.
             * Current package lifecycle state. Package states are the source used to derive
             * shipment status. - `created`: The package record exists but has not been packed or
             * handed off. - `packed`: The package is packed and awaiting carrier handoff. -
             * `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is
             * moving the package through its network. - `out_for_delivery`: The package is on its
             * final delivery route. - `delivered`: The carrier reported successful delivery. -
             * `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow
             * the carrier instructions before retrying delivery. - `exception`: A carrier
             * exception is blocking normal progress. Resolve the carrier-reported issue. -
             * `returned`: The package was returned toward or to its origin. - `voided`: The
             * package was voided and will not continue through delivery. Value enum: "created",
             * "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
             * "delivery_attempted", "exception", "returned", "voided". anyOf[2] (Value): null.
             */
            "status"?: (("created"
                | "packed"
                | "shipped"
                | "in_transit"
                | "out_for_delivery"
                | "delivered"
                | "delivery_attempted"
                | "exception"
                | "returned"
                | "voided"
                | (string & {}))
                | (null));
            /**
             * Additional explanation of the package's current status. anyOf[1] (Value): string.
             * Additional explanation of the package's current status. anyOf[2] (Value): null.
             */
            "status_reason"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to
             * refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
             * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
             * "mark_returned", "mark_shipped", "void". anyOf[1] (Value): Array of string.
             * Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to
             * refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted",
             * "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed",
             * "mark_returned", "mark_shipped", "void". anyOf[1][] (Value): string. Value enum:
             * "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit",
             * "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void".
             * anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"mark_delivered"
                | "mark_delivery_attempted"
                | "mark_exception"
                | "mark_in_transit"
                | "mark_out_for_delivery"
                | "mark_packed"
                | "mark_returned"
                | "mark_shipped"
                | "void"
                | (string & {})>)
                | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): string. Omitted for a checkout session credential
             * that doesn't act for the customer the buyer verified. anyOf[2] (Value): null.
             */
            "tracking_number"?: ((string) | (null));
            /**
             * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted
             * for a checkout session credential that doesn't act for the customer the buyer
             * verified. anyOf[1] (Value): string. Absolute HTTPS carrier tracking URL. Embedded
             * URL credentials are rejected. Omitted for a checkout session credential that doesn't
             * act for the customer the buyer verified. anyOf[2] (Value): null.
             */
            "tracking_url"?: ((string) | (null));
            /**
             * Last update timestamp. anyOf[1] (Value): string. Last update timestamp. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Monotonic package version for expected_version checks. anyOf[1] (Value): integer.
             * Monotonic package version for expected_version checks. Format: uint64. minimum: 1.
             * anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * Physical weight of the package. anyOf[1] (Value): {@link WeightPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "weight"?: ((WeightPreviousAttributes) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "package.updated". */
    "event_type"?: "package.updated";
});
export type PackagesCreateItemParams = (InputValue<CreatePackageItemRequestInput>)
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
