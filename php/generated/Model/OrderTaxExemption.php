<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $certificate_number Certificate number recorded at assessment. Omitted when none was recorded.
 * @property-read \Flint\Model\CustomerTaxExemptionCoverageAllStates|\Flint\Model\CustomerTaxExemptionCoverageStates|null $coverage Jurisdictions covered by the exemption at assessment. Omitted when no coverage was recorded.
 * @property-read string|null $customer_id ID of the customer the exemption was assessed from, when one was linked.
 * @property-read string|null $customer_tax_exemption_id Customer exemption record used for this assessment. Omitted for blanket flags, order declarations, and older snapshots.
 * @property-read string|null $end_date Last day of the selected record's exemption, inclusive. Omitted when no end date was recorded.
 * @property-read string|null $evidence_reference Merchant-only reference to supporting evidence recorded at assessment. Buyer views omit it. Never printed on buyer documents.
 * @property-read 'federal_government'|'state_or_local_government'|'tribal_government'|'foreign_diplomat'|'charitable_organization'|'religious_organization'|'educational_organization'|'resale'|'agricultural_production'|'industrial_production'|'direct_pay_permit'|'direct_mail'|'other'|string|null $reason Exemption reason recorded at assessment. Omitted when no reason was recorded.
 * @property-read 'none'|'customer'|'order'|string|null $source The source of the tax exemption assessment. Omitted when the source has not been established.
 * @property-read string|null $start_date First day of the selected record's exemption, inclusive. Omitted when no date was recorded.
 * @property-read bool $tax_exempt Whether this sale is fully exempt, with zero tax and taxability_reason customer_exempt. False when no exemption applied, and when one covers only some of the destinations: reason and coverage then name it, and the rest is taxed.
 */
class OrderTaxExemption extends \Flint\FlintObject
{
    protected const FIELDS = ['certificate_number', 'coverage', 'customer_id', 'customer_tax_exemption_id', 'end_date', 'evidence_reference', 'reason', 'source', 'start_date', 'tax_exempt'];
    protected const TYPES = [
        'coverage' => ['type' => ['all_states' => \Flint\Model\CustomerTaxExemptionCoverageAllStates::class, 'states' => \Flint\Model\CustomerTaxExemptionCoverageStates::class]],
    ] + parent::TYPES;
}
