import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { PaymentMethod, PaymentMethodListResponse, PaymentMethodResponse } from '../declarations/types-58.js';
import type {
    PaymentMethodWithSetup,
    PaymentMethodsCreateParams,
    PaymentMethodsDeleteParams,
    PaymentMethodsGetParams,
    PaymentMethodsListParams,
    PaymentMethodsSimulateParams
} from '../declarations/types-59.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type { SavePaymentMethodResponse } from '../declarations/types-73.js';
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
    PaymentMethodsCreateParams,
    PaymentMethodWithSetup,
    PaymentMethodsDeleteParams,
    PaymentMethodsGetParams,
    PaymentMethodsListParams,
    PaymentMethodsSimulateParams,
    PaymentSourceCredentialStripePaymentMethodInput
} from '../declarations/types-59.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type { SavePaymentMethodResponse, SavePaymentMethodRequestInput } from '../declarations/types-73.js';
export type { PaymentMethod, PaymentMethodResponse, PaymentMethodListResponse, PaymentMethodConsent } from '../declarations/types-58.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type {
    StripeClientSetup,
    StripeClientSetupStripe,
    StripeClientAuthority,
    SimulatePaymentMethodRequestInput
} from '../declarations/types-75.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { NextAction, MoneyValue } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { CardDetails } from '../declarations/types-6.js';
export type { ExpandedCustomerSummary, ErrorRemediation, DisputesAcceptParams } from '../declarations/types-28.js';
export type { PaymentErrorSummary } from '../declarations/types-56.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export { makePaymentSourceCredentialStripePaymentMethod } from '../declarations/types-98.js';
export { makeSavePaymentMethodRequest, makeSimulatePaymentMethodRequest } from '../declarations/types-100.js';
export interface PaymentMethodsResource {
    /**
 * Gets Stripe.js collection configuration or saves a card collected on the connected account. Send
 * stripe_payment_method after collection to confirm the setup. Complete issuer authentication if
 * client_setup carries a handle_next_action action. A declined card returns status failed with the
 * failure in last_payment_error.
 *
 * `POST /v1/payment-methods`
 * @see https://developers.withflintpay.com/docs/api/payment-methods#createPaymentMethod
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentMethods.create({customer_id: "cus_01KEZF7C003ACYXT6Q5EQZ78EE", type: "card"}, {
 * idempotencyKey: idempotencyKey })
 */
    create(params: PaymentMethodsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PaymentMethodWithSetup, SavePaymentMethodResponse>>;
    /**
 * Deletes a saved payment method so it can no longer be used for future payments. Returns the
 * payment method with status archived, including when it was already archived. Subscriptions block
 * deletion until they have a scheduled cancellation and no remaining payment or retry. Paid
 * prepaid deliveries can finish without the card.
 *
 * `DELETE /v1/payment-methods/{payment_method_id}`
 * @param payment_method_id Flint payment method ID. Must be a valid ID with prefix pm_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payment-methods#deletePaymentMethod
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentMethods.delete("pm_01KEZF7C0034B248TXXE4NXYFZ", {}, { idempotencyKey:
 * idempotencyKey })
 */
    delete(payment_method_id: InputValue<string>, params?: PaymentMethodsDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PaymentMethod, PaymentMethodResponse>>;
    /**
 * Returns a single payment method by ID.
 *
 * `GET /v1/payment-methods/{payment_method_id}`
 * @param payment_method_id Flint payment method ID. Must be a valid ID with prefix pm_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payment-methods#getPaymentMethod
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.paymentMethods.get("pm_01KEZF7C0034B248TXXE4NXYFZ")
 */
    get(payment_method_id: InputValue<string>, params?: PaymentMethodsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): Promise<WithResponseInfo<PaymentMethod, PaymentMethodResponse>>;
    /**
 * Lists payment methods in every status except archived, newest first. Filter by status=active for
 * the cards you can charge. Optionally filter to a customer. Filter by usage off_session to list
 * the payment methods a subscription, automatic invoice, or default payment method can use.
 * Default order: created_at descending, then payment_method_id descending.
 *
 * `GET /v1/payment-methods`
 * @see https://developers.withflintpay.com/docs/api/payment-methods#listPaymentMethods
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.paymentMethods.list()
 */
    list(params?: PaymentMethodsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): Promise<WithResponseInfo<PaymentMethodListResponse, PaymentMethodListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/payment-methods#listPaymentMethods
     */
    listPages(params?: PaymentMethodsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): AsyncGenerator<WithResponseInfo<PaymentMethodListResponse, PaymentMethodListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/payment-methods#listPaymentMethods
     */
    listItems(params?: PaymentMethodsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): AsyncGenerator<PaymentMethod>;
    /**
 * Sandbox only. Creates an imported test card for an active customer with an email address and
 * sends `payment_method.activated`. The card can be charged with `customer_presence: absent`. At
 * checkout, the buyer unlocks it with an email code.
 *
 * `POST /v1/payment-methods/simulate`
 * @see https://developers.withflintpay.com/docs/api/payment-methods#simulatePaymentMethod
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentMethods.simulate({card_brand: "visa", customer_id:
 * "cus_01KEZF7C003ACYXT6Q5EQZ78EE", outcome: "imported"}, { idempotencyKey: idempotencyKey })
 */
    simulate(params: PaymentMethodsSimulateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PaymentMethod, PaymentMethodResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly paymentMethods: PaymentMethodsResource;
}
