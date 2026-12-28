<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $custom_tip_enabled Whether buyers can enter a custom tip amount.
 * @property-read bool|null $default_enabled Whether hosted checkout offers tips when a checkout session or payment link doesn't set its own `tip`. Defaults to false.
 * @property-read \Flint\Model\TippingSettingsDefaultSmartTipMoney|null $default_smart_tip_money Replaced as a whole: send every field you want to keep. The preselected fixed tip. Its amount and currency must match one of the effective smart_tip_money_options. `null` when no preselection is set; effective settings use Flint's default.
 * @property-read int|float|null $default_tip_percent The preselected tip percent, from 1 through 100 with at most four decimal places. It must match one of the effective tip_percent_options. `null` when no preselection is set; effective settings use Flint's default.
 * @property-read list<\Flint\Model\TippingSettingsSmartTipMoneyOptionsItem>|null $smart_tip_money_options Three fixed tip amounts to offer.
 * @property-read bool|null $smart_tips_enabled Whether checkout offers fixed tip amounts instead of tip percentages.
 * @property-read list<int|float>|null $tip_percent_options Three tip percents to offer, each from 1 through 100 with at most four decimal places.
 */
class TippingSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['custom_tip_enabled', 'default_enabled', 'default_smart_tip_money', 'default_tip_percent', 'smart_tip_money_options', 'smart_tips_enabled', 'tip_percent_options'];
    protected const TYPES = [
        'default_smart_tip_money' => \Flint\Model\TippingSettingsDefaultSmartTipMoney::class,
        'smart_tip_money_options' => [\Flint\Model\TippingSettingsSmartTipMoneyOptionsItem::class],
    ] + parent::TYPES;
}
