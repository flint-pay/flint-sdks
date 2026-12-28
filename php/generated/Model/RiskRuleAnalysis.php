<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'all_payments'|'on_session_only'|string $applicability Which payments the rule applies to.
 * @property-read list<string> $attributes_used Names of the payment attributes the rule reads.
 * @property-read list<string> $list_aliases_used Aliases of the risk lists the rule references.
 * @property-read 'pre_authorization'|'post_authorization'|string $stage When Flint evaluates the rule for a payment.
 */
class RiskRuleAnalysis extends \Flint\FlintObject
{
    protected const FIELDS = ['applicability', 'attributes_used', 'list_aliases_used', 'stage'];
}
