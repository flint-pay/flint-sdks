<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'allow'|'block'|'review'|'require_3ds'|string $action What Flint does with a payment the rule matches.
 * @property-read 'all_payments'|'on_session_only'|string $applicability Which payments the rule applies to.
 * @property-read string|null $archived_at RFC3339 timestamp. `null` when the resource isn't archived.
 * @property-read list<string> $attributes_used Names of the payment attributes the rule reads.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ResourceReference|null $created_by The credential that created this rule. Null when Flint created it, as for Flint's default rules. The reference may name an API key in the other mode.
 * @property-read string $description Your note on what the rule is for. Leading and trailing whitespace is trimmed.
 * @property-read list<\Flint\Model\RiskRuleIssue> $issues Problems that stop Flint from evaluating this rule. Empty when the rule can run. An active rule with issues is skipped on every payment and protects nothing until you fix it. An inactive rule with issues can't be activated until you fix it.
 * @property-read 'system_default'|'merchant'|string $origin Whether Flint manages the rule or you created it.
 * @property-read \Flint\FlintObject $predicate The condition a payment must meet for the rule to match.
 * @property-read string $risk_rule_id ID of the saved rule to check.
 * @property-read 'pre_authorization'|'post_authorization'|string $stage When Flint evaluates the rule for a payment.
 * @property-read 'active'|'inactive'|'archived'|string $status Whether the rule runs.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Increases on every change to the rule. Send it as expected_version to avoid overwriting someone else's change.
 */
class RiskRule extends \Flint\FlintObject
{
    protected const FIELDS = ['action', 'applicability', 'archived_at', 'attributes_used', 'created_at', 'created_by', 'description', 'issues', 'origin', 'predicate', 'risk_rule_id', 'stage', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'created_by' => \Flint\Model\ResourceReference::class,
        'issues' => [\Flint\Model\RiskRuleIssue::class],
    ] + parent::TYPES;
}
