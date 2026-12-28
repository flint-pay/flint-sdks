<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When Flint created this permanent fence, as an RFC 3339 timestamp in UTC.
 * @property-read string $delivery_revocation_id Unique ID of this permanent delivery revocation.
 * @property-read \Flint\Model\DeliveryRevocationImpact $estimated_impact Counts of active quotes and provisional selections that depended on the target when the fence was created. Later reads keep these recorded counts.
 * @property-read string|null $merchant_note Optional incident context recorded when this revocation was created.
 * @property-read 'unsafe_configuration'|'location_unavailable'|'credential_compromise'|'legal_requirement'|'other'|string $reason Why the dependency was permanently fenced.
 * @property-read \Flint\Model\DeliveryRevocationTargetDeliveryMethodRevision|\Flint\Model\DeliveryRevocationTargetDeliveryRateCallbackRevision|\Flint\Model\DeliveryRevocationTargetDeliveryRateCallbackSigningKey|\Flint\Model\DeliveryRevocationTargetLocationGeography $target The parent and exact revision, HMAC signing key, or recorded geography version permanently fenced by this revocation.
 */
class DeliveryRevocation extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'delivery_revocation_id', 'estimated_impact', 'merchant_note', 'reason', 'target'];
    protected const TYPES = [
        'estimated_impact' => \Flint\Model\DeliveryRevocationImpact::class,
        'target' => ['target_type' => ['delivery_method_revision' => \Flint\Model\DeliveryRevocationTargetDeliveryMethodRevision::class, 'delivery_rate_callback_revision' => \Flint\Model\DeliveryRevocationTargetDeliveryRateCallbackRevision::class, 'delivery_rate_callback_signing_key' => \Flint\Model\DeliveryRevocationTargetDeliveryRateCallbackSigningKey::class, 'location_geography' => \Flint\Model\DeliveryRevocationTargetLocationGeography::class]],
    ] + parent::TYPES;
}
