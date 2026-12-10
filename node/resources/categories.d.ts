import type { WithResponseInfo, InputValue } from '../runtime.js';
import type {
    CategoriesCreateParams,
    CategoriesDeleteParams,
    CategoriesGetParams,
    CategoriesListParams,
    CategoriesUpdateParams,
    Category,
    CategoryListResponse,
    CategoryResponse
} from '../declarations/types-6.js';
import type { ClientOptions } from '../declarations/types-8.js';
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
    CategoriesCreateParams,
    Category,
    CategoryResponse,
    CategoriesDeleteParams,
    CategoriesGetParams,
    CategoriesListParams,
    CategoryListResponse,
    CategoriesUpdateParams
} from '../declarations/types-6.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CreateCategoryRequestInput } from '../declarations/types-9.js';
export type { MetadataRequestInput, MetadataMap, MoneyValue, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-48.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { UpdateCategoryRequestInput } from '../declarations/types-81.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeCreateCategoryRequest } from '../declarations/types-88.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export { makeUpdateCategoryRequest } from '../declarations/types-101.js';
export interface CategoriesResource {
    /**
 * Creates a reusable category. If handle is omitted, Flint derives it from the name and never
 * changes it on rename.
 *
 * `POST /v1/categories`
 * @see https://developers.withflintpay.com/docs/api/categories#createCategory
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.categories.create({handle: "events", name: "Events"}, { idempotencyKey: idempotencyKey })
 */
    create(params: CategoriesCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Category, CategoryResponse>>;
    /**
 * Permanently deletes an unreferenced category and returns it with status deleted. Deleted
 * categories cannot be retrieved or listed. Before deleting, remove category references from
 * products, bundles, promotions, return settings, earning rules on unarchived loyalty programs,
 * and unarchived loyalty rewards.
 *
 * `DELETE /v1/categories/{category_id}`
 * @param category_id Flint category ID. Must be a valid ID with prefix ctg_. Malformed IDs return
 * 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/categories#deleteCategory
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.categories.delete("ctg_01KEZF7C001T4WWBPVGWRZD88Q", {}, { idempotencyKey: idempotencyKey
 * })
 */
    delete(category_id: InputValue<string>, params?: CategoriesDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Category, CategoryResponse>>;
    /**
 * Returns one category by ID, with its handle, name, and the counts of products and bundles
 * assigned to it. A deleted category fails with `RESOURCE_NOT_FOUND`.
 *
 * `GET /v1/categories/{category_id}`
 * @param category_id Flint category ID. Must be a valid ID with prefix ctg_. Malformed IDs return
 * 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/categories#getCategory
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.categories.get("ctg_01KEZF7C001T4WWBPVGWRZD88Q")
 */
    get(category_id: InputValue<string>, params?: CategoriesGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Category, CategoryResponse>>;
    /**
 * List categories. Default order: handle ascending; this key uniquely orders the results.
 *
 * `GET /v1/categories`
 * @see https://developers.withflintpay.com/docs/api/categories#listCategories
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.categories.list()
 */
    list(params?: CategoriesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<CategoryListResponse, CategoryListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/categories#listCategories
     */
    listPages(params?: CategoriesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<CategoryListResponse, CategoryListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/categories#listCategories
     */
    listItems(params?: CategoriesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<Category>;
    /**
 * Updates a category's name, description, `external_reference_id`, or metadata. Only the fields
 * you send change; the handle stays the same. Send `expected_version` to reject the update with
 * `VERSION_CONFLICT` when the category changed since you read it.
 *
 * `PATCH /v1/categories/{category_id}`
 * @param category_id Flint category ID. Must be a valid ID with prefix ctg_. Malformed IDs return
 * 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/categories#updateCategory
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.categories.update("ctg_01ARZ3NDEKTSV4RRFFQ69G5FAV", {name: "Seasonal products"}, {
 * idempotencyKey: idempotencyKey })
 */
    update(category_id: InputValue<string>, params: CategoriesUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Category, CategoryResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly categories: CategoriesResource;
}
