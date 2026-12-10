import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { InventoryMovement } from '../declarations/types-34.js';
import type {
    InventoryMovementListResponse,
    InventoryMovementResponse,
    InventoryMovementsGetParams,
    InventoryMovementsListParams
} from '../declarations/types-35.js';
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
    InventoryMovementsGetParams,
    InventoryMovementResponse,
    InventoryMovementsListParams,
    InventoryMovementListResponse
} from '../declarations/types-35.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { InventoryMovement, InventoryItem, InventoryLevel, InventoryLevelsGetParams } from '../declarations/types-34.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode, BackorderPolicy } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { MetadataMap, MoneyValue } from '../declarations/types-48.js';
export type { InventorySourceSystem } from '../declarations/types-36.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export interface InventoryMovementsResource {
    /**
 * Retrieve an inventory movement and its stock changes by ID.
 *
 * `GET /v1/inventory-movements/{inventory_movement_id}`
 * @param inventory_movement_id Flint inventory movement ID. Must be a valid ID with prefix invm_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/inventory#getInventoryMovement
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.inventoryMovements.get("invm_01KEZF7C00DYPFT9PS0NZY805Z")
 */
    get(inventory_movement_id: InputValue<string>, params?: InventoryMovementsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<InventoryMovement, InventoryMovementResponse>>;
    /**
 * List inventory movements, oldest recorded first. Send expand=inventory_item to render each
 * movement's inventory item inline, so a history table needs no read per row. Filter by
 * idempotency_key to recover the movements a command produced. Send sort_direction=desc to read
 * the newest movements first. Default order: created_at ascending, then inventory_movement_id
 * ascending.
 *
 * `GET /v1/inventory-movements`
 * @see https://developers.withflintpay.com/docs/api/inventory#listInventoryMovements
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.inventoryMovements.list()
 */
    list(params?: InventoryMovementsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<InventoryMovementListResponse, InventoryMovementListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/inventory#listInventoryMovements
     */
    listPages(params?: InventoryMovementsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<InventoryMovementListResponse, InventoryMovementListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/inventory#listInventoryMovements
     */
    listItems(params?: InventoryMovementsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<InventoryMovement>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly inventoryMovements: InventoryMovementsResource;
}
