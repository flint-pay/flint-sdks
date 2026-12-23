import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { Fulfillment, FulfillmentListResponse, FulfillmentResponse } from '../declarations/types-29.js';
import type {
    FulfillmentsAcceptParams,
    FulfillmentsCancelParams,
    FulfillmentsCompleteParams,
    FulfillmentsCreateParams,
    FulfillmentsDispatchParams,
    FulfillmentsFailParams,
    FulfillmentsGetParams,
    FulfillmentsHoldParams,
    FulfillmentsListParams,
    FulfillmentsMarkNoShowParams,
    FulfillmentsMarkPackedParams,
    FulfillmentsMarkPickedParams,
    FulfillmentsMarkPreparingParams,
    FulfillmentsMarkReadyParams,
    FulfillmentsReleaseHoldParams,
    FulfillmentsScheduleParams,
    FulfillmentsStartParams,
    FulfillmentsUpdateParams
} from '../declarations/types-30.js';
import type { RequestOptions } from '../declarations/types-67.js';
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
    FulfillmentsAcceptParams,
    FulfillmentsCancelParams,
    FulfillmentsCompleteParams,
    FulfillmentsCreateParams,
    FulfillmentsDispatchParams,
    FulfillmentsFailParams,
    FulfillmentsGetParams,
    FulfillmentsHoldParams,
    FulfillmentsListParams,
    FulfillmentsMarkNoShowParams,
    FulfillmentsMarkPackedParams,
    FulfillmentsMarkPickedParams,
    FulfillmentsMarkPreparingParams,
    FulfillmentsMarkReadyParams,
    FulfillmentsReleaseHoldParams,
    FulfillmentsScheduleParams,
    FulfillmentsStartParams,
    FulfillmentsUpdateParams,
    FulfillmentSinglePackageRequestInput
} from '../declarations/types-30.js';
export type { RequestOptions, ReleaseFulfillmentHoldRequestInput } from '../declarations/types-67.js';
export type {
    Fulfillment,
    FulfillmentResponse,
    FulfillmentListResponse,
    FulfillmentHold,
    FulfillmentChargeLink,
    FulfillmentLineItem,
    FulfillmentOutcome,
    FulfillmentRecipient,
    FulfillmentLineItemRequestInput,
    FulfillmentRecipientRequestInput,
    FulfillmentPackagingRequestInput,
    FulfillmentItemizedPackagesRequestInput,
    FulfillmentLineItemRequest
} from '../declarations/types-29.js';
export type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { ClientOptions, CompleteFulfillmentRequestInput } from '../declarations/types-8.js';
export type { AcceptFulfillmentRequestInput, Address, AddressRequestInput, AddressRequest } from '../declarations/types-0.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { DigitalFulfillmentDetails, DimensionsRequestInput, DispatchFulfillmentRequestInput } from '../declarations/types-27.js';
export type { OrderLineItemModifier } from '../declarations/types-51.js';
export type { MetadataMap, MetadataRequestInput, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-48.js';
export type { TextModifierRequest } from '../declarations/types-81.js';
export type { MoneyValue, NextAction } from '../declarations/types-49.js';
export type { DeliveryFulfillmentDetails } from '../declarations/types-20.js';
export type {
    ExpandedOrderSummary,
    ExpandedPackageSummary,
    ExpandedShipmentSummary,
    FailFulfillmentRequestInput
} from '../declarations/types-28.js';
export type { CheckoutBuyerContact } from '../declarations/types-6.js';
export type { DeferredPromotion } from '../declarations/types-19.js';
export type { PricingAmounts } from '../declarations/types-62.js';
export type { OrderSettlementAmounts } from '../declarations/types-52.js';
export type { SettlementAmounts, ServiceFulfillmentDetails, ScheduleFulfillmentRequestInput } from '../declarations/types-73.js';
export type { PickupFulfillmentDetails } from '../declarations/types-61.js';
export type { ShipmentFulfillmentDetails } from '../declarations/types-74.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { CancelFulfillmentRequestInput } from '../declarations/types-5.js';
export type {
    CreateFulfillmentRequestInput,
    CreateFulfillmentRequestShipmentInput,
    CreateFulfillmentRequestPickupInput,
    CreateFulfillmentRequestLocalDeliveryInput,
    CreateFulfillmentRequestDigitalInput,
    CreateFulfillmentRequestServiceInput
} from '../declarations/types-11.js';
export type {
    CreateDigitalFulfillmentDetailsInput,
    CreateDeliveryFulfillmentDetailsInput,
    CreateDigitalFulfillmentDetails
} from '../declarations/types-10.js';
export type { CreatePickupFulfillmentDetailsInput, CreatePackageItemRequestInput } from '../declarations/types-13.js';
export type { CreateServiceFulfillmentDetailsInput } from '../declarations/types-15.js';
export type {
    SinglePackageCreateRequestInput,
    SinglePackageCreateInputCreatedInput,
    SinglePackageCreateInputShippedInput,
    StartFulfillmentRequestInput
} from '../declarations/types-75.js';
export type { WeightRequestInput } from '../declarations/types-86.js';
export type { PackageCreateRequestInput } from '../declarations/types-54.js';
export type { ReturnShipmentLineItemAllocationRequestInput } from '../declarations/types-71.js';
export type { PackageCreateInputCreatedInput, PackageCreateInputShippedInput } from '../declarations/types-53.js';
export type { HoldFulfillmentRequestInput } from '../declarations/types-33.js';
export type {
    MarkFulfillmentNoShowRequestInput,
    MarkFulfillmentPackedRequestInput,
    MarkFulfillmentPickedRequestInput,
    MarkFulfillmentPreparingRequestInput,
    MarkFulfillmentReadyRequestInput
} from '../declarations/types-45.js';
export type {
    UpdateFulfillmentRequestInput,
    UpdateDigitalFulfillmentDetailsInput,
    UpdateDeliveryFulfillmentDetailsInput
} from '../declarations/types-82.js';
export type { UpdatePickupFulfillmentDetailsInput } from '../declarations/types-83.js';
export type { UpdateServiceFulfillmentDetailsInput } from '../declarations/types-84.js';
export { makeAcceptFulfillmentRequest, makeAddressRequest, makeCancelFulfillmentRequest } from '../declarations/types-87.js';
export { makeCompleteFulfillmentRequest } from '../declarations/types-88.js';
export {
    makeCreateDeliveryFulfillmentDetails,
    makeCreateDigitalFulfillmentDetails,
    makeCreateFulfillmentRequest,
    makeCreateFulfillmentRequestDigital,
    makeCreateFulfillmentRequestLocalDelivery,
    makeCreateFulfillmentRequestPickup,
    makeCreateFulfillmentRequestService,
    makeCreateFulfillmentRequestShipment
} from '../declarations/types-89.js';
export { makeCreatePackageItemRequest } from '../declarations/types-90.js';
export { makeCreatePickupFulfillmentDetails, makeCreateServiceFulfillmentDetails } from '../declarations/types-91.js';
export {
    makeDimensionsRequest,
    makeDispatchFulfillmentRequest,
    makeFailFulfillmentRequest,
    makeFulfillmentItemizedPackagesRequest,
    makeFulfillmentLineItemRequest,
    makeFulfillmentPackagingRequest,
    makeFulfillmentRecipientRequest,
    makeFulfillmentSinglePackageRequest,
    makeHoldFulfillmentRequest
} from '../declarations/types-94.js';
export {
    makeMarkFulfillmentNoShowRequest,
    makeMarkFulfillmentPackedRequest,
    makeMarkFulfillmentPickedRequest,
    makeMarkFulfillmentPreparingRequest,
    makeMarkFulfillmentReadyRequest,
    makeMetadataPatchRequest,
    makeMetadataRequest,
    makeMoneyValue
} from '../declarations/types-96.js';
export { makePackageCreateInputCreated, makePackageCreateInputShipped, makePackageCreateRequest } from '../declarations/types-97.js';
export { makeReleaseFulfillmentHoldRequest } from '../declarations/types-99.js';
export {
    makeReturnShipmentLineItemAllocationRequest,
    makeScheduleFulfillmentRequest,
    makeSinglePackageCreateInputCreated,
    makeSinglePackageCreateInputShipped,
    makeSinglePackageCreateRequest,
    makeStartFulfillmentRequest
} from '../declarations/types-100.js';
export {
    makeTextModifierRequest,
    makeUpdateDeliveryFulfillmentDetails,
    makeUpdateDigitalFulfillmentDetails,
    makeUpdateFulfillmentRequest
} from '../declarations/types-101.js';
export { makeUpdatePickupFulfillmentDetails, makeUpdateServiceFulfillmentDetails } from '../declarations/types-102.js';
export { makeWeightRequest } from '../declarations/types-103.js';
export interface FulfillmentsResource {
    /**
 * Accepts pending fulfillment work so preparation can begin. Read supported_actions for actions
 * available now. occurred_at records when the action occurred; on complete it also records
 * completion evidence. expected_version optionally rejects a stale fulfillment version. Read
 * timeline events with `client.fulfillmentEvents.list` filtered by package_id, shipment_id, or
 * fulfillment_id, and notifications with `client.fulfillmentNotifications.list` filtered by
 * fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/accept`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#acceptFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.accept("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    accept(fulfillment_id: InputValue<string>, params?: FulfillmentsAcceptParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Cancels fulfillment work that has not completed. Read supported_actions for actions available
 * now. occurred_at records when the action occurred; on complete it also records completion
 * evidence. expected_version optionally rejects a stale fulfillment version. Read timeline events
 * with `client.fulfillmentEvents.list` filtered by package_id, shipment_id, or fulfillment_id, and
 * notifications with `client.fulfillmentNotifications.list` filtered by fulfillment_event_id or
 * fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/cancel`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#cancelFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.cancel("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    cancel(fulfillment_id: InputValue<string>, params?: FulfillmentsCancelParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Completes the fulfillment and records its completion time. When this action hands over goods, a
 * fulfillment holding refunded units returns 409 ACTION_NOT_ALLOWED with reason
 * holds_refunded_units. If no parcel has shipped yet and all active shipments can be voided, void
 * any active shipments with `client.shipments.void`. Then cancel the fulfillment if nothing is
 * still owed, or fail it with release_quantity: true and create a new fulfillment for the units
 * still owed. If a parcel has already shipped or an active shipment cannot be voided, you can stop
 * an unsent package that lists void in supported_actions with `client.packages.void`. To hand over
 * the refunded units, call `client.fulfillments.releaseHold` with the fulfillment's current
 * version as expected_version, then retry the handoff. While the fulfillment is on_hold, that call
 * releases only the status hold; call it again to approve the refunded units. Read
 * supported_actions for actions available now. occurred_at records when the action occurred; on
 * complete it also records completion evidence. expected_version optionally rejects a stale
 * fulfillment version. Read timeline events with `client.fulfillmentEvents.list` filtered by
 * package_id, shipment_id, or fulfillment_id, and notifications with
 * `client.fulfillmentNotifications.list` filtered by fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/complete`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#completeFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.complete("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    complete(fulfillment_id: InputValue<string>, params?: FulfillmentsCompleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Creates a fulfillment for the specified quantities on an order that is paid or on payment terms
 * (`is_on_payment_terms`). Idempotency-Key is required for every request because an inline shipped
 * package can consume inventory. Save the key before sending and retry the same key and body after
 * a lost response. `client.fulfillments.list` supports order_id and external_reference_id filters,
 * but not idempotency_key; an empty list does not prove creation failed. If replay cannot recover
 * the result, contact support with the original key and request ID instead of creating another
 * fulfillment. A line that does not require fulfillment returns 400 INVALID_REQUEST with detail
 * code NOT_ALLOWED at line_items[i].order_line_item_id; an unknown line ID returns 404
 * RESOURCE_NOT_FOUND. Use this when you manage fulfillment outside checkout; checkout creates
 * fulfillments for the buyer's delivery selections. While Flint is creating those fulfillments,
 * requests for their quantities return OPERATION_IN_PROGRESS with reason
 * delivery_selection_materializing. Retrieve the order and use its fulfillments. Fails with
 * `ACTION_NOT_ALLOWED` and reason `status_not_reached` when the order is neither paid nor on
 * payment terms. For an order on payment terms with tracked stock, the first fulfillment commits
 * the order's stock; if stock no longer covers the order, the request returns
 * `INVENTORY_INSUFFICIENT` and creates nothing. See the [fulfillment
 * guide](/docs/guides/fulfillment). Refunded units that still needed fulfillment are unavailable
 * for assignment, including when creating a fulfillment with shipped packages.
 *
 * `POST /v1/fulfillments`
 * @see https://developers.withflintpay.com/docs/api/fulfillment#createFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.create({line_items: [{bundle_component_id: null, order_line_item_id:
 * "li_01KEZF7C004XP0V220YVMGQ354", quantity: 1}], metadata: {source: "dispatch"}, order_id:
 * "ord_01KEZF7C006M16GC2D8HRRC30T", shipment: {package: {carrier: "ups", status: "created",
 * tracking_number: "1Z999AA10123456784"}, packaging: "single_package"}, type: "shipment"}, {
 * idempotencyKey: idempotencyKey })
 */
    create(params: FulfillmentsCreateParams, options: _SdkRequiredIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Records that a shipment or local delivery fulfillment has left for its destination. When this
 * action hands over goods, a fulfillment holding refunded units returns 409 ACTION_NOT_ALLOWED
 * with reason holds_refunded_units. If no parcel has shipped yet and all active shipments can be
 * voided, void any active shipments with `client.shipments.void`. Then cancel the fulfillment if
 * nothing is still owed, or fail it with release_quantity: true and create a new fulfillment for
 * the units still owed. If a parcel has already shipped or an active shipment cannot be voided,
 * you can stop an unsent package that lists void in supported_actions with `client.packages.void`.
 * To hand over the refunded units, call `client.fulfillments.releaseHold` with the fulfillment's
 * current version as expected_version, then retry the handoff. While the fulfillment is on_hold,
 * that call releases only the status hold; call it again to approve the refunded units. Read
 * supported_actions for actions available now. occurred_at records when the action occurred; on
 * complete it also records completion evidence. expected_version optionally rejects a stale
 * fulfillment version. Read timeline events with `client.fulfillmentEvents.list` filtered by
 * package_id, shipment_id, or fulfillment_id, and notifications with
 * `client.fulfillmentNotifications.list` filtered by fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/dispatch`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#dispatchFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.dispatch("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    dispatch(fulfillment_id: InputValue<string>, params?: FulfillmentsDispatchParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Records fulfillment failure and explicitly releases or preserves the allocated quantities. Read
 * supported_actions for actions available now. occurred_at records when the action occurred; on
 * complete it also records completion evidence. expected_version optionally rejects a stale
 * fulfillment version. Read timeline events with `client.fulfillmentEvents.list` filtered by
 * package_id, shipment_id, or fulfillment_id, and notifications with
 * `client.fulfillmentNotifications.list` filtered by fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/fail`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#failFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.fail("ful_01KEZF7C00F24WVSTTWR1FQX5T", {expected_version: 4, occurred_at:
 * "2026-05-13T11:00:00Z", release_quantity: false}, { idempotencyKey: idempotencyKey })
 */
    fail(fulfillment_id: InputValue<string>, params: FulfillmentsFailParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Retrieves a single fulfillment by ID.
 *
 * `GET /v1/fulfillments/{fulfillment_id}`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#getFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.fulfillments.get("ful_01KEZF7C00F24WVSTTWR1FQX5T")
 */
    get(fulfillment_id: InputValue<string>, params?: FulfillmentsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Pauses fulfillment work with a required merchant hold reason. Read supported_actions for actions
 * available now. occurred_at records when the action occurred; on complete it also records
 * completion evidence. expected_version optionally rejects a stale fulfillment version. Read
 * timeline events with `client.fulfillmentEvents.list` filtered by package_id, shipment_id, or
 * fulfillment_id, and notifications with `client.fulfillmentNotifications.list` filtered by
 * fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/hold`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#holdFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.hold("ful_01KEZF7C00F24WVSTTWR1FQX5T", {expected_version: 4, occurred_at:
 * "2026-05-13T11:00:00Z", reason: "inventory_issue"}, { idempotencyKey: idempotencyKey })
 */
    hold(fulfillment_id: InputValue<string>, params: FulfillmentsHoldParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Returns a paginated list of fulfillments. scheduled_start_at uses the service scheduled start or
 * the start of the pickup, local delivery, or shipment window. For scheduled_start_at and
 * terminal_at, null values sort first ascending and last descending. Default order: created_at
 * descending, then fulfillment_id descending.
 *
 * `GET /v1/fulfillments`
 * @see https://developers.withflintpay.com/docs/api/fulfillment#listFulfillments
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.fulfillments.list()
 */
    list(params?: FulfillmentsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<FulfillmentListResponse, FulfillmentListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/fulfillment#listFulfillments
     */
    listPages(params?: FulfillmentsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<FulfillmentListResponse, FulfillmentListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/fulfillment#listFulfillments
     */
    listItems(params?: FulfillmentsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<Fulfillment>;
    /**
 * Records a missed service appointment with a required no-show reason. Read supported_actions for
 * actions available now. occurred_at records when the action occurred; on complete it also records
 * completion evidence. expected_version optionally rejects a stale fulfillment version. Read
 * timeline events with `client.fulfillmentEvents.list` filtered by package_id, shipment_id, or
 * fulfillment_id, and notifications with `client.fulfillmentNotifications.list` filtered by
 * fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/mark-no-show`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#markFulfillmentNoShow
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.markNoShow("ful_01KEZF7C00F24WVSTTWR1FQX5T", {expected_version: 4,
 * occurred_at: "2026-05-13T11:00:00Z", reason: "customer_no_show"}, { idempotencyKey:
 * idempotencyKey })
 */
    markNoShow(fulfillment_id: InputValue<string>, params: FulfillmentsMarkNoShowParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Records that the items for a shipment fulfillment have been packed. Read supported_actions for
 * actions available now. occurred_at records when the action occurred; on complete it also records
 * completion evidence. expected_version optionally rejects a stale fulfillment version. Read
 * timeline events with `client.fulfillmentEvents.list` filtered by package_id, shipment_id, or
 * fulfillment_id, and notifications with `client.fulfillmentNotifications.list` filtered by
 * fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/mark-packed`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#markFulfillmentPacked
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.markPacked("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    markPacked(fulfillment_id: InputValue<string>, params?: FulfillmentsMarkPackedParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Records that the items for a shipment fulfillment have been picked. Read supported_actions for
 * actions available now. occurred_at records when the action occurred; on complete it also records
 * completion evidence. expected_version optionally rejects a stale fulfillment version. Read
 * timeline events with `client.fulfillmentEvents.list` filtered by package_id, shipment_id, or
 * fulfillment_id, and notifications with `client.fulfillmentNotifications.list` filtered by
 * fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/mark-picked`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#markFulfillmentPicked
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.markPicked("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    markPicked(fulfillment_id: InputValue<string>, params?: FulfillmentsMarkPickedParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Records that preparation of a pickup or delivery fulfillment has begun. Read supported_actions
 * for actions available now. occurred_at records when the action occurred; on complete it also
 * records completion evidence. expected_version optionally rejects a stale fulfillment version.
 * Read timeline events with `client.fulfillmentEvents.list` filtered by package_id, shipment_id,
 * or fulfillment_id, and notifications with `client.fulfillmentNotifications.list` filtered by
 * fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/mark-preparing`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#markFulfillmentPreparing
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.markPreparing("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    markPreparing(fulfillment_id: InputValue<string>, params?: FulfillmentsMarkPreparingParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Records that a pickup is ready for collection or a delivery is ready for dispatch. Read
 * supported_actions for actions available now. occurred_at records when the action occurred; on
 * complete it also records completion evidence. expected_version optionally rejects a stale
 * fulfillment version. Read timeline events with `client.fulfillmentEvents.list` filtered by
 * package_id, shipment_id, or fulfillment_id, and notifications with
 * `client.fulfillmentNotifications.list` filtered by fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/mark-ready`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#markFulfillmentReady
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.markReady("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    markReady(fulfillment_id: InputValue<string>, params?: FulfillmentsMarkReadyParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * For an on_hold fulfillment, releases the status hold and restores active_hold.previous_status.
 * Otherwise, releases a refund hold for the refunded units currently assigned to the fulfillment
 * and leaves its status unchanged. New refunds can place another hold. Use expected_version to
 * approve the quantities you reviewed. An active payment hold must lift first. Schedules and
 * progress timestamps are preserved and no buyer notification is sent. Read supported_actions for
 * actions available now. occurred_at records when the action occurred; on complete it also records
 * completion evidence. expected_version optionally rejects a stale fulfillment version. Read
 * timeline events with `client.fulfillmentEvents.list` filtered by package_id, shipment_id, or
 * fulfillment_id, and notifications with `client.fulfillmentNotifications.list` filtered by
 * fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/release-hold`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#releaseFulfillmentHold
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.releaseHold("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    releaseHold(fulfillment_id: InputValue<string>, params?: FulfillmentsReleaseHoldParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Sets the start and end of a service fulfillment's appointment window. Read supported_actions for
 * actions available now. occurred_at records when the action occurred; on complete it also records
 * completion evidence. expected_version optionally rejects a stale fulfillment version. Read
 * timeline events with `client.fulfillmentEvents.list` filtered by package_id, shipment_id, or
 * fulfillment_id, and notifications with `client.fulfillmentNotifications.list` filtered by
 * fulfillment_event_id or fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/schedule`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#scheduleFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.schedule("ful_01KEZF7C00F24WVSTTWR1FQX5T", {expected_version: 4,
 * occurred_at: "2026-05-13T11:00:00Z", scheduled_end_at: "2026-05-14T12:00:00Z",
 * scheduled_start_at: "2026-05-14T11:00:00Z", timezone: "America/New_York"}, { idempotencyKey:
 * idempotencyKey })
 */
    schedule(fulfillment_id: InputValue<string>, params: FulfillmentsScheduleParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Starts fulfillment work. Read supported_actions for actions available now. occurred_at records
 * when the action occurred; on complete it also records completion evidence. expected_version
 * optionally rejects a stale fulfillment version. Read timeline events with
 * `client.fulfillmentEvents.list` filtered by package_id, shipment_id, or fulfillment_id, and
 * notifications with `client.fulfillmentNotifications.list` filtered by fulfillment_event_id or
 * fulfillment_id.
 *
 * `POST /v1/fulfillments/{fulfillment_id}/start`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#startFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.start("ful_01KEZF7C00F24WVSTTWR1FQX5T", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    start(fulfillment_id: InputValue<string>, params?: FulfillmentsStartParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
    /**
 * Updates mutable fulfillment fields and fulfillment-specific details. Before handoff, changing
 * location_id moves committed stock to the new Location. If the Location has insufficient
 * available stock, the update returns INVENTORY_INSUFFICIENT. expected_version is optional and
 * rejects a stale resource version when supplied.
 *
 * `PATCH /v1/fulfillments/{fulfillment_id}`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/fulfillment#updateFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.fulfillments.update("ful_01ARZ3NDEKTSV4RRFFQ69G5FAV", {metadata: {shipping_batch:
 * "batch-001"}}, { idempotencyKey: idempotencyKey })
 */
    update(fulfillment_id: InputValue<string>, params: FulfillmentsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Fulfillment, FulfillmentResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly fulfillments: FulfillmentsResource;
}
