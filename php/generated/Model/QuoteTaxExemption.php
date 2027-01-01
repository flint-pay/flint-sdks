<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $certificate_number Certificate number supplied for the exemption.
 * @property-read \Flint\Model\CustomerTaxExemptionCoverageAllStates|\Flint\Model\CustomerTaxExemptionCoverageStates|null $coverage Tax jurisdictions covered by the exemption.
 * @property-read string|null $description The optional description supplied for this object.
 * @property-read string|null $evidence_reference Seller's reference to supporting exemption evidence.
 * @property-read 'federal_government'|'state_or_local_government'|'tribal_government'|'foreign_diplomat'|'charitable_organization'|'religious_organization'|'educational_organization'|'resale'|'agricultural_production'|'industrial_production'|'direct_pay_permit'|'direct_mail'|'other'|string|null $reason Reason supplied for the exemption.
 * @property-read 'customer'|'none'|'order'|string $type The kind of line, charge, or tax selection.
 */
class QuoteTaxExemption extends \Flint\FlintObject
{
    protected const FIELDS = ['certificate_number', 'coverage', 'description', 'evidence_reference', 'reason', 'type'];
    protected const TYPES = [
        'coverage' => ['type' => ['all_states' => \Flint\Model\CustomerTaxExemptionCoverageAllStates::class, 'states' => \Flint\Model\CustomerTaxExemptionCoverageStates::class]],
    ] + parent::TYPES;
}
