<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   caller_type?: list<'api_key'|'user'|'partner_app_install'|'partner_app'|'checkout_session'|'customer_session'|'invoice'|'quote'|'workload_identity'>, // Filter by one or more caller resource types. Requires developer.request_logs.read. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   caller_id?: string, // Filter by the exact public ID of the caller. Requires developer.request_logs.read.
 *   customer_id?: string, // Filter to requests made with this customer's sessions. Requires developer.request_logs.read.
 *   partner_app_id?: string, // Filter to requests made with this partner app's tokens. For an app your merchant owns, the list covers the app's requests in every merchant that installed it, in the credential's mode; otherwise it covers the credential's environment. Requires developer.request_logs.read.
 *   request_id?: string, // Filter by Flint request ID. To find your own X-Request-Id, use client_request_id.
 *   client_request_id?: string, // Filter by the exact, case-sensitive X-Request-Id you sent.
 *   client_trace_id?: string, // Filter by a W3C traceparent trace ID, 32 lowercase hexadecimal characters, excluding all zeros.
 *   http_method?: list<'GET'|'HEAD'|'POST'|'PUT'|'PATCH'|'DELETE'|'OPTIONS'|'CONNECT'|'TRACE'>, // Filter by HTTP method. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   query?: string, // Case-insensitive substring search on path. The characters %, _, and backslash match literally.
 *   resource_type?: list<'api_key'|'api_request_log'|'balance'|'balance_transaction'|'bundle'|'bundle_component'|'category'|'checkout_session'|'checkout_session_customer_verification'|'credit_note'|'credit_note_allocation'|'custom_domain'|'customer'|'customer_address'|'customer_deletion_request'|'customer_email_preferences'|'customer_session'|'customer_tax_exemption'|'customer_verification'|'delivery_choice_group'|'delivery_location_set'|'delivery_method'|'delivery_profile'|'delivery_quote'|'delivery_rate'|'delivery_rate_callback'|'delivery_revocation'|'delivery_selection'|'delivery_zone'|'demo_session'|'device'|'discount'|'dispute'|'email_change_request'|'environment_grant'|'file'|'flint_wallet'|'flint_wallet_card'|'fraud_warning'|'fulfillment'|'fulfillment_event'|'fulfillment_notification'|'gift_card'|'gift_card_funding_disposition'|'gift_card_import_allowance'|'gift_card_load'|'gift_card_notification'|'gift_card_redemption'|'gift_card_transaction'|'image'|'import'|'import_entry'|'inventory_adjustment'|'inventory_allocation_policy'|'inventory_allocation_policy_revision'|'inventory_count'|'inventory_item'|'inventory_level'|'inventory_movement'|'inventory_receipt'|'inventory_reservation'|'inventory_reservation_line'|'inventory_transfer'|'inventory_transfer_line'|'invoice'|'invoice_delivery_attempt'|'invoice_late_fee'|'invoice_line_item'|'invoice_manual_payment'|'invoice_payment_attempt'|'invoice_payment_term'|'license_key'|'license_key_activation'|'license_key_pool'|'license_key_pool_key'|'location'|'loyalty_account'|'loyalty_earning_rule'|'loyalty_program'|'loyalty_reward'|'loyalty_transaction'|'merchant'|'merchant_billing_balance'|'merchant_billing_entry'|'merchant_billing_invoice'|'merchant_signup'|'modifier'|'modifier_group'|'modifier_set'|'notification_contact'|'order'|'order_charge'|'order_edit'|'order_line_item'|'order_line_item_modifier'|'order_payment_attempt'|'package'|'package_item'|'partner_app'|'partner_app_credential'|'partner_app_install'|'payment_attempt'|'payment_intent'|'payment_link'|'payment_link_custom_field'|'payment_link_line_item'|'payment_method'|'payment_method_domain'|'payment_review'|'payment_split'|'payout'|'payout_destination'|'payout_settings'|'platform_fee'|'platform_fee_balance_transaction'|'platform_fee_payout'|'price_list'|'price_list_price'|'product'|'product_option'|'product_option_value'|'product_variant'|'promotion'|'promotion_code'|'purchase_refund_allocation'|'quote'|'quote_charge'|'quote_discount'|'quote_line_item'|'quote_revision'|'quote_schedule_entry'|'reader'|'refund'|'refund_allocation'|'refund_line_item_adjustment'|'remembered_buyer'|'report'|'report_download'|'return'|'return_activity'|'return_disposition'|'return_inspection'|'return_inspection_line_item'|'return_line_item'|'return_policy'|'return_policy_revision'|'return_reason'|'return_receipt'|'return_receipt_line_item'|'return_resolution'|'risk_list'|'risk_list_item'|'risk_rule'|'sandbox'|'settings'|'shipment'|'shop'|'shop_listing'|'subscription'|'subscription_delivery_migration'|'subscription_line_item'|'subscription_offer'|'subscription_payment_retry'|'subscription_plan'|'subscription_plan_line_item'|'tax_calculation_callback'|'tax_connection'|'tax_registration'|'test_clock'|'ticket'|'user'|'webhook_delivery'|'webhook_endpoint'|'webhook_event'|'workload_identity'>, // Filter by resource type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   resource_id?: string, // Filter by resource ID.
 *   status_bucket?: list<'success'|'client_error'|'server_error'>, // Filter by response status bucket. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 */
final class ApiRequestLogs extends \Flint\Core\Service
{
    /**
     * List API request logs
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\APIRequestLog>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/api-request-logs', [], $params, null);
    }

    /**
     * Get API request log
     *
     * @throws \Flint\FlintException
     */
    public function get(string $apiRequestLogId): \Flint\Model\APIRequestLogDetail
    {
        return $this->api->call('GET /v1/api-request-logs/{api_request_log_id}', [$apiRequestLogId], null, null);
    }
}
