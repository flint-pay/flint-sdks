import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { CancelReturnResolutionResponse } from '../declarations/types-5.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { ConfirmReturnResolutionResponse } from '../declarations/types-9.js';
import type { CreateReturnResolutionResponse } from '../declarations/types-15.js';
import type { GetReturnResolutionResponse } from '../declarations/types-30.js';
import type { ListReturnResolutionsResponse } from '../declarations/types-43.js';
import type { ReleaseReturnResolutionResponse, RequestOptions } from '../declarations/types-67.js';
import type { RetryReturnResolutionResponse, ReturnBalancePaymentLink, ReturnBalancePaymentLinkResponse } from '../declarations/types-68.js';
import type {
    ReturnResolution,
    ReturnResolutionsCancelParams,
    ReturnResolutionsConfirmParams,
    ReturnResolutionsCreateParams,
    ReturnResolutionsCreatePaymentLinkParams,
    ReturnResolutionsGetParams,
    ReturnResolutionsListParams,
    ReturnResolutionsReleaseParams,
    ReturnResolutionsRetryParams,
    ReturnResolutionsUpdateParams
} from '../declarations/types-71.js';
import type { UpdateReturnResolutionResponse } from '../declarations/types-84.js';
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
    ReturnResolutionsCancelParams,
    ReturnResolution,
    ReturnResolutionsConfirmParams,
    ReturnResolutionsCreateParams,
    ReturnResolutionsCreatePaymentLinkParams,
    ReturnResolutionsGetParams,
    ReturnResolutionsListParams,
    ReturnResolutionsReleaseParams,
    ReturnResolutionsRetryParams,
    ReturnResolutionsUpdateParams,
    ReturnResolutionAdjustment,
    ReturnResolutionExecutionBlocker,
    ReturnResolutionLineItem,
    ReturnReplacementLineItem,
    ReturnResolutionAdjustmentRequestInput,
    ReturnResolutionLineItemRequestInput,
    ReturnReplacementLineItemRequestInput,
    ReturnReplacementTaxRequestInput,
    ReturnReplacementLineItemInputVariantInput,
    ReturnReplacementLineItemInputBundleInput,
    ReturnReplacementLineItemInputCustomInput,
    ReturnResolutionLineItemRequest
} from '../declarations/types-71.js';
export type {
    RequestOptions,
    ReleaseReturnResolutionResponse,
    RefundUnissuedGiftCardRecovery,
    ReleaseReturnResolutionRequestInput
} from '../declarations/types-67.js';
export type { CancelReturnResolutionResponse, CancelReturnResolutionRequestInput, CancelReturnRequestInput } from '../declarations/types-5.js';
export type { ConfirmReturnResolutionResponse, ConfirmReturnResolutionRequestInput } from '../declarations/types-9.js';
export type {
    CreateReturnResolutionResponse,
    CreateReturnResolutionRequestInput,
    CreateReturnResolutionRequestStandardInput,
    CreateReturnResolutionRequestCorrectionInput
} from '../declarations/types-15.js';
export type {
    ReturnBalancePaymentLink,
    ReturnBalancePaymentLinkResponse,
    RetryReturnResolutionResponse,
    ReturnActor,
    ResourceReference,
    ResponseMeta,
    ResponseWarning,
    RetryReturnResolutionRequestInput
} from '../declarations/types-68.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { GetReturnResolutionResponse } from '../declarations/types-30.js';
export type { ListReturnResolutionsResponse } from '../declarations/types-43.js';
export type {
    UpdateReturnResolutionResponse,
    UpdateReturnResolutionRequestInput,
    UpdateReturnResolutionAdjustmentRequestInput,
    UpdateReturnResolutionLineItemRequestInput,
    UpdateReturnReplacementLineItemRequestInput,
    UpdateReturnReplacementLineItemInputVariantInput,
    UpdateReturnReplacementLineItemInputBundleInput,
    UpdateReturnReplacementLineItemInputCustomInput,
    UpdateReturnResolutionLineItemRequest
} from '../declarations/types-84.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { MoneyValue, MoneyValueInput, NextAction } from '../declarations/types-49.js';
export type { MetadataMap, MetadataRequestInput, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-48.js';
export type { ExpandedPaymentIntentSummary, ExpandedCustomerSummary, ExpandedOrderSummary } from '../declarations/types-28.js';
export type {
    PaymentSourceSummary,
    PaymentSourceAchDebitSummary,
    PaymentSourceCardSummary,
    PaymentSourceCardPresentDetails,
    PaymentRefund
} from '../declarations/types-59.js';
export type {
    Refund,
    RefundChargeAllocation,
    RefundLineItemAllocation,
    RefundLineItemAdjustmentRefund,
    RefundLineItemAdjustment,
    RefundAdjustmentReason,
    RefundLineItemAutomaticRefund,
    RefundLineItemModifierAllocation,
    RefundTaxBreakdownRefund,
    RefundTenderAllocation
} from '../declarations/types-66.js';
export type { CategoryReference, CheckoutBuyerContact } from '../declarations/types-6.js';
export type { SelectedProductOption } from '../declarations/types-73.js';
export type { DeferredPromotion } from '../declarations/types-19.js';
export type { PricingAmounts } from '../declarations/types-62.js';
export type { OrderSettlementAmounts } from '../declarations/types-52.js';
export type { SettlementAmounts } from '../declarations/types-74.js';
export type { SplitReversalReference } from '../declarations/types-75.js';
export type { OrderGiftCardAllocation } from '../declarations/types-51.js';
export type { LineItemFulfillmentRequestModelInput, LineItemFulfillmentOriginRequestModelInput } from '../declarations/types-42.js';
export type {
    OrderDraftLineItemTaxCalculationRequestModelInput,
    OrderDraftTaxComponentRequestModelInput,
    OrderDraftTaxJurisdictionRequestModelInput
} from '../declarations/types-50.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { ImportsCancelParams } from '../declarations/types-33.js';
export { makeCancelReturnRequest, makeCancelReturnResolutionRequest, makeConfirmReturnResolutionRequest } from '../declarations/types-88.js';
export {
    makeCreateReturnResolutionRequest,
    makeCreateReturnResolutionRequestCorrection,
    makeCreateReturnResolutionRequestStandard
} from '../declarations/types-91.js';
export { makeLineItemFulfillmentOriginRequestModel, makeLineItemFulfillmentRequestModel } from '../declarations/types-95.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export {
    makeOrderDraftLineItemTaxCalculationRequestModel,
    makeOrderDraftTaxComponentRequestModel,
    makeOrderDraftTaxJurisdictionRequestModel
} from '../declarations/types-97.js';
export { makeReleaseReturnResolutionRequest, makeRetryReturnResolutionRequest } from '../declarations/types-99.js';
export {
    makeReturnReplacementLineItemInputBundle,
    makeReturnReplacementLineItemInputCustom,
    makeReturnReplacementLineItemInputVariant,
    makeReturnReplacementLineItemRequest,
    makeReturnReplacementTaxRequest,
    makeReturnResolutionAdjustmentRequest,
    makeReturnResolutionLineItemRequest
} from '../declarations/types-100.js';
export {
    makeUpdateReturnReplacementLineItemInputBundle,
    makeUpdateReturnReplacementLineItemInputCustom,
    makeUpdateReturnReplacementLineItemInputVariant
} from '../declarations/types-102.js';
export {
    makeUpdateReturnReplacementLineItemRequest,
    makeUpdateReturnResolutionAdjustmentRequest,
    makeUpdateReturnResolutionLineItemRequest,
    makeUpdateReturnResolutionRequest
} from '../declarations/types-103.js';
export interface ReturnResolutionsResource {
    /**
 * Cancel a resolution and release the line value it reserved. A failed resolution can be canceled
 * only when it never created a Refund, PaymentIntent, or Order, or when it is an unpaid exchange
 * or replacement. Effects that already succeeded are undone with a compensating correction
 * instead. Canceling a resolution that would release a payout on another resolution requires
 * commerce.refunds.write.
 *
 * `POST /v1/return-resolutions/{return_resolution_id}/cancel`
 * @param return_resolution_id Flint return resolution id. Must be a valid ID with prefix retres_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-resolutions#cancelReturnResolution
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnResolutions.cancel("retres_01KEZF7C00C7RZJN31W9SGMEQ3", {expected_version: 1,
 * reason: "buyer_request"}, { idempotencyKey: idempotencyKey })
 */
    cancel(return_resolution_id: InputValue<string>, params: ReturnResolutionsCancelParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResolution, CancelReturnResolutionResponse>>;
    /**
 * Confirm a proposed resolution and freeze its economic facts. Execution can remain pending behind
 * line-qualified execution blockers. Confirming a refund or store_credit resolution, or any
 * resolution that pays out to the buyer, requires commerce.refunds.write.
 *
 * `POST /v1/return-resolutions/{return_resolution_id}/confirm`
 * @param return_resolution_id Flint return resolution id. Must be a valid ID with prefix retres_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-resolutions#confirmReturnResolution
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnResolutions.confirm("retres_01KEZF7C00C7RZJN31W9SGMEQ3", undefined, {
 * idempotencyKey: idempotencyKey })
 */
    confirm(return_resolution_id: InputValue<string>, params?: ReturnResolutionsConfirmParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResolution, ConfirmReturnResolutionResponse>>;
    /**
 * Propose a buyer-value outcome for approved quantity. Creating a resolution reserves line value.
 * Confirmation is what freezes it and starts its effects. Read resolutions with `GET
 * /v1/return-resolutions?return_id=` or expand `return_resolutions` on `client.returns.get`.
 *
 * `POST /v1/return-resolutions`
 * @see https://developers.withflintpay.com/docs/api/return-resolutions#createReturnResolution
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnResolutions.create({line_items: [{quantity: 1, return_line_item_id:
 * "retli_01ARZ3NDEKTSV4RRFFQ69G5FAV"}], resolution_type: "refund", return_id:
 * "ret_01ARZ3NDEKTSV4RRFFQ69G5FAV"}, { idempotencyKey: idempotencyKey })
 */
    create(params: ReturnResolutionsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResolution, CreateReturnResolutionResponse>>;
    /**
 * Creates a hosted payment link for the guest's balance on this return resolution's replacement
 * order. Share it only with the buyer. The link expires after 30 days or at the return's earlier
 * deadline. Payment or cancellation ends the link. Send no body or an empty JSON object. A retry
 * by the original credential with the same Idempotency-Key returns the original link with its
 * original expiration. A replay by another credential omits the URL.
 *
 * `POST /v1/return-resolutions/{return_resolution_id}/payment-link`
 * @param return_resolution_id Flint return resolution ID. Must be a valid ID with prefix retres_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/return-resolutions#createReturnResolutionPaymentLink
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnResolutions.createPaymentLink("retres_01KEZF7C00C7RZJN31W9SGMEQ3", undefined, {
 * idempotencyKey: idempotencyKey })
 */
    createPaymentLink(return_resolution_id: InputValue<string>, params?: ReturnResolutionsCreatePaymentLinkParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnBalancePaymentLink, ReturnBalancePaymentLinkResponse>>;
    /**
 * Retrieve one resolution with its amounts, adjustments, execution blockers, and linked refunds,
 * payments, and replacement order. Supports expand for those links.
 *
 * `GET /v1/return-resolutions/{return_resolution_id}`
 * @param return_resolution_id Flint return resolution id. Must be a valid ID with prefix retres_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-resolutions#getReturnResolution
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returnResolutions.get("retres_01KEZF7C00C7RZJN31W9SGMEQ3")
 */
    get(return_resolution_id: InputValue<string>, params?: ReturnResolutionsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ReturnResolution, GetReturnResolutionResponse>>;
    /**
 * List resolutions. Filter by corrects_return_resolution_id to retrieve the correction history for
 * a resolution that already settled. Default order: created_at descending, then
 * return_resolution_id descending.
 *
 * `GET /v1/return-resolutions`
 * @see https://developers.withflintpay.com/docs/api/return-resolutions#listReturnResolutions
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returnResolutions.list()
 */
    list(params?: ReturnResolutionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ListReturnResolutionsResponse, ListReturnResolutionsResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/return-resolutions#listReturnResolutions
     */
    listPages(params?: ReturnResolutionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ListReturnResolutionsResponse, ListReturnResolutionsResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/return-resolutions#listReturnResolutions
     */
    listItems(params?: ReturnResolutionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<ReturnResolution>;
    /**
 * Release a confirmed resolution that is waiting on a manual release. Available only while
 * action_reason is manual_release. Releasing a payout requires commerce.refunds.write, including
 * legacy payouts that require authorization.
 *
 * `POST /v1/return-resolutions/{return_resolution_id}/release`
 * @param return_resolution_id Flint return resolution id. Must be a valid ID with prefix retres_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-resolutions#releaseReturnResolution
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnResolutions.release("retres_01KEZF7C00C7RZJN31W9SGMEQ3", {expected_version: 2,
 * reason: "merchant_approved"}, { idempotencyKey: idempotencyKey })
 */
    release(return_resolution_id: InputValue<string>, params: ReturnResolutionsReleaseParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResolution, ReleaseReturnResolutionResponse>>;
    /**
 * Retry a failed resolution. For gift_card_refund_destination_required, send
 * gift_card_refund_destination: new_gift_card to persist the destination before starting the new
 * attempt. The override is accepted for refund, exchange, and corrections of resolutions other
 * than store_credit. A new attempt starts, historical payment and refund IDs stay on the
 * resolution, and a late event from an earlier attempt cannot settle the new attempt. Fails with
 * ACTION_NOT_ALLOWED, with the line's current_status, when a Return line the resolution covers is
 * no longer approved, such as after it was canceled, and with `LIMIT_EXCEEDED` when an approved
 * line no longer has the quantity the resolution covers. Retry is available only when failure_code
 * allows it, and supported_actions includes retry in that case. A failure that retry cannot fix
 * fails with `ACTION_NOT_ALLOWED`; cancel the resolution instead. Retrying a payout or changing a
 * failed refund's destination requires commerce.refunds.write.
 *
 * `POST /v1/return-resolutions/{return_resolution_id}/retry`
 * @param return_resolution_id Flint return resolution id. Must be a valid ID with prefix retres_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-resolutions#retryReturnResolution
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnResolutions.retry("retres_01KEZF7C00C7RZJN31W9SGMEQ3", {expected_version: 3,
 * reason: "dependency_recovered"}, { idempotencyKey: idempotencyKey })
 */
    retry(return_resolution_id: InputValue<string>, params: ReturnResolutionsRetryParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResolution, RetryReturnResolutionResponse>>;
    /**
 * Update a proposed resolution before confirmation. A present line_items, replacement_line_items,
 * or adjustments array replaces that collection and requires expected_version.
 *
 * `PATCH /v1/return-resolutions/{return_resolution_id}`
 * @param return_resolution_id Flint return resolution id. Must be a valid ID with prefix retres_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-resolutions#updateReturnResolution
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnResolutions.update("retres_01ARZ3NDEKTSV4RRFFQ69G5FAV", {external_reference_id:
 * "resolution-2026-001"}, { idempotencyKey: idempotencyKey })
 */
    update(return_resolution_id: InputValue<string>, params: ReturnResolutionsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResolution, UpdateReturnResolutionResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly returnResolutions: ReturnResolutionsResource;
}
