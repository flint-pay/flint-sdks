import type { WithResponseInfo } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { OrderRefundPreview, OrderRefundPreviewResponse } from '../declarations/types-49.js';
import type { RefundPreviewsCreateParams } from '../declarations/types-63.js';
import type { RequestOptions } from '../declarations/types-64.js';
import type { _SdkWithoutIdempotency } from '../declarations/types-83.js';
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
export type { RefundPreviewsCreateParams } from '../declarations/types-63.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-83.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-64.js';
export type {
    OrderRefundPreview,
    OrderRefundPreviewResponse,
    OrderRefundPreviewRequestInput,
    OrderRefundPreviewLineInput
} from '../declarations/types-49.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { MoneyValueInput, MoneyValue, NextAction } from '../declarations/types-46.js';
export type { RefundChargeInput, ReadinessMerchantAccountSession } from '../declarations/types-62.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-15.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-65.js';
export { makeMoneyValue } from '../declarations/types-92.js';
export { makeOrderRefundPreviewLine, makeOrderRefundPreviewRequest } from '../declarations/types-93.js';
export { makeRefundCharge } from '../declarations/types-94.js';
export interface RefundPreviewsResource {
    /**
 * Estimates how much an order refund would return to the original payment and gift cards. Send an
 * order_id and refund_type amount or targets, with the matching fields. This estimate holds no
 * refundable balance.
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
