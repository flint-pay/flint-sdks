import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    InvoicePaymentTerm,
    InvoicePaymentTermListResponse,
    InvoicePaymentTermResponse,
    InvoicePaymentTermsCreateParams,
    InvoicePaymentTermsDeleteParams,
    InvoicePaymentTermsGetParams,
    InvoicePaymentTermsListParams,
    InvoicePaymentTermsSnapshot,
    InvoicePaymentTermsSnapshotPreviousAttributes,
    InvoicePaymentTermsUpdateParams
} from '../declarations/types-39.js';
import type { RequestOptions } from '../declarations/types-67.js';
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
    InvoicePaymentTermsCreateParams,
    InvoicePaymentTerm,
    InvoicePaymentTermResponse,
    InvoicePaymentTermsDeleteParams,
    InvoicePaymentTermsGetParams,
    InvoicePaymentTermsListParams,
    InvoicePaymentTermListResponse,
    InvoicePaymentTermsUpdateParams,
    InvoicePaymentTermsSnapshot,
    InvoicePaymentTermsSnapshotPreviousAttributes,
    InvoicePaymentTermCalculationRequestInput,
    InvoicePaymentTermCalculationOnReceiptRequestInput,
    InvoicePaymentTermCalculationNetDaysRequestInput,
    InvoicePaymentTermCalculationDaysAfterMonthEndRequestInput,
    InvoicePaymentTermCalculationDayOfMonthRequestInput,
    InvoicePaymentTermCalculationDayOfNextMonthRequestInput,
    InvoicePaymentTermCalculation,
    InvoicePaymentTermCalculationOnReceipt,
    InvoicePaymentTermCalculationNetDays,
    InvoicePaymentTermCalculationDaysAfterMonthEnd,
    InvoicePaymentTermCalculationDayOfMonth,
    InvoicePaymentTermCalculationDayOfNextMonth,
    InvoicePaymentTermCalculationPreviousAttributes,
    InvoicePaymentTermCalculationOnReceiptPreviousAttributes,
    InvoicePaymentTermCalculationNetDaysPreviousAttributes,
    InvoicePaymentTermCalculationDaysAfterMonthEndPreviousAttributes,
    InvoicePaymentTermCalculationDayOfMonthPreviousAttributes,
    InvoicePaymentTermCalculationDayOfNextMonthPreviousAttributes
} from '../declarations/types-39.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CreateInvoicePaymentTermRequestInput } from '../declarations/types-11.js';
export type {
    InvoiceLateFeePolicyRequestInput,
    InvoiceLateFeePolicyFixedRequestInput,
    InvoiceLateFeePolicyPercentageRequestInput,
    InvoiceLateFeePolicyPercentage,
    InvoiceLateFeePolicyPreviousAttributes,
    InvoiceLateFeePolicyPercentagePreviousAttributes
} from '../declarations/types-38.js';
export type { MoneyValueInput, MoneyValue, MoneyValuePreviousAttributes } from '../declarations/types-48.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { InvoiceLateFeePolicy, InvoiceLateFeePolicyFixed, InvoiceLateFeePolicyFixedPreviousAttributes } from '../declarations/types-37.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { UpdateInvoicePaymentTermRequestInput } from '../declarations/types-82.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeCreateInvoicePaymentTermRequest } from '../declarations/types-89.js';
export {
    makeInvoiceLateFeePolicyFixedRequest,
    makeInvoiceLateFeePolicyPercentageRequest,
    makeInvoiceLateFeePolicyRequest
} from '../declarations/types-94.js';
export {
    makeInvoicePaymentTermCalculationDayOfMonthRequest,
    makeInvoicePaymentTermCalculationDayOfNextMonthRequest,
    makeInvoicePaymentTermCalculationDaysAfterMonthEndRequest,
    makeInvoicePaymentTermCalculationNetDaysRequest,
    makeInvoicePaymentTermCalculationOnReceiptRequest,
    makeInvoicePaymentTermCalculationRequest
} from '../declarations/types-95.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export { makeUpdateInvoicePaymentTermRequest } from '../declarations/types-101.js';
export interface InvoicePaymentTermsResource {
    /**
 * Creates a reusable payment term that decides when an invoice is due, for example on receipt, net
 * days, or a day of the month. Send `name` and `calculation`. A late fee policy is optional; it
 * applies to overdue invoices and is frozen on an invoice when the invoice is issued.
 *
 * `POST /v1/invoice-payment-terms`
 * @see https://developers.withflintpay.com/docs/api/invoices#createInvoicePaymentTerm
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.invoicePaymentTerms.create({name: "example", calculation: {type: "on_receipt"}}, {
 * idempotencyKey: idempotencyKey })
 */
    create(params: InvoicePaymentTermsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<InvoicePaymentTerm, InvoicePaymentTermResponse>>;
    /**
 * Retires an invoice payment term by setting its status to archived. A default payment term cannot
 * be retired.
 *
 * `DELETE /v1/invoice-payment-terms/{invoice_payment_term_id}`
 * @param invoice_payment_term_id Flint invoice payment term ID. Must be a valid ID with prefix
 * ipt_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/invoices#deleteInvoicePaymentTerm
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.invoicePaymentTerms.delete("ipt_01KEZF7C0064N1V301BBMQ37R4", {}, { idempotencyKey:
 * idempotencyKey })
 */
    delete(invoice_payment_term_id: InputValue<string>, params?: InvoicePaymentTermsDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<InvoicePaymentTerm, InvoicePaymentTermResponse>>;
    /**
 * Returns one invoice payment term for the authenticated merchant.
 *
 * `GET /v1/invoice-payment-terms/{invoice_payment_term_id}`
 * @param invoice_payment_term_id Flint invoice payment term ID. Must be a valid ID with prefix
 * ipt_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/invoices#getInvoicePaymentTerm
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.invoicePaymentTerms.get("ipt_01KEZF7C0064N1V301BBMQ37R4")
 */
    get(invoice_payment_term_id: InputValue<string>, params?: InvoicePaymentTermsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<InvoicePaymentTerm, InvoicePaymentTermResponse>>;
    /**
 * Returns a paginated list of invoice payment terms for the authenticated merchant. Default order:
 * created_at descending, then invoice_payment_term_id descending.
 *
 * `GET /v1/invoice-payment-terms`
 * @see https://developers.withflintpay.com/docs/api/invoices#listInvoicePaymentTerms
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.invoicePaymentTerms.list()
 */
    list(params?: InvoicePaymentTermsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<InvoicePaymentTermListResponse, InvoicePaymentTermListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/invoices#listInvoicePaymentTerms
     */
    listPages(params?: InvoicePaymentTermsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<InvoicePaymentTermListResponse, InvoicePaymentTermListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/invoices#listInvoicePaymentTerms
     */
    listItems(params?: InvoicePaymentTermsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<InvoicePaymentTerm>;
    /**
 * Update invoice payment term for the authenticated merchant. Null is rejected for name,
 * calculation, and expected_version; omit them to leave them unchanged. Null clears
 * late_fee_policy or external_reference_id.
 *
 * `PATCH /v1/invoice-payment-terms/{invoice_payment_term_id}`
 * @param invoice_payment_term_id Flint invoice payment term ID. Must be a valid ID with prefix
 * ipt_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/invoices#updateInvoicePaymentTerm
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.invoicePaymentTerms.update("ipt_01ARZ3NDEKTSV4RRFFQ69G5FAV", {name: "Net 30"}, {
 * idempotencyKey: idempotencyKey })
 */
    update(invoice_payment_term_id: InputValue<string>, params: InvoicePaymentTermsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<InvoicePaymentTerm, InvoicePaymentTermResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly invoicePaymentTerms: InvoicePaymentTermsResource;
}
