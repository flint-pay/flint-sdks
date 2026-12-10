import type { WithResponseInfo } from '../runtime.js';
import type {
    AnalyticsGetOverviewParams,
    AnalyticsGetPaymentVolumeTimeseriesParams,
    AnalyticsGetSubscriptionParams,
    AnalyticsListProductSalesParams,
    AnalyticsOverview,
    AnalyticsOverviewResponse
} from '../declarations/types-0.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { PaymentVolumeTimeseries, PaymentVolumeTimeseriesResponse } from '../declarations/types-59.js';
import type { ProductSales, ProductSalesListResponse } from '../declarations/types-62.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type { SubscriptionAnalytics, SubscriptionAnalyticsResponse } from '../declarations/types-75.js';
import type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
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
    AnalyticsGetOverviewParams,
    AnalyticsOverview,
    AnalyticsOverviewResponse,
    AnalyticsGetPaymentVolumeTimeseriesParams,
    AnalyticsGetSubscriptionParams,
    AnalyticsListProductSalesParams
} from '../declarations/types-0.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { PaymentVolumeTimeseries, PaymentVolumeTimeseriesResponse, PaymentVolumeBucket } from '../declarations/types-59.js';
export type { SubscriptionAnalytics, SubscriptionAnalyticsResponse } from '../declarations/types-75.js';
export type { ProductSalesListResponse, ProductSales } from '../declarations/types-62.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { MoneyValue } from '../declarations/types-48.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { SubscriptionSnapshotMetrics, SubscriptionStatusCounts } from '../declarations/types-78.js';
export type { SubscriptionWindowMetrics } from '../declarations/types-79.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export interface AnalyticsResource {
    /**
 * Returns high-level merchant analytics for the requested half-open period.
 *
 * `GET /v1/analytics/overview`
 * @see https://developers.withflintpay.com/docs/api/analytics#getAnalyticsOverview
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.analytics.getOverview({period_start_at: "2026-08-02T16:00:00Z"})
 */
    getOverview(params: AnalyticsGetOverviewParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<AnalyticsOverview, AnalyticsOverviewResponse>>;
    /**
 * Returns merchant payment volume buckets for the requested half-open period.
 *
 * `GET /v1/analytics/payment-volume-timeseries`
 * @see https://developers.withflintpay.com/docs/api/analytics#getPaymentVolumeTimeseries
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.analytics.getPaymentVolumeTimeseries({period_start_at: "2026-08-02T16:00:00Z"})
 */
    getPaymentVolumeTimeseries(params: AnalyticsGetPaymentVolumeTimeseriesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PaymentVolumeTimeseries, PaymentVolumeTimeseriesResponse>>;
    /**
 * Returns windowed subscription metrics plus current subscription snapshot metrics.
 *
 * `GET /v1/analytics/subscriptions`
 * @see https://developers.withflintpay.com/docs/api/analytics#getSubscriptionAnalytics
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.analytics.getSubscription({period_start_at: "2026-08-02T16:00:00Z"})
 */
    getSubscription(params: AnalyticsGetSubscriptionParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<SubscriptionAnalytics, SubscriptionAnalyticsResponse>>;
    /**
 * Returns product, bundle, and custom item sales on orders completed in the requested period and
 * currency. Default order: net_sales_money descending, then product_sales_type (product, bundle,
 * custom), then product_id, bundle_id, or name ascending.
 *
 * `GET /v1/analytics/product-sales`
 * @see https://developers.withflintpay.com/docs/api/analytics#listProductSales
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.analytics.listProductSales({period_start_at: "2026-08-02T16:00:00Z"})
 */
    listProductSales(params: AnalyticsListProductSalesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ProductSalesListResponse, ProductSalesListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/analytics#listProductSales
     */
    listProductSalesPages(params: AnalyticsListProductSalesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ProductSalesListResponse, ProductSalesListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/analytics#listProductSales
     */
    listProductSalesItems(params: AnalyticsListProductSalesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<ProductSales>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly analytics: AnalyticsResource;
}
