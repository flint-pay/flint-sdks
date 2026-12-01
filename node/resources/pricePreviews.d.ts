import type { WithResponseInfo } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { PricePreview, PricePreviewResponse } from '../declarations/types-58.js';
import type { PricePreviewsCreateParams } from '../declarations/types-59.js';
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
export type { PricePreviewsCreateParams, PricePreviewSchedule } from '../declarations/types-59.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-83.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-64.js';
export type {
    PricePreview,
    PricePreviewResponse,
    PricePreviewLineRequestInput,
    PricePreviewLine,
    PricePreviewLineRequest
} from '../declarations/types-58.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CreatePricePreviewRequestInput } from '../declarations/types-13.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-15.js';
export type { CatalogPricing } from '../declarations/types-5.js';
export type { QuantityPriceBreak, ReadinessMerchantAccountSession } from '../declarations/types-62.js';
export type { MoneyValue, NextAction } from '../declarations/types-46.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-65.js';
export { makeCreatePricePreviewRequest } from '../declarations/types-87.js';
export { makeMoneyValue } from '../declarations/types-92.js';
export { makePricePreviewLineRequest } from '../declarations/types-94.js';
export interface PricePreviewsResource {
    /**
 * Prices each variant and quantity independently for a catalog or cart page. Omit customer_id to
 * use the variants' default schedules. Prices exclude modifiers, promotions, tax, and delivery.
 * Previewing a price does not reserve inventory or create an order.
 *
 * `POST /v1/price-previews`
 * @see https://developers.withflintpay.com/docs/api/price-lists#createPricePreview
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.pricePreviews.create({customer_id: "cus_01KF6WN36096Q14DR9GPQY77ZX", line_items:
 * [{quantity: 12, variant_id: "var_01KF6WM5S9T0Y2B4PV3D1X8ZQC"}]})
 */
    create(params: PricePreviewsCreateParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PricePreview, PricePreviewResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly pricePreviews: PricePreviewsResource;
}
