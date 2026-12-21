import type { WithResponseInfo } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { LoyaltyRewardPreview, LoyaltyRewardPreviewResponse } from '../declarations/types-44.js';
import type { LoyaltyRewardPreviewsCreateParams } from '../declarations/types-45.js';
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
export type { LoyaltyRewardPreviewsCreateParams } from '../declarations/types-45.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type {
    LoyaltyRewardPreview,
    LoyaltyRewardPreviewResponse,
    LoyaltyRewardPreviewRequestInput,
    LoyaltyPointsName,
    LoyaltyRewardPreviewEntry,
    LoyaltyRewardPreviewRequest
} from '../declarations/types-44.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { MoneyValue, NextAction } from '../declarations/types-49.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export { makeLoyaltyRewardPreviewRequest, makeMoneyValue } from '../declarations/types-96.js';
export interface LoyaltyRewardPreviewsResource {
    /**
 * Evaluates active rewards against an order for its customer. A checkout credential can preview
 * only its own order after email verification. Merchant credentials need both the order and
 * loyalty read scopes. The response gives each reward's availability and discount.
 *
 * `POST /v1/loyalty-reward-previews`
 * @see https://developers.withflintpay.com/docs/api/loyalty-rewards#createLoyaltyRewardPreview
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.loyaltyRewardPreviews.create({order_id: "ord_01KEZF7C0054GQKJ142A8X367A"})
 */
    create(params: LoyaltyRewardPreviewsCreateParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): Promise<WithResponseInfo<LoyaltyRewardPreview, LoyaltyRewardPreviewResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly loyaltyRewardPreviews: LoyaltyRewardPreviewsResource;
}
