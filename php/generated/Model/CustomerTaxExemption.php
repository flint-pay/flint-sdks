<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $certificate_number Merchant's exemption certificate number. Null when none is recorded.
 * @property-read \Flint\Model\CustomerTaxExemptionCoverageAllStates|\Flint\Model\CustomerTaxExemptionCoverageStates $coverage Replaced as a whole: send every field you want to keep.
 * @property-read string $created_at When the exemption was recorded.
 * @property-read string $customer_id The customer that owns this nested child for its lifetime.
 * @property-read string $customer_tax_exemption_id Flint customer tax exemption ID, prefixed ctex_.
 * @property-read string|null $description Explanation of the exemption. Required for other. Null when none is recorded.
 * @property-read string|null $end_date Last day of the exemption, inclusive, in YYYY-MM-DD format. Null when the exemption has no end date.
 * @property-read string|null $evidence_reference Merchant-only reference to the supporting document. Never shown to buyers or printed on buyer documents. Null when none is recorded.
 * @property-read array<string, string> $metadata Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * @property-read 'federal_government'|'state_or_local_government'|'tribal_government'|'foreign_diplomat'|'charitable_organization'|'religious_organization'|'educational_organization'|'resale'|'agricultural_production'|'industrial_production'|'direct_pay_permit'|'direct_mail'|'other'|string $reason Exemption reason. Other requires a description.
 * @property-read string $start_date First day of the exemption, inclusive, in YYYY-MM-DD format. May be up to 365 days in the future.
 * @property-read 'scheduled'|'active'|'expired'|'archived'|string $status Derived from dates in the merchant timezone, using UTC when unset. DELETE archives the record.
 * @property-read string $updated_at When the exemption last changed.
 * @property-read int $version Current resource version. Date-derived status changes do not advance it.
 */
class CustomerTaxExemption extends \Flint\FlintObject
{
    protected const FIELDS = ['certificate_number', 'coverage', 'created_at', 'customer_id', 'customer_tax_exemption_id', 'description', 'end_date', 'evidence_reference', 'metadata', 'reason', 'start_date', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'coverage' => ['type' => ['all_states' => \Flint\Model\CustomerTaxExemptionCoverageAllStates::class, 'states' => \Flint\Model\CustomerTaxExemptionCoverageStates::class]],
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
