<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type RiskPredicateNodeComparisonInput array{
 *   attribute: string, // The payment attribute to test. Read the attribute registry for the names a rule can use.
 *   operator: 'eq'|'neq'|'gt'|'gte'|'lt'|'lte', // How the attribute is compared.
 *   value: mixed, // The value to compare with.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type RiskPredicateNodeMoneyComparisonInput array{
 *   amount_money: Money, // The amount to compare with.
 *   attribute: 'amount_money', // The payment attribute to test. Read the attribute registry for the names a rule can use.
 *   operator: 'eq'|'neq'|'gt'|'gte'|'lt'|'lte', // How the attribute is compared.
 * }
 * @phpstan-type RiskPredicateNodeInInput array{
 *   attribute: string, // The payment attribute to test. Read the attribute registry for the names a rule can use.
 *   operator: 'in', // How the attribute is compared.
 *   values: list<mixed>, // The values to compare with. The predicate matches when the attribute equals any of them.
 * }
 * @phpstan-type RiskPredicateNodeInListInput array{
 *   attribute: string, // The payment attribute to test. Read the attribute registry for the names a rule can use.
 *   list_alias: string, // Alias of the risk list to look the attribute's value up in.
 *   operator: 'in_list', // How the attribute is compared.
 * }
 * @phpstan-type RiskPredicateNodeIsMissingInput array{
 *   attribute: string, // The payment attribute to test. Read the attribute registry for the names a rule can use.
 *   operator: 'is_missing', // How the attribute is compared.
 * }
 * @phpstan-type RiskPredicateNodeInput array<string, mixed>|RiskPredicateNodeComparisonInput|RiskPredicateNodeMoneyComparisonInput|RiskPredicateNodeInInput|RiskPredicateNodeInListInput|RiskPredicateNodeIsMissingInput
 * @phpstan-type CreateRiskRuleRequest array{
 *   action: 'allow'|'block'|'review'|'require_3ds', // What Flint does with a payment the rule matches.
 *   description: string, // Your note on what the rule is for. Limited to 512 characters (Unicode code points). Leading and trailing whitespace is trimmed.
 *   predicate: RiskPredicateNodeInput, // The condition a payment must meet for the rule to match.
 *   status?: 'active'|'inactive', // Whether the rule runs.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional risk rule version last read by the caller.
 * }
 * @phpstan-type UpdateRiskRuleRequest array{
 *   action?: 'allow'|'block'|'review'|'require_3ds', // What Flint does with a payment the rule matches.
 *   description?: string, // Your note on what the rule is for. Limited to 512 characters (Unicode code points). Leading and trailing whitespace is trimmed.
 *   expected_version?: int, // Optional risk rule version last read by the caller.
 *   predicate?: RiskPredicateNodeInput, // The condition a payment must meet for the rule to match.
 *   status?: 'active'|'inactive', // Whether the rule runs.
 * }
 */
final class RiskRules extends \Flint\Core\Service
{
    /**
     * List risk rules
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\RiskRule>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/risk-rules', [], $params, null);
    }

    /**
     * Create a risk rule
     *
     * @param CreateRiskRuleRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\RiskRule
    {
        return $this->api->call('POST /v1/risk-rules', [], $params, $idempotencyKey);
    }

    /**
     * Get the risk rule attribute registry
     *
     * @throws \Flint\FlintException
     */
    public function getAttributes(): \Flint\Model\RiskAttributeRegistry
    {
        return $this->api->call('GET /v1/risk-rules/attributes', [], null, null);
    }

    /**
     * Retire a risk rule
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $riskRuleId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\RiskRule
    {
        return $this->api->call('DELETE /v1/risk-rules/{risk_rule_id}', [$riskRuleId], $params, $idempotencyKey);
    }

    /**
     * Get a risk rule
     *
     * @throws \Flint\FlintException
     */
    public function get(string $riskRuleId): \Flint\Model\RiskRule
    {
        return $this->api->call('GET /v1/risk-rules/{risk_rule_id}', [$riskRuleId], null, null);
    }

    /**
     * Update a risk rule
     *
     * @param UpdateRiskRuleRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $riskRuleId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\RiskRule
    {
        return $this->api->call('PATCH /v1/risk-rules/{risk_rule_id}', [$riskRuleId], $params, $idempotencyKey);
    }
}
