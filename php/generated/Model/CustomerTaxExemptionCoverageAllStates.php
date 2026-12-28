<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'US'|string $country Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country codes.
 * @property-read list<'AL'|'AK'|'AZ'|'AR'|'CA'|'CO'|'CT'|'DE'|'DC'|'FL'|'GA'|'HI'|'ID'|'IL'|'IN'|'IA'|'KS'|'KY'|'LA'|'ME'|'MD'|'MA'|'MI'|'MN'|'MS'|'MO'|'MT'|'NE'|'NV'|'NH'|'NJ'|'NM'|'NY'|'NC'|'ND'|'OH'|'OK'|'OR'|'PA'|'RI'|'SC'|'SD'|'TN'|'TX'|'UT'|'VT'|'VA'|'WA'|'WV'|'WI'|'WY'|string>|null $states US postal state codes or DC. Required for states and forbidden for all_states.
 * @property-read 'all_states'|string $type
 */
class CustomerTaxExemptionCoverageAllStates extends \Flint\FlintObject
{
    protected const FIELDS = ['country', 'states', 'type'];
}
