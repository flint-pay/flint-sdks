<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'US'|'CA'|'EU'|'GB'|'AU'|'NZ'|string $country Country of registration: US, CA, GB, AU or NZ, or EU for a non-Union OSS registration that covers all 27 member states. Uses ISO 3166-1 alpha-2 country codes.
 * @property-read string $created_at When this registration was saved.
 * @property-read string|null $end_date Last day the registration applies, inclusive. Flint checks it against each sale's local date. Status and validation use the UTC date. `null` when the registration has no end date.
 * @property-read string $registration_number_last4 Last four letters or digits of the registration number. The complete number is never returned.
 * @property-read string $start_date First day the registration applies, inclusive. Flint checks it against each sale's local date. Status and validation use the UTC date. May be up to 365 days in the future.
 * @property-read 'BC'|'MB'|'QC'|'SK'|'AL'|'AK'|'AZ'|'AR'|'CA'|'CO'|'CT'|'DC'|'FL'|'GA'|'HI'|'ID'|'IL'|'IN'|'IA'|'KS'|'KY'|'LA'|'ME'|'MD'|'MA'|'MI'|'MN'|'MS'|'MO'|'NE'|'NV'|'NJ'|'NM'|'NY'|'NC'|'ND'|'OH'|'OK'|'PA'|'RI'|'SC'|'SD'|'TN'|'TX'|'UT'|'VT'|'VA'|'WA'|'WV'|'WI'|'WY'|null|string|null $state US state code or DC, or CA province BC, MB, QC or SK. Null when the registration is a Canadian federal GST/HST registration or an EU, GB, AU or NZ registration. Date windows must not overlap for the same country and state. Uses the US postal abbreviation from ISO 3166-2:US (without the US- prefix).
 * @property-read 'pending'|'scheduled'|'active'|'ended'|'rejected'|'removed'|string $status Pending until confirmed; then scheduled before start_date, active within the inclusive date window, and ended after end_date. Rejected when verification fails. Removed is returned only by DELETE in its final snapshot.
 * @property-read string $tax_registration_id Flint tax registration ID.
 * @property-read string $updated_at When this registration last changed.
 * @property-read int $version Current resource version. Send as expected_version to reject a write based on an older version.
 */
class TaxRegistration extends \Flint\FlintObject
{
    protected const FIELDS = ['country', 'created_at', 'end_date', 'registration_number_last4', 'start_date', 'state', 'status', 'tax_registration_id', 'updated_at', 'version'];
}
