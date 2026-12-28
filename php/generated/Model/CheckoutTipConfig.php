<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $custom_tip_enabled Whether buyers can enter a custom tip amount.
 * @property-read \Flint\Model\Money|null $default_smart_tip_money The preselected fixed tip, with a positive amount in the same currency as smart_tip_money_options. Its amount and currency must match one of the effective smart_tip_money_options: the ones sent here, or else the ones inherited from tipping settings. An inherited preselection that isn't one of the effective options is dropped.
 * @property-read int|float|null $default_tip_percent The preselected tip percent, from 1 through 100 with at most four decimal places. Must match one of the effective tip_percent_options: the ones sent here, or else the ones inherited from tipping settings. An inherited preselection that isn't one of the effective options is dropped, and checkout preselects no tip.
 * @property-read bool|null $enabled Whether checkout offers a tip. Omit it to follow the merchant's tipping settings. Subscription signups don't inherit that setting or its preselected tip: they offer a tip only when this is true, and the tip is collected once, with the signup payment. A signup with nothing due today, such as a free trial, offers none. Renewals don't include it.
 * @property-read list<\Flint\Model\Money>|null $smart_tip_money_options Three fixed tips to offer, each with a positive amount. On a checkout session they must use the session's currency. On a payment link they must share one currency, and a checkout opened from the link offers only those in its currency.
 * @property-read bool|null $smart_tips_enabled Whether checkout offers fixed tip amounts instead of tip percentages.
 * @property-read list<int|float>|null $tip_percent_options Three tip percents to offer, each from 1 through 100 with at most four decimal places.
 */
class CheckoutTipConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['custom_tip_enabled', 'default_smart_tip_money', 'default_tip_percent', 'enabled', 'smart_tip_money_options', 'smart_tips_enabled', 'tip_percent_options'];
    protected const TYPES = [
        'default_smart_tip_money' => \Flint\Model\Money::class,
        'smart_tip_money_options' => [\Flint\Model\Money::class],
    ] + parent::TYPES;
}
