<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\RiskRuleAnalysis|null $analysis Rule analysis. Null when the proposed rule is invalid.
 * @property-read bool $is_valid Whether the proposed rule is valid.
 * @property-read list<\Flint\Model\RiskRuleIssue> $issues Every rule validation issue in validation order. Empty when the rule is valid.
 * @property-read list<\Flint\Model\ResponseWarning> $warnings Advisory warnings. Empty when the proposed rule is invalid.
 */
class RiskPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['analysis', 'is_valid', 'issues', 'warnings'];
    protected const TYPES = [
        'analysis' => \Flint\Model\RiskRuleAnalysis::class,
        'issues' => [\Flint\Model\RiskRuleIssue::class],
        'warnings' => [\Flint\Model\ResponseWarning::class],
    ] + parent::TYPES;
}
