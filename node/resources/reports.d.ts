import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    Report,
    ReportListResponse,
    ReportResponse,
    ReportsCreateParams,
    ReportsGetParams,
    ReportsListParams,
    RequestOptions
} from '../declarations/types-67.js';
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
    ReportsCreateParams,
    RequestOptions,
    Report,
    ReportResponse,
    ReportsGetParams,
    ReportsListParams,
    ReportListResponse,
    ReportPending,
    ReportSucceeded,
    ReportFailed,
    ResourceReference
} from '../declarations/types-67.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CreateReportRequestInput, CreateReceivablesAgingReportRequestInput } from '../declarations/types-14.js';
export type { CreateIntervalReportRequestInput } from '../declarations/types-11.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { PublicDownload } from '../declarations/types-64.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { MoneyValue } from '../declarations/types-48.js';
export { makeCreateIntervalReportRequest } from '../declarations/types-89.js';
export { makeCreateReceivablesAgingReportRequest, makeCreateReportRequest } from '../declarations/types-91.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export interface ReportsResource {
    /**
 * Creates an idempotent asynchronous CSV report. receivables_aging_v1 takes as_of_date instead of
 * interval timestamps, with a cutoff at the earlier of the end of that local day and report
 * creation. For interval reports, interval_end_at may be at most the same local time 366 calendar
 * days after interval_start_at in timezone, and must not be in the future. Poll the returned
 * report until it succeeds or fails. On a merchant-owned payments account, balance activity covers
 * transactions Flint records and payout contents returns 409 ACTION_NOT_ALLOWED with reason
 * managed_externally.
 *
 * `POST /v1/reports`
 * @see https://developers.withflintpay.com/docs/api/reports#createReport
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.reports.create({currency: "USD", interval_end_at: "2026-01-02T00:00:00Z",
 * interval_start_at: "2026-01-01T00:00:00Z", report_type: "orders_itemized_v1"}, { idempotencyKey:
 * idempotencyKey })
 */
    create(params: ReportsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Report, ReportResponse>>;
    /**
 * Returns one report and its terminal download or failure details when available.
 *
 * `GET /v1/reports/{report_id}`
 * @param report_id Flint report ID. Must be a valid ID with prefix rep_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/reports#getReport
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.reports.get("rep_01KEZF7C00M947R0GYFMT8VXKJ")
 */
    get(report_id: InputValue<string>, params?: ReportsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Report, ReportResponse>>;
    /** Poll until a declared terminal state or deadline.
     * @see https://developers.withflintpay.com/docs/api/reports#getReport
     */
    getWait(report_id: InputValue<string>, params?: ReportsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Report, ReportResponse>>;
    /**
 * Lists reports using opaque pagination. Default order: created_at descending, then report_id
 * descending.
 *
 * `GET /v1/reports`
 * @see https://developers.withflintpay.com/docs/api/reports#listReports
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.reports.list()
 */
    list(params?: ReportsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ReportListResponse, ReportListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/reports#listReports
     */
    listPages(params?: ReportsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ReportListResponse, ReportListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/reports#listReports
     */
    listItems(params?: ReportsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<Report>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly reports: ReportsResource;
}
