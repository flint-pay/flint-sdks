<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address The merchant's business address.
 * @property-read string|null $api_version Default API version for requests without a Flint-Version header. Shared across live and test environments.
 * @property-read string|null $api_version_changed_at When the merchant's default API version last changed.
 * @property-read string|null $api_version_pinned_at When the merchant's default API version was first set.
 * @property-read string|null $api_version_previous The previous API version after an upgrade. Present for up to 30 days while that version is supported.
 * @property-read string|null $api_version_rollback_expires_at When the 30-day rollback offer expires. Explicit changes to any supported version remain available afterward.
 * @property-read string|null $business_name Business name buyers see on checkout, payment links, and receipts. Once the merchant starts verification, it stays in sync with the business name on the live Stripe account: a change on either side applies, and the latest change wins.
 * @property-read 'individual'|'company'|'non_profit'|'government_entity'|'other'|string|null $business_type Merchant's business type. - `other`: A business type Flint does not map yet.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $email The account's contact email address. A new account starts with the sign-up email. `null` when none is set.
 * @property-read \Flint\Model\ImageAttachment|null $icon A square image, at least 128 by 128 pixels, shown where the store needs a small mark: browser tabs and compact headers.
 * @property-read \Flint\Model\ImageAttachment|null $logo The merchant's public brand mark.
 * @property-read string $merchant_id Stable identifier of the merchant.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read \Flint\Model\PaymentsAccount $payments_account The account payments run on in the environment selected by the credential.
 * @property-read string|null $phone The account's contact phone number, in international format such as +12125551234.
 * @property-read \Flint\Model\MerchantReadiness $readiness Whether the merchant can accept payments and receive payouts, and what is still needed.
 * @property-read 'active'|'suspended'|'restricted'|'closed'|string $status Whether Flint lets the account operate. `readiness` says whether payments and payouts are available.
 * @property-read string|null $support_email Support email address shown to buyers, for example on receipts and checkout.
 * @property-read string|null $support_phone Support phone number shown to buyers, in international format such as +12125551234.
 * @property-read string|null $support_url Support page shown to buyers.
 * @property-read string|null $timezone Business IANA time zone, such as America/New_York. When none was set, Flint saves the zone it infers from live business geography (the business address, the live tax legal address, a live Location, or the live payments account's business address or country) as soon as it can. Until a zone is saved, GET /v1/merchant returns the zone Flint infers and uses for reporting, and merchant webhooks omit the field. Omitted when no zone can be determined. Existing resources keep their saved time zone.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Merchant version. Profile, status, and API version changes advance this version, including business name and business type changes synced from the payment provider. Payments account ownership changes also advance the version. Readiness updates alone do not.
 * @property-read string|null $website_url The business's website.
 */
class Merchant extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'api_version', 'api_version_changed_at', 'api_version_pinned_at', 'api_version_previous', 'api_version_rollback_expires_at', 'business_name', 'business_type', 'created_at', 'email', 'icon', 'logo', 'merchant_id', 'metadata', 'payments_account', 'phone', 'readiness', 'status', 'support_email', 'support_phone', 'support_url', 'timezone', 'updated_at', 'version', 'website_url'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
        'icon' => \Flint\Model\ImageAttachment::class,
        'logo' => \Flint\Model\ImageAttachment::class,
        'metadata' => ['*' => null],
        'payments_account' => \Flint\Model\PaymentsAccount::class,
        'readiness' => \Flint\Model\MerchantReadiness::class,
    ] + parent::TYPES;
}
