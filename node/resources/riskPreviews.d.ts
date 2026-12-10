import type { WithResponseInfo } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type { RiskPreview, RiskPreviewResponse, RiskPreviewsCreateParams } from '../declarations/types-72.js';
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
    RiskPreviewsCreateParams,
    RiskPreview,
    RiskPreviewResponse,
    RiskPredicateNodeRequestInput,
    RiskPredicateNodeAllRequestInput,
    RiskPredicateNodeAnyRequestInput,
    RiskPredicateNodeNotRequestInput,
    RiskPredicateNodeComparisonRequestInput,
    RiskPredicateNodeMoneyComparisonRequestInput,
    RiskPredicateNodeInRequestInput,
    RiskPredicateNodeInListRequestInput,
    RiskPredicateNodeIsMissingRequestInput,
    RiskRuleAnalysis,
    RiskRuleIssue
} from '../declarations/types-72.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type {
    CreateRiskPreviewRequestInput,
    CreateRiskPreviewRequestInlineInput,
    CreateRiskPreviewRequestStoredRuleInput
} from '../declarations/types-15.js';
export type { MoneyValueInput, MoneyValue } from '../declarations/types-48.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseWarning, ResponseMeta } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export {
    makeCreateRiskPreviewRequest,
    makeCreateRiskPreviewRequestInline,
    makeCreateRiskPreviewRequestStoredRule
} from '../declarations/types-91.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export {
    makeRiskPredicateNodeAllRequest,
    makeRiskPredicateNodeAnyRequest,
    makeRiskPredicateNodeComparisonRequest,
    makeRiskPredicateNodeInListRequest,
    makeRiskPredicateNodeInRequest,
    makeRiskPredicateNodeIsMissingRequest,
    makeRiskPredicateNodeMoneyComparisonRequest,
    makeRiskPredicateNodeNotRequest
} from '../declarations/types-99.js';
export { makeRiskPredicateNodeRequest } from '../declarations/types-100.js';
export interface RiskPreviewsResource {
    /**
 * Validates a rule without saving anything. Send mode inline with action and predicate to check a
 * draft; add risk_rule_id to check them as an edit to that rule. Send mode stored_rule with
 * risk_rule_id, to check the saved rule, optionally overriding action or predicate. An omitted or
 * null override keeps the saved value. Requires risk.read. Rule content issues produce a preview
 * with `is_valid: false`, every issue in order, `analysis` null, and empty `warnings`. A valid
 * rule returns analysis and any warnings about how the change would affect evaluation. List
 * reference issues are reported at the list_alias path. A new rule at the active-rule limit gets a
 * risk_rule_limit_reached warning. A malformed request fails with `INVALID_REQUEST`, and an
 * unknown `risk_rule_id` fails with `RESOURCE_NOT_FOUND`. Proposing a different action or
 * predicate for a Flint default rule fails with `ACTION_NOT_ALLOWED` and reason
 * `managed_externally`.
 *
 * `POST /v1/risk-previews`
 * @see https://developers.withflintpay.com/docs/api/risk-controls#createRiskPreview
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.riskPreviews.create({mode: "stored_rule", risk_rule_id:
 * "rule_01ARZ3NDEKTSV4RRFFQ69G5FAV"})
 */
    create(params: RiskPreviewsCreateParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<RiskPreview, RiskPreviewResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly riskPreviews: RiskPreviewsResource;
}
