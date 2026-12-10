<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|\DateTimeInterface $evaluated_at
 * @property-read string $level
 * @property-read string $matched_risk_rule_id
 * @property-read string|null $outcome
 * @property-read string|null $outcome_reason
 * @property-read string $payment_review_id
 * @property-read string $processor_dashboard_url
 * @property-read int $score
 * @property-read string $statement
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentRiskInput extends Model {
    /** @param array{'evaluated_at': string|\DateTimeInterface, 'level': string, 'matched_risk_rule_id'?: string, 'outcome'?: string|null, 'outcome_reason'?: string|null, 'payment_review_id'?: string, 'processor_dashboard_url'?: string, 'score'?: int, 'statement': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentRiskInput')); }
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When evaluated_at is omitted; use hasEvaluatedAt() or valueOrDefault().
     */
    public function getEvaluatedAt(): string|\DateTimeInterface { return $this->get('evaluated_at'); }
    public function hasEvaluatedAt(): bool { return $this->has('evaluated_at'); }
    /** Fraud risk level from the card processor's screening of the payment intent's latest payment attempt. Value enum: "normal", "elevated", "highest", "not_assessed".
     * @return string
     * @throws SdkError When level is omitted; use hasLevel() or valueOrDefault().
     */
    public function getLevel(): string { return $this->get('level'); }
    public function hasLevel(): bool { return $this->has('level'); }
    /** The risk rule that decided the outcome. Absent when no risk rule did. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * @return string
     * @throws SdkError When matched_risk_rule_id is omitted; use hasMatchedRiskRuleId() or valueOrDefault().
     */
    public function getMatchedRiskRuleId(): string { return $this->get('matched_risk_rule_id'); }
    public function hasMatchedRiskRuleId(): bool { return $this->has('matched_risk_rule_id'); }
    /** What the risk evaluation decided about the payment intent's latest payment attempt. `null` when the evaluation has no outcome to report, such as when the attempt was canceled. Value enum: "authorized", "manual_review", "blocked", "issuer_declined", "invalid", null.
     * @return string|null
     * @throws SdkError When outcome is omitted; use hasOutcome() or valueOrDefault().
     */
    public function getOutcome(): string|null { return $this->get('outcome'); }
    public function hasOutcome(): bool { return $this->has('outcome'); }
    /** Why the evaluation reached its outcome. `null` when the evaluation has no reason to report, such as an authorized payment that raised no flags. Value enum: "highest_risk", "elevated_risk", "low_authorization_probability", "risk_rule", "risk_policy", null.
     * @return string|null
     * @throws SdkError When outcome_reason is omitted; use hasOutcomeReason() or valueOrDefault().
     */
    public function getOutcomeReason(): string|null { return $this->get('outcome_reason'); }
    public function hasOutcomeReason(): bool { return $this->has('outcome_reason'); }
    /** The payment review opened for the attempt. Present only when the outcome is manual_review. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * @return string
     * @throws SdkError When payment_review_id is omitted; use hasPaymentReviewId() or valueOrDefault().
     */
    public function getPaymentReviewId(): string { return $this->get('payment_review_id'); }
    public function hasPaymentReviewId(): bool { return $this->has('payment_review_id'); }
    /** Opens the payment in the merchant's own processor dashboard, where they can inspect the rule that blocked it.
     * @return string
     * @throws SdkError When processor_dashboard_url is omitted; use hasProcessorDashboardUrl() or valueOrDefault().
     */
    public function getProcessorDashboardUrl(): string { return $this->get('processor_dashboard_url'); }
    public function hasProcessorDashboardUrl(): bool { return $this->has('processor_dashboard_url'); }
    /** Fraud score from the card processor's screening, from 0 to 99. Higher means riskier. Absent when no score is available, which isn't a score of 0. Format: int32. minimum: 0. maximum: 99.
     * @return int
     * @throws SdkError When score is omitted; use hasScore() or valueOrDefault().
     */
    public function getScore(): int { return $this->get('score'); }
    public function hasScore(): bool { return $this->has('score'); }
    /** A plain-language summary of the evaluation.
     * @return string
     * @throws SdkError When statement is omitted; use hasStatement() or valueOrDefault().
     */
    public function getStatement(): string { return $this->get('statement'); }
    public function hasStatement(): bool { return $this->has('statement'); }
}
