<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $evaluated_at RFC3339 timestamp.
 * @property-read 'normal'|'elevated'|'highest'|'not_assessed'|string $level Fraud risk level from the card processor's screening of the payment intent's latest payment attempt.
 * @property-read string|null $matched_risk_rule_id The risk rule that decided the outcome. Absent when no risk rule did.
 * @property-read 'authorized'|'manual_review'|'blocked'|'issuer_declined'|'invalid'|null|string|null $outcome What the risk evaluation decided about the payment intent's latest payment attempt. `null` when the evaluation has no outcome to report, such as when the attempt was canceled.
 * @property-read 'highest_risk'|'elevated_risk'|'low_authorization_probability'|'risk_rule'|'risk_policy'|null|string|null $outcome_reason Why the evaluation reached its outcome. `null` when the evaluation has no reason to report, such as an authorized payment that raised no flags.
 * @property-read string|null $payment_review_id The payment review opened for the attempt. Present only when the outcome is manual_review.
 * @property-read int|null $score Fraud score from the card processor's screening, from 0 to 99. Higher means riskier. Absent when no score is available, which isn't a score of 0.
 * @property-read string $statement A plain-language summary of the evaluation.
 */
class PaymentRisk extends \Flint\FlintObject
{
    protected const FIELDS = ['evaluated_at', 'level', 'matched_risk_rule_id', 'outcome', 'outcome_reason', 'payment_review_id', 'score', 'statement'];
}
