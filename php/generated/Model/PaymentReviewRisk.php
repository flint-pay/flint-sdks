<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'normal'|'elevated'|'highest'|'not_assessed'|string $level Fraud risk level from the card processor's screening, recorded when the review opened.
 * @property-read int|null $score Fraud score from the card processor's screening, from 0 to 99. Higher means riskier. Absent when no score is available, which isn't a score of 0.
 */
class PaymentReviewRisk extends \Flint\FlintObject
{
    protected const FIELDS = ['level', 'score'];
}
