<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\TaxCountryCoverage> $coverage Countries and categories where automatic tax calculates tax, independent of your registrations. Outside it, automatic tax records zero tax, or refuses the sale when you hold a registration in effect for the destination.
 * @property-read string|null $created_at When the connection record was created.
 * @property-read \Flint\Model\TaxConnectionDisclosure $disclosure Current statements the seller must agree to before connecting.
 * @property-read \Flint\Model\Address|null $legal_address Business address used as the tax origin. Before live connect, Flint uses processor-verified onboarding details. If Stripe does not share the legal address, Flint can use a Stripe customer support address with a city, state, and postal code in the account's country. After live connect, it uses the tax account snapshot. In sandboxes, uses an explicit legal_address supplied at connect, otherwise verified live details or the merchant profile, and retains the attested snapshot for retries and reconnects. `null` when no address is available.
 * @property-read string|null $legal_business_name Legal business name verified by the payment processor, which can differ from the merchant-entered Merchant.business_name. Before connect, comes from verified onboarding details; once connected, comes from the tax account snapshot. In sandboxes, uses verified live details when available, otherwise the merchant profile, and retains the connected snapshot. Omitted when no name is available.
 * @property-read \Flint\Model\TaxConnectionSellerAttestation|null $seller_attestation The seller's recorded agreement to the disclosure. `null` when no connect has recorded one.
 * @property-read 'not_connected'|'provisioning'|'active'|'attention_required'|'disabled'|string $status Whether automatic tax is connected and can calculate tax.
 * @property-read 'not_offered'|'business_address_required'|'onboarding_required'|'seller_origin_unsupported'|'tax_category_required'|'registration_required'|'temporarily_unavailable'|'setup_incomplete'|'registration_rejected'|'business_details_changed'|'support_required'|'disconnected'|'other'|null|string|null $status_reason Machine-readable detail for `not_connected` or `attention_required`. `null` when no reason applies. Unknown reasons normalize to `other`.
 * @property-read list<'connect'|'disconnect'|string> $supported_actions Lists connect when setup can complete, including by supplying legal_address in test mode and disconnect when automatic tax can be turned off, based on the connection state for every credential. An empty array means neither action is available. Performing either action requires settings.write.
 * @property-read string|null $tax_connection_id Flint tax connection ID. Present once the first registration or connection creates a record.
 * @property-read string|null $updated_at When the connection record's public state last changed.
 * @property-read int|null $version Current resource version. Send as expected_version to reject a write based on an older version.
 */
class TaxConnection extends \Flint\FlintObject
{
    protected const FIELDS = ['coverage', 'created_at', 'disclosure', 'legal_address', 'legal_business_name', 'seller_attestation', 'status', 'status_reason', 'supported_actions', 'tax_connection_id', 'updated_at', 'version'];
    protected const TYPES = [
        'coverage' => [\Flint\Model\TaxCountryCoverage::class],
        'disclosure' => \Flint\Model\TaxConnectionDisclosure::class,
        'legal_address' => \Flint\Model\Address::class,
        'seller_attestation' => \Flint\Model\TaxConnectionSellerAttestation::class,
    ] + parent::TYPES;
}
