<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type GetParams array{
 *   resource_type?: 'balance'|'balance_transaction'|'bundle'|'category'|'checkout_session'|'credit_note'|'credit_note_allocation'|'customer'|'delivery_method'|'dispute'|'fraud_warning'|'inventory_count'|'inventory_level'|'inventory_receipt'|'inventory_reservation'|'inventory_reservation_line'|'inventory_transfer'|'invoice'|'invoice_payment_term'|'license_key'|'license_key_activation'|'license_key_pool'|'loyalty_account'|'merchant_billing_balance'|'merchant_billing_invoice'|'merchant_signup'|'modifier'|'modifier_group'|'modifier_set'|'order'|'payment_intent'|'payment_link'|'payment_method'|'payment_method_domain'|'payment_review'|'payout'|'payout_destination'|'payout_settings'|'product'|'product_variant'|'promotion'|'promotion_code'|'quote'|'reader'|'refund'|'return'|'return_activity'|'return_disposition'|'return_inspection'|'return_receipt'|'return_resolution'|'risk_list'|'risk_list_item'|'risk_rule'|'shop'|'subscription'|'subscription_plan'|'test_clock'|'ticket', // Optional resource type. Must match the resource_id prefix when present.
 *   include?: list<'requests'|'webhooks'|'attempts'|'image_mutations'|'license_key_pool_attestations'|'license_key_restriction_changes'>, // Timeline entry groups to include. Defaults to all applicable groups.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   occurred_after?: string|\DateTimeInterface, // Inclusive lower bound on occurred_at.
 *   occurred_before?: string|\DateTimeInterface, // Exclusive upper bound on occurred_at.
 * }
 */
final class ResourceTimelines extends \Flint\Core\Service
{
    /**
     * Get a resource timeline
     *
     * @param GetParams $params
     * @return \Flint\Page<\Flint\Model\ResourceTimelineAPIRequestEntry|\Flint\Model\ResourceTimelineImageMutationEntry|\Flint\Model\ResourceTimelineWebhookDeliveryAttemptEntry|\Flint\Model\ResourceTimelineWebhookEventEntry, \Flint\Model\ResourceTimeline>
     * @throws \Flint\FlintException
     */
    public function get(string $resourceId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/resource-timelines/{resource_id}', [$resourceId], $params, null);
    }
}
