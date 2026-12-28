<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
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
 * @phpstan-type CreateRiskPreviewRequestInline array{
 *   action: 'allow'|'block'|'review'|'require_3ds'|null|null, // Action to preview. In stored_rule mode, omitted or null keeps the saved action.
 *   mode: 'inline', // What to check: a rule in this request, or a saved rule.
 *   predicate: RiskPredicateNodeInput|null, // Predicate to preview. In stored_rule mode, omitted or null keeps the saved predicate.
 *   risk_rule_id?: string, // ID of a saved rule. Send it to check the action and predicate as an edit to that rule.
 * }
 * @phpstan-type CreateRiskPreviewRequestStoredRule array{
 *   action?: 'allow'|'block'|'review'|'require_3ds'|null|null, // Action to preview. In stored_rule mode, omitted or null keeps the saved action.
 *   mode: 'stored_rule', // What to check: a rule in this request, or a saved rule.
 *   predicate?: RiskPredicateNodeInput|null, // Predicate to preview. In stored_rule mode, omitted or null keeps the saved predicate.
 *   risk_rule_id: string, // ID of the saved rule to check.
 * }
 * @phpstan-type CreateRiskPreviewRequest CreateRiskPreviewRequestInline|CreateRiskPreviewRequestStoredRule
 */
final class RiskPreviews extends \Flint\Core\Service
{
    /**
     * Create a risk preview
     *
     * @param CreateRiskPreviewRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params): \Flint\Model\RiskPreview
    {
        return $this->api->call('POST /v1/risk-previews', [], $params, null);
    }
}
