import type { WithResponseInfo } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { OrderEditPreview } from '../declarations/types-50.js';
import type { OrderEditPreviewResponse, OrderEditPreviewsCreateParams } from '../declarations/types-51.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export { SdkError, errors, Model, EventStream, ExactNumber, serialize, parseExact, redact } from '../runtime.js';
export type {
    Result,
    ResponseInfo,
    WithResponseInfo,
    DiagnosticEvent,
    InputValue,
    CredentialProvider,
    ServerSentEvent,
    SdkErrorCode,
    SdkErrorDetails,
    WorkloadIdentityOptions,
    WorkloadIdentitySource
} from '../runtime.js';
export type {
    OrderEditPreviewsCreateParams,
    OrderEditPreviewResponse,
    OrderEditPreviewRequestInput,
    OrderLineItemModifierRequestModelInput,
    OrderLineItemModifierInputCatalogRequestInput,
    OrderLineItemModifierInputTextRequestInput,
    OrderEditRemovalRequestInput,
    OrderEditRemoval,
    OrderEditRemovalRequest
} from '../declarations/types-51.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type {
    OrderEditPreview,
    OrderDraftLineItemInventoryDemandRequestInput,
    OrderDraftLineItemTaxRequestModelInput,
    OrderDraftLineItemTaxCalculationRequestModelInput,
    OrderDraftTaxComponentRequestModelInput,
    OrderDraftTaxJurisdictionRequestModelInput,
    OrderEditPreviewAddition,
    OrderEditChargeRefund,
    OrderDraftLineItemInventoryDemandRequest
} from '../declarations/types-50.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type {
    CreateOrderLineItemRequestInput,
    CreateOrderLineItemInputVariantInput,
    CreateOrderLineItemInputBundleInput,
    CreateOrderLineItemInputCustomInput
} from '../declarations/types-13.js';
export type { LineItemFulfillmentRequestModelInput, LineItemFulfillmentOriginRequestModelInput } from '../declarations/types-42.js';
export type { GiftCardPurchaseDetailsRequestInput } from '../declarations/types-31.js';
export type { MoneyValueInput, MoneyValue, NextAction } from '../declarations/types-49.js';
export type { GiftCardPurchaseRecipientRequestInput } from '../declarations/types-32.js';
export type { ImageReferenceRequestInput, ImageReferenceRequest } from '../declarations/types-33.js';
export type { MetadataRequestInput, MetadataMap } from '../declarations/types-48.js';
export type { TextModifierRequestInput, TextModifierRequest } from '../declarations/types-81.js';
export type { SubscribedLineRequestModelInput } from '../declarations/types-75.js';
export type { DimensionsRequestInput } from '../declarations/types-27.js';
export type { WeightRequestInput } from '../declarations/types-86.js';
export type { RefundChargeInput, RefundDestinationsInput } from '../declarations/types-66.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export {
    makeCreateOrderLineItemInputBundle,
    makeCreateOrderLineItemInputCustom,
    makeCreateOrderLineItemInputVariant,
    makeCreateOrderLineItemRequest
} from '../declarations/types-90.js';
export {
    makeDimensionsRequest,
    makeGiftCardPurchaseDetailsRequest,
    makeGiftCardPurchaseRecipientRequest,
    makeImageReferenceRequest
} from '../declarations/types-94.js';
export { makeLineItemFulfillmentOriginRequestModel, makeLineItemFulfillmentRequestModel } from '../declarations/types-95.js';
export { makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export {
    makeOrderDraftLineItemInventoryDemandRequest,
    makeOrderDraftLineItemTaxCalculationRequestModel,
    makeOrderDraftLineItemTaxRequestModel,
    makeOrderDraftTaxComponentRequestModel,
    makeOrderDraftTaxJurisdictionRequestModel,
    makeOrderEditPreviewRequest,
    makeOrderEditRemovalRequest,
    makeOrderLineItemModifierInputCatalogRequest,
    makeOrderLineItemModifierInputTextRequest,
    makeOrderLineItemModifierRequestModel
} from '../declarations/types-97.js';
export { makeRefundCharge, makeRefundDestinations } from '../declarations/types-99.js';
export { makeSubscribedLineRequestModel } from '../declarations/types-100.js';
export { makeTextModifierRequest } from '../declarations/types-101.js';
export { makeWeightRequest } from '../declarations/types-103.js';
export interface OrderEditPreviewsResource {
    /**
 * Calculates removing items from a paid order, adding items to it, or both, without changing it.
 * An edit can remove whole unassigned units and units in pending fulfillments with no active
 * shipment. A bundle unit requires every component. Original line quantity and pricing stay
 * unchanged. Each removed unit's value includes its share of discounts and tax. Charges are
 * released only when you list them in charge_refunds. Added lines use the line item create shape,
 * are priced and taxed as usual without promotions, and must be lines Flint can fulfill: variant,
 * bundle, and custom lines with a delivery requirement. The removed value and released charges pay
 * for added lines first, removals in request order and then charges; the rest is refund_money, and
 * what the added lines cost beyond that is amount_due_money. Invoice-collected,
 * subscription-owned, return-owned, and disputed orders, and orders with an unresolved inventory
 * exception, cannot be edited. Refund a line without fulfillment quantities, such as a digital
 * item or service, with `client.refunds.create`. This calculation holds no stock and sets aside no
 * refundable amount.
 *
 * `POST /v1/order-edit-previews`
 * @see https://developers.withflintpay.com/docs/api/orders#createOrderEditPreview
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.orderEditPreviews.create({order_id: "ord_01KEZF7C0054GQKJ142A8X367A"})
 */
    create(params: OrderEditPreviewsCreateParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<OrderEditPreview, OrderEditPreviewResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly orderEditPreviews: OrderEditPreviewsResource;
}
