<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'eligibility_no_match'|'method_unavailable'|'input_required'|'checkout_context_required'|'dependency_failure'|'dependency_revoked'|string $code Stable reason the method did not produce an option. - `eligibility_no_match`: The configured eligibility expression excluded the method. - `method_unavailable`: The method was unavailable for this evaluation. - `input_required`: The buyer or caller must provide more information to evaluate the method. - `checkout_context_required`: A checkout session is required to evaluate the method. - `dependency_failure`: Flint could not check whether the method is available. - `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method.
 * @property-read string|null $delivery_method_id ID of the method that was evaluated. Omitted when the diagnostic is about a Location.
 * @property-read string|null $delivery_method_revision_id ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location.
 * @property-read string $diagnostic_id ID to quote when you ask Flint about this diagnostic.
 * @property-read list<\Flint\Model\DeliveryEligibilityMismatch>|null $eligibility_mismatches Configured eligibility predicates that conclusively rejected the method. Present only for eligibility_no_match.
 * @property-read string $occurred_at Time Flint recorded this diagnostic.
 * @property-read 'unavailable'|'input_required'|'cannot_calculate'|'requires_checkout_context'|string $outcome What happened when Flint evaluated the method or Location.
 * @property-read 'review_configuration'|'provide_input'|'create_checkout'|'retry'|string $recommended_action What the merchant can do to get an option.
 * @property-read bool $retryable Whether trying again later can succeed.
 * @property-read 'method'|string $scope What the diagnostic is about.
 * @property-read string $summary Plain-language explanation for the merchant.
 */
class DeliveryMerchantDiagnostic extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'delivery_method_id', 'delivery_method_revision_id', 'diagnostic_id', 'eligibility_mismatches', 'occurred_at', 'outcome', 'recommended_action', 'retryable', 'scope', 'summary'];
    protected const TYPES = [
        'eligibility_mismatches' => [\Flint\Model\DeliveryEligibilityMismatch::class],
    ] + parent::TYPES;
}
