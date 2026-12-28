<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'invalid_predicate'|'invalid_predicate_node'|'invalid_predicate_group'|'unknown_predicate_field'|'unknown_attribute'|'attribute_unavailable'|'invalid_operator'|'invalid_operand'|'invalid_list_alias'|'invalid_money'|'invalid_rule_action'|'rule_action_unavailable_at_stage'|'list_not_found'|'list_archived'|'list_type_mismatch'|string $code Extensible rule issue code. Accept new codes as they are added. Risk rules and previews share these issue codes; invalid rule writes use the standard error codes.
 * @property-read string $message Description of the rule issue and how to correct it.
 * @property-read string $path Public request field path, as used by error param: predicate for the root, predicate.all[0].attribute for a nested field, or action.
 * @property-read 'risk_scoring_not_enabled'|'ip_geolocation_not_enabled'|string|null $unavailable_reason Why an attribute is unavailable. Present only for attribute_unavailable issues.
 */
class RiskRuleIssue extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'message', 'path', 'unavailable_reason'];
}
