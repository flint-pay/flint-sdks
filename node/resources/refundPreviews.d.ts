import type { WithResponseInfo } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { OrderRefundPreview, OrderRefundPreviewResponse } from '../declarations/types-52.js';
import type { RefundPreviewsCreateParams } from '../declarations/types-66.js';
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
    RefundPreviewsCreateParams,
    RefundChargeInput,
    RefundTenderEstimate,
    RefundTenderEstimatePaymentIntent,
    RefundTenderEstimateGiftCardRedemption
} from '../declarations/types-66.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type {
    OrderRefundPreview,
    OrderRefundPreviewResponse,
    OrderRefundPreviewRequestInput,
    OrderRefundPreviewLineInput,
    OrderRefundPreviewLineAmount
} from '../declarations/types-52.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { MoneyValueInput, MoneyValue, NextAction } from '../declarations/types-49.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export { makeOrderRefundPreviewLine, makeOrderRefundPreviewRequest } from '../declarations/types-97.js';
export { makeRefundCharge } from '../declarations/types-99.js';
export interface RefundPreviewsResource {
    /**
 * Estimates how much an order refund would return to each original payment intent and gift card,
 * and how much each selected line contributes. Send an order_id and refund_type amount or targets,
 * with the matching fields. This estimate holds no refundable balance.
 *
 * `POST /v1/refund-previews`
 * @see https://developers.withflintpay.com/docs/api/refunds#createRefundPreview
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.refundPreviews.create({order_id: "ord_01KEZF7C0054GQKJ142A8X367A", refund_type: "amount"})
 */
    create(params: RefundPreviewsCreateParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<OrderRefundPreview, OrderRefundPreviewResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly refundPreviews: RefundPreviewsResource;
}
