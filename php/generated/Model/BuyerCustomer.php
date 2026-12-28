<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $billing_address The customer's default billing address: a copy of the saved address marked is_default_billing. Read-only; change it with is_default_billing through /v1/me/addresses. `null` when no saved address is the billing default.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $customer_id Unique identifier for this customer, prefixed `cus_`.
 * @property-read string|null $default_payment_method_id ID of the customer's default off-session payment method. Existing subscriptions keep their own payment_method_id when the default changes. `null` when none is set.
 * @property-read string|null $email Customer email. `null` when the customer has none. Unique among the environment's customers.
 * @property-read \Flint\Model\MarketingConsent|null $marketing_consent Current consent to receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal retains the grant evidence.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read string|null $name Customer name. `null` when none is set.
 * @property-read 'flint'|'provider_dashboard'|'imported'|string $origin `flint` for a customer created in Flint, or `imported` for a customer imported from your payment provider account.
 * @property-read string|null $phone Customer phone number. `null` when none is set.
 * @property-read \Flint\Model\Address|null $shipping_address The customer's default shipping address: a copy of the saved address marked is_default_shipping. Read-only; change it with is_default_shipping through /v1/me/addresses. `null` when no saved address is the shipping default.
 * @property-read 'active'|'deletion_processing'|'deleted'|string $status Where the customer is in the deletion lifecycle.
 * @property-read null $tax_identity `null` when the caller is a customer session, which never sees the tax identity.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class BuyerCustomer extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_address', 'created_at', 'customer_id', 'default_payment_method_id', 'email', 'marketing_consent', 'merchant_id', 'name', 'origin', 'phone', 'shipping_address', 'status', 'tax_identity', 'updated_at', 'version'];
    protected const TYPES = [
        'billing_address' => \Flint\Model\Address::class,
        'marketing_consent' => \Flint\Model\MarketingConsent::class,
        'shipping_address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
