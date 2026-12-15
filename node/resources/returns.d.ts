import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { AccessLink, AccessLinkResponse, AddReturnLineItemResponse } from '../declarations/types-0.js';
import type { CancelReturnLineItemResponse, CancelReturnResponse } from '../declarations/types-5.js';
import type { ClientOptions, CompleteReturnResponse } from '../declarations/types-8.js';
import type { CreateReturnResponse } from '../declarations/types-15.js';
import type { DecideReturnResponse, DeleteReturnLineItemResponse } from '../declarations/types-19.js';
import type { GetReturnLineItemResponse, GetReturnResponse } from '../declarations/types-30.js';
import type { ListReturnActivitiesResponse, ListReturnLineItemsResponse } from '../declarations/types-42.js';
import type { ListReturnsResponse } from '../declarations/types-43.js';
import type { ProcessExistingReturnResponse } from '../declarations/types-62.js';
import type { ReopenReturnResponse, RequestOptions } from '../declarations/types-67.js';
import type { ReturnActivity } from '../declarations/types-68.js';
import type { ReturnLineItem } from '../declarations/types-69.js';
import type { ReturnProcessResult } from '../declarations/types-70.js';
import type {
    ReturnResource,
    ReturnsCancelLineItemParams,
    ReturnsCancelParams,
    ReturnsCompleteParams,
    ReturnsCreateAccessLinkParams
} from '../declarations/types-71.js';
import type {
    ReturnsCreateLineItemParams,
    ReturnsCreateParams,
    ReturnsDecideParams,
    ReturnsDeleteLineItemParams,
    ReturnsGetLineItemParams,
    ReturnsGetParams,
    ReturnsListActivitiesParams,
    ReturnsListLineItemsParams,
    ReturnsListParams,
    ReturnsProcessParams,
    ReturnsReopenParams,
    ReturnsUpdateLineItemParams,
    ReturnsUpdateParams,
    ReturnsWaiveLineItemInspectionParams
} from '../declarations/types-72.js';
import type { UpdateReturnLineItemResponse, UpdateReturnResponse } from '../declarations/types-84.js';
import type { WaiveReturnLineInspectionResponse } from '../declarations/types-85.js';
import type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-87.js';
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
    ReturnsCancelParams,
    ReturnResource,
    ReturnsCancelLineItemParams,
    ReturnsCompleteParams,
    ReturnsCreateAccessLinkParams,
    ReturnSourceSystem,
    ReturnUnverifiedItem,
    ReturnResolution,
    ReturnResolutionAdjustment,
    ReturnResolutionExecutionBlocker,
    ReturnResolutionLineItem,
    ReturnReplacementLineItem,
    ReturnResolutionUnavailability,
    ReturnResolutionAdjustmentRequestInput,
    ReturnReplacementLineItemRequestInput,
    ReturnReplacementTaxRequestInput,
    ReturnReplacementLineItemInputVariantInput,
    ReturnReplacementLineItemInputBundleInput,
    ReturnReplacementLineItemInputCustomInput,
    ReturnSourceSystemRequestInput
} from '../declarations/types-71.js';
export type { RequestOptions, ReopenReturnResponse, ReopenReturnRequestInput } from '../declarations/types-67.js';
export type {
    CancelReturnResponse,
    CancelReturnLineItemResponse,
    CancelReturnRequestInput,
    CancelReturnLineItemRequestInput
} from '../declarations/types-5.js';
export type { CompleteReturnResponse, ClientOptions, CompleteReturnRequestInput } from '../declarations/types-8.js';
export type {
    ReturnsCreateParams,
    ReturnsCreateLineItemParams,
    ReturnsDecideParams,
    ReturnsDeleteLineItemParams,
    ReturnsGetParams,
    ReturnsGetLineItemParams,
    ReturnsListActivitiesParams,
    ReturnsListLineItemsParams,
    ReturnsListParams,
    ReturnsProcessParams,
    ReturnsReopenParams,
    ReturnsUpdateParams,
    ReturnsUpdateLineItemParams,
    ReturnsWaiveLineItemInspectionParams
} from '../declarations/types-72.js';
export type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { CreateReturnResponse, CreateReturnRequestInput } from '../declarations/types-15.js';
export type {
    AccessLink,
    AccessLinkResponse,
    AddReturnLineItemResponse,
    Address,
    AddReturnLineItemRequestInput
} from '../declarations/types-0.js';
export type { DecideReturnResponse, DeleteReturnLineItemResponse, DeferredPromotion, DecideReturnRequestInput } from '../declarations/types-19.js';
export type { GetReturnResponse, GetReturnLineItemResponse } from '../declarations/types-30.js';
export type {
    ReturnLineItem,
    ReturnFinancialSummary,
    ReturnHandoffRequirement,
    ReturnHandoffDestination,
    ReturnHandoffRequirementLineItem,
    ReturnPolicyEvaluation,
    ReturnPolicyEvaluationLineItem,
    ReturnPolicyAdjustmentProposal,
    ReturnInspection,
    ReturnInspectionLineItem,
    ReturnLineItemRequestInput,
    ReturnLineDecisionInput,
    ReturnLineItemEligibility,
    ReturnLineItemDecisionProposal,
    ReturnLineItemValue
} from '../declarations/types-69.js';
export type {
    ListReturnActivitiesResponse,
    ListReturnLineItemsResponse,
    LineItemFulfillmentRequestModelInput,
    LineItemFulfillmentOriginRequestModelInput
} from '../declarations/types-42.js';
export type {
    ReturnActivity,
    ReturnActor,
    ReturnCompletionBlocker,
    ReturnDisposition,
    ResourceReference,
    ResponseMeta,
    ResponseWarning
} from '../declarations/types-68.js';
export type { ListReturnsResponse } from '../declarations/types-43.js';
export type {
    ReturnProcessResult,
    ReturnReceipt,
    ReturnReceiptLineItem,
    ReturnReason,
    ReturnProcessDecisionInput,
    ReturnProcessDispositionRequestInput,
    ReturnProcessInspectionRequestInput,
    ReturnProcessResolutionRequestInput,
    ReturnProcessReceiptRequestInput
} from '../declarations/types-70.js';
export type {
    ProcessExistingReturnResponse,
    PricingAmounts,
    ProcessExistingReturnRequestInput,
    ProcessExistingReturnLineItemRequestInput
} from '../declarations/types-62.js';
export type {
    UpdateReturnResponse,
    UpdateReturnLineItemResponse,
    UpdateReturnRequestInput,
    UpdateReturnLineItemRequestInput
} from '../declarations/types-84.js';
export type { WaiveReturnLineInspectionResponse, WaiveReturnLineInspectionRequestInput } from '../declarations/types-85.js';
export type { AuthMode, BundleComponent, BundleComponentVariantSummary } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type {
    ExpandedCustomerSummary,
    ExpandedOrderSummary,
    ExpandedPaymentIntentSummary,
    ExpandedShipmentSummary,
    ExpandedPackageSummary
} from '../declarations/types-28.js';
export type { MoneyValue, NextAction, MoneyValueInput } from '../declarations/types-49.js';
export type { MetadataMap, MetadataRequestInput, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-48.js';
export type { CheckoutBuyerContact, CategoryReference } from '../declarations/types-6.js';
export type { OrderSettlementAmounts } from '../declarations/types-52.js';
export type { SettlementAmounts, SelectedProductOption, ServiceFulfillmentDetails } from '../declarations/types-73.js';
export type { Image } from '../declarations/types-32.js';
export type { OrderLineItemModifier, OrderGiftCardAllocation } from '../declarations/types-51.js';
export type { TextModifierRequest } from '../declarations/types-81.js';
export type {
    PaymentSourceSummary,
    PaymentSourceAchDebitSummary,
    PaymentSourceCardSummary,
    PaymentSourceCardPresentDetails
} from '../declarations/types-59.js';
export type { Refund, ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type {
    RefundChargeAllocation,
    RefundLineItemAllocation,
    RefundLineItemAdjustmentRefund,
    RefundLineItemAdjustment,
    RefundAdjustmentReason,
    RefundLineItemAutomaticRefund,
    RefundLineItemModifierAllocation,
    RefundTaxBreakdownRefund,
    RefundTenderAllocation,
    RefundUnissuedGiftCardRecovery
} from '../declarations/types-66.js';
export type { PaymentRefund } from '../declarations/types-58.js';
export type { SplitReversalReference } from '../declarations/types-75.js';
export type {
    Fulfillment,
    FulfillmentHold,
    FulfillmentChargeLink,
    FulfillmentLineItem,
    FulfillmentOutcome,
    FulfillmentRecipient
} from '../declarations/types-29.js';
export type { DigitalFulfillmentDetails, DisputesAcceptParams } from '../declarations/types-27.js';
export type { DeliveryFulfillmentDetails } from '../declarations/types-20.js';
export type { PickupFulfillmentDetails } from '../declarations/types-60.js';
export type { ShipmentFulfillmentDetails } from '../declarations/types-74.js';
export type {
    OrderDraftLineItemTaxCalculationRequestModelInput,
    OrderDraftTaxComponentRequestModelInput,
    OrderDraftTaxJurisdictionRequestModelInput
} from '../declarations/types-50.js';
export type { ImportsCancelParams } from '../declarations/types-33.js';
export { makeAddReturnLineItemRequest } from '../declarations/types-87.js';
export { makeCancelReturnLineItemRequest, makeCancelReturnRequest, makeCompleteReturnRequest } from '../declarations/types-88.js';
export { makeCreateReturnRequest } from '../declarations/types-91.js';
export { makeDecideReturnRequest } from '../declarations/types-92.js';
export { makeLineItemFulfillmentOriginRequestModel, makeLineItemFulfillmentRequestModel } from '../declarations/types-95.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export {
    makeOrderDraftLineItemTaxCalculationRequestModel,
    makeOrderDraftTaxComponentRequestModel,
    makeOrderDraftTaxJurisdictionRequestModel
} from '../declarations/types-97.js';
export { makeProcessExistingReturnLineItemRequest, makeProcessExistingReturnRequest } from '../declarations/types-98.js';
export {
    makeReopenReturnRequest,
    makeReturnLineDecision,
    makeReturnLineItemRequest,
    makeReturnProcessDecision,
    makeReturnProcessDispositionRequest,
    makeReturnProcessInspectionRequest,
    makeReturnProcessReceiptRequest,
    makeReturnProcessResolutionRequest,
    makeReturnReplacementLineItemInputBundle,
    makeReturnReplacementLineItemInputCustom,
    makeReturnReplacementLineItemInputVariant
} from '../declarations/types-99.js';
export {
    makeReturnReplacementLineItemRequest,
    makeReturnReplacementTaxRequest,
    makeReturnResolutionAdjustmentRequest,
    makeReturnSourceSystemRequest,
    makeReturnUnverifiedItem
} from '../declarations/types-100.js';
export { makeTextModifierRequest } from '../declarations/types-101.js';
export { makeUpdateReturnLineItemRequest, makeUpdateReturnRequest } from '../declarations/types-102.js';
export { makeWaiveReturnLineInspectionRequest } from '../declarations/types-103.js';
export interface ReturnsResource {
    /**
 * Cancel a Return before any merchandise or value work commits. Cancellation is refused once a
 * receipt, inspection, disposition, or resolution exists.
 *
 * `POST /v1/returns/{return_id}/cancel`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#cancelReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.cancel("ret_01KEZF7C00PG93650ZKVQNGF7X", {expected_version: 1, reason:
 * "buyer_request"}, { idempotencyKey: idempotencyKey })
 */
    cancel(return_id: InputValue<string>, params: ReturnsCancelParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, CancelReturnResponse>>;
    /**
 * Cancel approved quantity on a Return line item. Quantity already received, inspected,
 * dispositioned, or reserved by a resolution, including a failed one, cannot be canceled, and the
 * conflict response names what is blocking it. Omit handback_quantity to lower the expected
 * handback only as far as the canceled quantity requires. An explicit value cannot leave more
 * merchandise expected than the remaining approved quantity.
 *
 * `POST /v1/returns/{return_id}/line-items/{return_line_item_id}/cancel`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @param return_line_item_id Flint return line item id. Must be a valid ID with prefix retli_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#cancelReturnLineItem
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.cancelLineItem("ret_01KEZF7C00PG93650ZKVQNGF7X",
 * "retli_01KEZF7C00R813VR7ECXS062QG", {expected_version: 2, handback_quantity: 1, quantity: 1,
 * reason: "buyer_request"}, { idempotencyKey: idempotencyKey })
 */
    cancelLineItem(return_id: InputValue<string>, return_line_item_id: InputValue<string>, params: ReturnsCancelLineItemParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, CancelReturnLineItemResponse>>;
    /**
 * Complete a Return whose completion_mode is manual. The call fails while completion_blockers is
 * non-empty. Automatic Returns complete themselves when the final blocker clears.
 *
 * `POST /v1/returns/{return_id}/complete`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#completeReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.complete("ret_01KEZF7C00PG93650ZKVQNGF7X", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    complete(return_id: InputValue<string>, params?: ReturnsCompleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, CompleteReturnResponse>>;
    /**
 * Create a requested Return. Every line needs the return_reason_id of an active reason. With an
 * API key, a Return that no policy matches stays available for merchant review rather than failing
 * creation. Triggering a policy's automatic refund or store credit requires
 * commerce.refunds.write.
 *
 * `POST /v1/returns`
 * @see https://developers.withflintpay.com/docs/api/returns#createReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.create({line_items: [{buyer_note: "I changed my mind.", order_line_item_id:
 * "li_01KEZF7C00XM6VK5KNWVC3T907", requested_quantity: 1, requested_resolution_type: "refund",
 * return_reason_id: "rrsn_01KEZF7C005274REWXTZRJ4BM0"}], order_id:
 * "ord_01KEZF7C00RWKW7JDYTZ5A6ET0"}, { idempotencyKey: idempotencyKey })
 */
    create(params: ReturnsCreateParams, options: _SdkRequiredIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ReturnResource, CreateReturnResponse>>;
    /**
 * Creates the link Flint's email about a Return carries, to put in buyer email or messages you
 * send yourself. It opens the Return and its order in your Flint-hosted customer account without a
 * sign-in. Withdrawing the Return needs the buyer to sign in. It works for 30 days or 10 opens,
 * whichever comes first; after that the buyer signs in to see the Return. The url is a bearer
 * credential. Flint returns it only in this response and in a retry with the same idempotency key,
 * so send it only to the buyer and keep it out of logs. A call with a new key creates another
 * link; earlier links keep working until they expire. When customer_account.mode is
 * merchant_hosted it fails with `ACTION_NOT_ALLOWED` and reason
 * `merchant_hosted_customer_accounts`, and for a Return whose order has no customer, with reason
 * `configuration_required`. Send no request body or an empty object ({}). Idempotency is scoped to
 * the merchant, credential, environment, and this resource's route. A replay returns the original
 * link without extending its lifetime or replenishing its opens. Without an idempotency key, each
 * call creates a new link and has no replay result. If Flint cannot retain a result after minting,
 * contact support with the request ID before sending a new request.
 *
 * `POST /v1/returns/{return_id}/access-links`
 * @param return_id Flint return ID. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#createReturnAccessLink
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.createAccessLink("ret_01KEZF7C00PG93650ZKVQNGF7X", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    createAccessLink(return_id: InputValue<string>, params?: ReturnsCreateAccessLinkParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<AccessLink, AccessLinkResponse>>;
    /**
 * Add a line item to a requested Return. The response is the updated Return, not the new line.
 * Triggering a policy's automatic refund or store credit requires commerce.refunds.write.
 *
 * `POST /v1/returns/{return_id}/line-items`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#createReturnLineItem
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.createLineItem("ret_01KEZF7C00PG93650ZKVQNGF7X", {expected_return_version: 2,
 * line_item: {buyer_note: "I changed my mind.", order_line_item_id:
 * "li_01KEZF7C00XM6VK5KNWVC3T907", requested_quantity: 1, requested_resolution_type: "refund",
 * return_reason_id: "rrsn_01KEZF7C005274REWXTZRJ4BM0"}}, { idempotencyKey: idempotencyKey })
 */
    createLineItem(return_id: InputValue<string>, params: ReturnsCreateLineItemParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, AddReturnLineItemResponse>>;
    /**
 * Record one decision for every requested line atomically, then open the Return. To defer a line,
 * decline its quantity or remove it with `client.returns.deleteLineItem` and open a separate
 * Return for it. Omit completion_mode to use the shared pinned policy mode, or automatic when none
 * sets a mode; disagreeing policies require an explicit completion_mode. completion_blockers
 * reports uncovered approved quantity as resolution_not_selected alongside blockers for unfinished
 * resolutions. Start from each buildable pinned policy proposal or the no-policy defaults, replace
 * every supplied decision field, fill release_timing, and validate the result. An approved line
 * with an automatic refund or store_credit outcome also requires commerce.refunds.write, including
 * an outcome inherited from a pinned policy. When an automatic refund can no longer run through
 * the original payment's provider, the request fails with `ACTION_NOT_ALLOWED`; send
 * automatic_resolution_type as null to resolve manually, or choose no_monetary_action.
 *
 * `POST /v1/returns/{return_id}/decide`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#decideReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.decide("ret_00000000000000000000000000", {line_items: [{approved_quantity: 1,
 * receiving_location_id: "loc_00000000000000000000000000", return_line_item_id:
 * "retli_00000000000000000000000000"}]}, { idempotencyKey: idempotencyKey })
 */
    decide(return_id: InputValue<string>, params: ReturnsDecideParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, DecideReturnResponse>>;
    /**
 * Remove a line item from a requested Return. Send optional expected_version as one query
 * parameter to fence against the parent Return version. The response is the updated Return.
 * Triggering a policy's automatic refund or store credit requires commerce.refunds.write.
 *
 * `DELETE /v1/returns/{return_id}/line-items/{return_line_item_id}`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @param return_line_item_id Flint return line item id. Must be a valid ID with prefix retli_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#deleteReturnLineItem
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.deleteLineItem("ret_01KEZF7C00PG93650ZKVQNGF7X",
 * "retli_01KEZF7C00R813VR7ECXS062QG", {}, { idempotencyKey: idempotencyKey })
 */
    deleteLineItem(return_id: InputValue<string>, return_line_item_id: InputValue<string>, params?: ReturnsDeleteLineItemParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, DeleteReturnLineItemResponse>>;
    /**
 * Retrieve a Return with its line items, policy evaluation, financial summary, and completion
 * blockers. Supports expand for the order, customer, receipts, inspections, dispositions,
 * resolutions, shipments, and each line item's reason and fulfillment.
 *
 * `GET /v1/returns/{return_id}`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#getReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returns.get("ret_01KEZF7C00PG93650ZKVQNGF7X")
 */
    get(return_id: InputValue<string>, params?: ReturnsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ReturnResource, GetReturnResponse>>;
    /**
 * Retrieve one Return line item, including its quantity counters and the reason the buyer selected.
 *
 * `GET /v1/returns/{return_id}/line-items/{return_line_item_id}`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @param return_line_item_id Flint return line item id. Must be a valid ID with prefix retli_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#getReturnLineItem
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returns.getLineItem("ret_01KEZF7C00PG93650ZKVQNGF7X", "retli_01KEZF7C00R813VR7ECXS062QG")
 */
    getLineItem(return_id: InputValue<string>, return_line_item_id: InputValue<string>, params?: ReturnsGetLineItemParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ReturnLineItem, GetReturnLineItemResponse>>;
    /**
 * Read the merchant history of a Return for timelines and audit. Read the referenced resources for
 * current state. Activities are newest first by default; use sort_direction=asc for chronological
 * order. Default order: created_at descending, then return_activity_id descending.
 *
 * `GET /v1/returns/{return_id}/activities`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#listReturnActivities
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returns.listActivities("ret_01KEZF7C00PG93650ZKVQNGF7X")
 */
    listActivities(return_id: InputValue<string>, params?: ReturnsListActivitiesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ListReturnActivitiesResponse, ListReturnActivitiesResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/returns#listReturnActivities
     */
    listActivitiesPages(return_id: InputValue<string>, params?: ReturnsListActivitiesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ListReturnActivitiesResponse, ListReturnActivitiesResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/returns#listReturnActivities
     */
    listActivitiesItems(return_id: InputValue<string>, params?: ReturnsListActivitiesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<ReturnActivity>;
    /**
 * List the line items on a Return with their quantity counters, eligibility, frozen display
 * identity, and return value. Default order: created_at descending, then return_line_item_id
 * descending.
 *
 * `GET /v1/returns/{return_id}/line-items`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#listReturnLineItems
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returns.listLineItems("ret_01KEZF7C00PG93650ZKVQNGF7X")
 */
    listLineItems(return_id: InputValue<string>, params?: ReturnsListLineItemsParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ListReturnLineItemsResponse, ListReturnLineItemsResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/returns#listReturnLineItems
     */
    listLineItemsPages(return_id: InputValue<string>, params?: ReturnsListLineItemsParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ListReturnLineItemsResponse, ListReturnLineItemsResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/returns#listReturnLineItems
     */
    listLineItemsItems(return_id: InputValue<string>, params?: ReturnsListLineItemsParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<ReturnLineItem>;
    /**
 * List Returns for the merchant, filtered by order, customer, status, decision, merchandise,
 * resolution, or creation window. Filter by idempotency_key to recover a create whose response
 * never arrived. Set sort_direction to asc for oldest first. Default order: created_at descending,
 * then return_id descending.
 *
 * `GET /v1/returns`
 * @see https://developers.withflintpay.com/docs/api/returns#listReturns
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returns.list()
 */
    list(params?: ReturnsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ListReturnsResponse, ListReturnsResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/returns#listReturns
     */
    listPages(params?: ReturnsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ListReturnsResponse, ListReturnsResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/returns#listReturns
     */
    listItems(params?: ReturnsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<ReturnResource>;
    /**
 * Record decisions, receipts, inspections, dispositions, and resolutions for an existing requested
 * or open Return in one request. On a requested Return, send one decision for every requested
 * line; missing decisions fail with `ACTION_NOT_ALLOWED` and reason `status_not_reached`. Omit
 * completion_mode to use the shared pinned policy mode, or automatic when none sets a mode;
 * disagreeing policies require an explicit completion_mode. On an open Return, omit decision and
 * completion_mode to keep committed values, or send those values unchanged; changed values fail
 * with `ACTION_NOT_ALLOWED` and reason `field_locked`. completion_blockers includes
 * resolution_not_selected for any uncovered approved quantity alongside blockers for unfinished
 * resolutions. A line can be processed here only while it has no receipt, inspection, disposition,
 * or resolution; otherwise ACTION_NOT_ALLOWED has reason unsupported_state and param
 * line_items[i].return_line_item_id. A receipt location that differs from a line's committed
 * location fails with ACTION_NOT_ALLOWED, reason field_locked, and param
 * receipt.receiving_location_id. Missing receipt or receipt.receiving_location_id fails with
 * INVALID_REQUEST and detail REQUIRED. For each line, received_quantity must equal its committed
 * return_required_quantity. Send inspection exactly when the line requires inspection, with
 * acceptance_status accepted. Refunds, payments, replacement orders, and inventory updates
 * complete asynchronously. expected_version is optional and checked only when sent. If the Return
 * has changed since that version, the request fails with VERSION_CONFLICT. When an automatic
 * refund can no longer run through the original payment's provider, the request fails with
 * `ACTION_NOT_ALLOWED`; on a decision, send automatic_resolution_type as null to resolve manually;
 * on a resolution, choose another resolution_type, such as no_monetary_action, and reimburse the
 * buyer another way. Requires an idempotency key and all three scopes: commerce.returns.write,
 * commerce.returns.operations.write, and commerce.returns.resolutions.write. An automatic refund
 * or store_credit outcome in a new decision, including one inherited from a pinned policy, or an
 * inline resolution that is a refund, store_credit, or pays out to the buyer, also requires
 * commerce.refunds.write.
 *
 * `POST /v1/returns/{return_id}/process`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#processReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.process("ret_01KEZF7C00PG93650ZKVQNGF7X", {line_items: [{return_line_item_id:
 * "retli_01KEZF7C00R813VR7ECXS062QG"}]}, { idempotencyKey: idempotencyKey })
 */
    process(return_id: InputValue<string>, params: ReturnsProcessParams, options: _SdkRequiredIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ReturnProcessResult, ProcessExistingReturnResponse>>;
    /**
 * Reopen a completed Return to record late compensating facts. Reopening sets completion_mode to
 * manual, so complete the Return again with /complete once completion_blockers is empty. Confirmed
 * money movements are never edited backward, so a monetary fix is a new correction resolution.
 *
 * `POST /v1/returns/{return_id}/reopen`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#reopenReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.reopen("ret_01KEZF7C00PG93650ZKVQNGF7X", {expected_version: 5, reason:
 * "additional_merchandise_received"}, { idempotencyKey: idempotencyKey })
 */
    reopen(return_id: InputValue<string>, params: ReturnsReopenParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, ReopenReturnResponse>>;
    /**
 * Update caller-owned fields on a Return. Only external_reference_id and metadata are writable.
 * Send optional expected_version to reject a stale Return version; every other change goes through
 * a decision, operation, or resolution command.
 *
 * `PATCH /v1/returns/{return_id}`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#updateReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.update("ret_01ARZ3NDEKTSV4RRFFQ69G5FAV", {external_reference_id:
 * "return-2026-001"}, { idempotencyKey: idempotencyKey })
 */
    update(return_id: InputValue<string>, params: ReturnsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, UpdateReturnResponse>>;
    /**
 * Update a requested Return line item. Send null to clear buyer_note, requested_resolution_type,
 * or requested_variant. Send requested_variant as null when changing the requested outcome away
 * from exchange on a line with a requested variant. The response is the updated Return. Triggering
 * a policy's automatic refund or store credit requires commerce.refunds.write.
 *
 * `PATCH /v1/returns/{return_id}/line-items/{return_line_item_id}`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @param return_line_item_id Flint return line item id. Must be a valid ID with prefix retli_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#updateReturnLineItem
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.updateLineItem("ret_01ARZ3NDEKTSV4RRFFQ69G5FAV",
 * "retli_01ARZ3NDEKTSV4RRFFQ69G5FAV", {buyer_note: "The size did not fit"}, { idempotencyKey:
 * idempotencyKey })
 */
    updateLineItem(return_id: InputValue<string>, return_line_item_id: InputValue<string>, params: ReturnsUpdateLineItemParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, UpdateReturnLineItemResponse>>;
    /**
 * Waive the inspection requirement on a Return line item so received quantity can be dispositioned
 * and resolved without an inspection observation. Received quantity on a waived line satisfies
 * after_inspection release timing. Waiving inspection that gates a payout requires
 * commerce.refunds.write.
 *
 * `POST /v1/returns/{return_id}/line-items/{return_line_item_id}/waive-inspection`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @param return_line_item_id Flint return line item id. Must be a valid ID with prefix retli_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/returns#waiveReturnLineItemInspection
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returns.waiveLineItemInspection("ret_01KEZF7C00PG93650ZKVQNGF7X",
 * "retli_01KEZF7C00R813VR7ECXS062QG", {expected_version: 3, reason: "trusted_in_store_handoff"}, {
 * idempotencyKey: idempotencyKey })
 */
    waiveLineItemInspection(return_id: InputValue<string>, return_line_item_id: InputValue<string>, params: ReturnsWaiveLineItemInspectionParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnResource, WaiveReturnLineInspectionResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly returns: ReturnsResource;
}
