<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $active_payment_attempt_count Payment attempts in progress on this checkout hostname. `null` when `type` is `customer_account`.
 * @property-read string $created_at When this domain resource was created, in RFC3339 format.
 * @property-read string $custom_domain_id Flint custom domain ID.
 * @property-read list<\Flint\Model\CustomDomainDNSRecord> $dns_records DNS records to add for setup or verification. For an archived hostname, records that can be deleted.
 * @property-read string $hostname Configured hostname, normalized to lowercase without a trailing dot.
 * @property-read string|null $last_checked_at When the domain was last checked, in RFC3339 format; `null` when no check time is available.
 * @property-read string|null $payment_method_domain_id Payment method domain associated with this hostname. `null` when none is reported.
 * @property-read string|null $redirect_expires_at End of the redirect window for an archived hostname. After archive, dns_records lists records you can delete. `null` when the hostname isn't archived.
 * @property-read 'provisioning'|'active'|'attention_required'|'inactive'|'archived'|string $status Current setup and availability state of the hostname. Archived domains retain their resource identity.
 * @property-read 'dns_record_missing'|'dns_record_mismatch'|'ownership_record_missing'|'ownership_record_mismatch'|'caa_record_blocks_certificate'|'proxied_by_another_provider'|'certificate_pending'|'payment_methods_pending'|'custom_domains_inactive'|'other'|null|string|null $status_reason Machine-readable detail for the current status. An active checkout hostname reports payment_methods_pending when its wallets are unavailable. Null when the hostname is archived or has no status detail.
 * @property-read 'checkout'|'customer_account'|string $type Whether the hostname serves checkout pages or the customer account Flint hosts.
 * @property-read string $updated_at When this domain resource was last updated, in RFC3339 format.
 */
class CustomDomain extends \Flint\FlintObject
{
    protected const FIELDS = ['active_payment_attempt_count', 'created_at', 'custom_domain_id', 'dns_records', 'hostname', 'last_checked_at', 'payment_method_domain_id', 'redirect_expires_at', 'status', 'status_reason', 'type', 'updated_at'];
    protected const TYPES = [
        'dns_records' => [\Flint\Model\CustomDomainDNSRecord::class],
    ] + parent::TYPES;
}
