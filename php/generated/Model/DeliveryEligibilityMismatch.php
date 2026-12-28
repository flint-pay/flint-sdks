<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'zone'|'country'|'state'|'postal_code'|'radius'|'window_time'|'subscription_purchase'|'customer_segment'|'customer_merchant_verified'|'customer_has_email'|'customer_has_phone'|string $condition The configured eligibility condition family that did not match.
 * @property-read string $expression_path The condition's path in the configured eligibility expression, starting at $.
 * @property-read string|null $field The eligibility fact evaluated by the condition. Buyer fact values are not included.
 * @property-read bool|null $negated Whether the condition matched inside a not expression and therefore rejected the method.
 */
class DeliveryEligibilityMismatch extends \Flint\FlintObject
{
    protected const FIELDS = ['condition', 'expression_path', 'field', 'negated'];
}
