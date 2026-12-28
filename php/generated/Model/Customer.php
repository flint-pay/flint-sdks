<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $billing_address The customer's default billing address: a copy of the address of the saved address marked is_default_billing. Read-only; change it through /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location at this address. `null` when no saved address is the billing default.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $customer_id Unique identifier for this customer, prefixed `cus_`.
 * @property-read string|null $customer_since_at When this person became your customer. Null when unset. Available on merchant responses.
 * @property-read string|null $default_invoice_payment_term_id ID of the invoice payment term that applies to this customer's invoices created with `payment_due.type` set to `customer_default`. Absent when none is set.
 * @property-read \Flint\Model\ExpandedPaymentMethodSummary|null $default_payment_method Present only when `expand` includes `default_payment_method`; `null` when expanded and there is no related payment method.
 * @property-read string|null $default_payment_method_id ID of the customer's default off-session payment method. Existing subscriptions keep their own payment_method_id when the default changes. `null` when none is set.
 * @property-read string|null $email Customer email. `null` when the customer has none. Unique among the environment's customers.
 * @property-read string|null $external_reference_id Caller-owned identifier for this customer in an external system. `null` when none is set. Not returned to customer sessions.
 * @property-read string|null $internal_note Internal note about this customer. `null` when none is set. Not returned to customer sessions.
 * @property-read bool|null $is_merchant_verified Flag you set on the customer, for example after checking ID in store. Promotion and delivery rules can match it. Flint does not set it; it is unrelated to customer verifications, which prove a buyer controls an email address.
 * @property-read \Flint\Model\MarketingConsent|null $marketing_consent Current consent to receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal retains the grant evidence.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string|null $name Customer name. `null` when none is set.
 * @property-read \Flint\Model\CustomerOnAccount $on_account The customer’s approval and credit limit for orders placed on account.
 * @property-read 'flint'|'provider_dashboard'|'imported'|string $origin `flint` for a customer created in Flint, or `imported` for a customer imported from your payment provider account.
 * @property-read string|null $phone Customer phone number. `null` when none is set.
 * @property-read string|null $price_list_id ID of the customer's direct wholesale price list. `null` when none is set. An inactive list can be assigned but does not apply. Not returned to customer sessions.
 * @property-read \Flint\Model\CustomerPurchases|null $purchases Paid order counts, most recent purchase, and settlement totals computed when read. Present when expand includes purchases.
 * @property-read \Flint\Model\CustomerReceivables|null $receivables What this customer owes you on invoices: the outstanding and overdue amounts, one balance per currency. Present only when `expand` includes `receivables`.
 * @property-read string|null $segment Free-form label you assign, such as wholesale, so promotion and delivery rules can match groups of customers. It is not an ID; Flint does not check it against any resource. `null` when none is set. Not returned to customer sessions.
 * @property-read \Flint\Model\Address|null $shipping_address The customer's default shipping address: a copy of the address of the saved address marked is_default_shipping. Read-only; change it through /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved address is the shipping default.
 * @property-read 'active'|'deletion_processing'|'deleted'|string $status Where the customer is in the deletion lifecycle.
 * @property-read bool|null $tax_exempt Whether Flint treats this customer as exempt from tax on their orders, so it skips tax calculation for them. Not returned to customer sessions.
 * @property-read \Flint\Model\TaxIdentity|null $tax_identity Legal name, registered address and tax IDs printed on this customer's invoices and credit notes. `null` when none is set. Always `null` for customer sessions.
 * @property-read string|null $test_clock_id ID of the test clock the customer was created on. The customer and its subscriptions read the clock's `frozen_at` as the current time. Present only for customers created on a test clock. Not returned to customer sessions.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class Customer extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_address', 'created_at', 'customer_id', 'customer_since_at', 'default_invoice_payment_term_id', 'default_payment_method', 'default_payment_method_id', 'email', 'external_reference_id', 'internal_note', 'is_merchant_verified', 'marketing_consent', 'merchant_id', 'metadata', 'name', 'on_account', 'origin', 'phone', 'price_list_id', 'purchases', 'receivables', 'segment', 'shipping_address', 'status', 'tax_exempt', 'tax_identity', 'test_clock_id', 'updated_at', 'version'];
    protected const TYPES = [
        'billing_address' => \Flint\Model\Address::class,
        'default_payment_method' => \Flint\Model\ExpandedPaymentMethodSummary::class,
        'marketing_consent' => \Flint\Model\MarketingConsent::class,
        'metadata' => ['*' => null],
        'on_account' => \Flint\Model\CustomerOnAccount::class,
        'purchases' => \Flint\Model\CustomerPurchases::class,
        'receivables' => \Flint\Model\CustomerReceivables::class,
        'shipping_address' => \Flint\Model\Address::class,
        'tax_identity' => \Flint\Model\TaxIdentity::class,
    ] + parent::TYPES;
}
