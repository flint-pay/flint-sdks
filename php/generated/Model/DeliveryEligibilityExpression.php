<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\DeliveryEligibilityExpression>|null $all Matches when every nested expression matches.
 * @property-read list<\Flint\Model\DeliveryEligibilityExpression>|null $any Matches when at least one nested expression matches.
 * @property-read \Flint\Model\DeliveryCountryCondition|null $country Matches when the address is in one of the listed countries.
 * @property-read \Flint\Model\DeliveryCustomerBooleanCondition|null $customer_has_email Matches when whether the customer has an email address equals `value`.
 * @property-read \Flint\Model\DeliveryCustomerBooleanCondition|null $customer_has_phone Matches when whether the customer has a phone number equals `value`.
 * @property-read \Flint\Model\DeliveryCustomerBooleanCondition|null $customer_merchant_verified Matches the is_merchant_verified flag you set on the customer against value.
 * @property-read \Flint\Model\DeliveryCustomerSegmentCondition|null $customer_segment Matches the free-form segment you assign to the customer against values.
 * @property-read \Flint\Model\DeliveryEligibilityExpression|null $not Matches when the nested expression does not match.
 * @property-read \Flint\Model\DeliveryPostalCodeCondition|null $postal_code Matches when the address postal code matches one of the listed codes.
 * @property-read \Flint\Model\DeliveryRadiusCondition|null $radius Matches when the address is within a set distance of an origin.
 * @property-read \Flint\Model\DeliveryStateCondition|null $state Matches when the address is in one of the listed states or provinces.
 * @property-read \Flint\Model\DeliveryCustomerBooleanCondition|null $subscription_purchase Matches when whether the purchase is a subscription purchase equals `value`.
 * @property-read \Flint\Model\DeliveryWindowTimeCondition|null $window_time Matches when the delivery window falls on the listed weekdays and within the listed time of day, in the window's timezone.
 * @property-read \Flint\Model\DeliveryZoneCondition|null $zone Matches when the address is inside the delivery zone you name.
 */
class DeliveryEligibilityExpression extends \Flint\FlintObject
{
    protected const FIELDS = ['all', 'any', 'country', 'customer_has_email', 'customer_has_phone', 'customer_merchant_verified', 'customer_segment', 'not', 'postal_code', 'radius', 'state', 'subscription_purchase', 'window_time', 'zone'];
    protected const TYPES = [
        'all' => [\Flint\Model\DeliveryEligibilityExpression::class],
        'any' => [\Flint\Model\DeliveryEligibilityExpression::class],
        'country' => \Flint\Model\DeliveryCountryCondition::class,
        'customer_has_email' => \Flint\Model\DeliveryCustomerBooleanCondition::class,
        'customer_has_phone' => \Flint\Model\DeliveryCustomerBooleanCondition::class,
        'customer_merchant_verified' => \Flint\Model\DeliveryCustomerBooleanCondition::class,
        'customer_segment' => \Flint\Model\DeliveryCustomerSegmentCondition::class,
        'not' => \Flint\Model\DeliveryEligibilityExpression::class,
        'postal_code' => \Flint\Model\DeliveryPostalCodeCondition::class,
        'radius' => \Flint\Model\DeliveryRadiusCondition::class,
        'state' => \Flint\Model\DeliveryStateCondition::class,
        'subscription_purchase' => \Flint\Model\DeliveryCustomerBooleanCondition::class,
        'window_time' => \Flint\Model\DeliveryWindowTimeCondition::class,
        'zone' => \Flint\Model\DeliveryZoneCondition::class,
    ] + parent::TYPES;
}
