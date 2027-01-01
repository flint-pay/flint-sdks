<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $api_request_log_id Stable identifier of this log entry.
 * @property-read \Flint\Model\ResourceReference|null $caller Who made this request. An API key, workload token, or partner app token records that API key, workload identity, or partner app installation. A Dashboard write, CLI login, or onboarding session records the user. A buyer checkout request records the checkout session. A buyer account request records the customer session. A request made with invoice access records the invoice. Absent when Flint cannot attribute the request.
 * @property-read string|null $client_request_id The caller's X-Request-Id, matched exactly and case-sensitively. Absent when the caller sent none.
 * @property-read string|null $client_trace_id The trace ID from a valid W3C traceparent, for correlation with the caller's tracing. Flint starts its own trace. Absent when no valid traceparent was sent.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $customer_id The customer whose customer session made this request; `caller` is the session. Absent for every other caller.
 * @property-read string|null $error_code The response's top-level error `code`. Absent for successful requests.
 * @property-read string|null $error_summary A concise explanation of why the request failed.
 * @property-read 'authentication_error'|'authorization_error'|'validation_error'|'not_found_error'|'conflict_error'|'rate_limit_error'|'external_service_error'|'timeout_error'|'unavailable_error'|'internal_error'|'protocol_error'|string|null $error_type The error envelope's `type` for this response.
 * @property-read list<string>|null $expand Normalized expand paths Flint applied. Absent when the request did not use expand.
 * @property-read string $http_method HTTP method of the request.
 * @property-read string|null $ip_address The client IP address the request came from. When your server relays a buyer's request, this is your server's address. For a buyer-side caller (a checkout session, customer session, or invoice) it is kept for 30 days and removed when the customer is deleted. Absent when `caller` is absent.
 * @property-read int $latency_milliseconds Time Flint spent handling the request, in milliseconds.
 * @property-read string|null $partner_app_id The partner app whose partner app token made this request; `caller` is the install. Absent for every other caller.
 * @property-read string $path Request path as sent, with real IDs, such as /v1/orders/ord_123.
 * @property-read list<\Flint\Model\APIRequestLogQueryParam> $query_params Query parameters as received, with sensitive values replaced.
 * @property-read string|null $recommended_action The next step to resolve this failure.
 * @property-read string|null $reference_url A Flint guide that explains this failure. Absent when no guide applies.
 * @property-read \Flint\Model\APIRequestLogReproduction $reproduction What you need to resend this request: its method, path, query parameters, headers, body, and a curl command.
 * @property-read \Flint\FlintObject|null $request_body The captured body. A JSON object or array body is returned as redacted JSON. Any other body, or a body Flint truncated or could not parse, is returned as a string. Absent when there was no body or the route does not capture bodies. Requests under /v1/me never store bodies.
 * @property-read array<string, string>|null $request_headers Captured request headers, keyed by header name. Buyer-side callers keep only content metadata, API version, idempotency, request ID, and trace headers; other headers are omitted. For other callers, sensitive values read [REDACTED].
 * @property-read string $request_id Records created before server-minted request IDs keep their original ID.
 * @property-read string|null $requested_api_version The API version Flint resolved for the request.
 * @property-read 'header'|'partner_app'|'merchant'|'current'|string|null $requested_api_version_source Where `requested_api_version` came from. Absent when Flint did not record one.
 * @property-read string|null $resource_id The ID of the resource the request is about, when Flint can attribute it to one. A failed create can have a `resource_type` and no ID.
 * @property-read 'api_key'|'api_request_log'|'balance'|'balance_transaction'|'bundle'|'bundle_component'|'category'|'checkout_session'|'checkout_session_customer_verification'|'credit_note'|'credit_note_allocation'|'custom_domain'|'customer'|'customer_address'|'customer_deletion_request'|'customer_email_preferences'|'customer_session'|'customer_tax_exemption'|'customer_verification'|'delivery_choice_group'|'delivery_location_set'|'delivery_method'|'delivery_profile'|'delivery_quote'|'delivery_rate'|'delivery_rate_callback'|'delivery_revocation'|'delivery_selection'|'delivery_zone'|'demo_session'|'device'|'discount'|'dispute'|'email_change_request'|'environment_grant'|'file'|'flint_wallet'|'flint_wallet_card'|'fraud_warning'|'fulfillment'|'fulfillment_event'|'fulfillment_notification'|'gift_card'|'gift_card_funding_disposition'|'gift_card_import_allowance'|'gift_card_load'|'gift_card_notification'|'gift_card_redemption'|'gift_card_transaction'|'image'|'import'|'import_entry'|'inventory_adjustment'|'inventory_allocation_policy'|'inventory_allocation_policy_revision'|'inventory_count'|'inventory_item'|'inventory_level'|'inventory_movement'|'inventory_receipt'|'inventory_reservation'|'inventory_reservation_line'|'inventory_transfer'|'inventory_transfer_line'|'invoice'|'invoice_delivery_attempt'|'invoice_late_fee'|'invoice_line_item'|'invoice_manual_payment'|'invoice_payment_attempt'|'invoice_payment_term'|'license_key'|'license_key_activation'|'license_key_pool'|'license_key_pool_key'|'location'|'loyalty_account'|'loyalty_earning_rule'|'loyalty_program'|'loyalty_reward'|'loyalty_transaction'|'merchant'|'merchant_billing_balance'|'merchant_billing_entry'|'merchant_billing_invoice'|'merchant_signup'|'modifier'|'modifier_group'|'modifier_set'|'notification_contact'|'order'|'order_charge'|'order_edit'|'order_line_item'|'order_line_item_modifier'|'order_payment_attempt'|'package'|'package_item'|'partner_app'|'partner_app_credential'|'partner_app_install'|'payment_attempt'|'payment_intent'|'payment_link'|'payment_link_custom_field'|'payment_link_line_item'|'payment_method'|'payment_method_domain'|'payment_review'|'payment_split'|'payout'|'payout_destination'|'payout_settings'|'platform_fee'|'platform_fee_balance_transaction'|'platform_fee_payout'|'price_list'|'price_list_price'|'product'|'product_option'|'product_option_value'|'product_variant'|'promotion'|'promotion_code'|'purchase_refund_allocation'|'quote'|'quote_charge'|'quote_discount'|'quote_line_item'|'quote_revision'|'quote_schedule_entry'|'reader'|'refund'|'refund_allocation'|'refund_line_item_adjustment'|'remembered_buyer'|'report'|'report_download'|'return'|'return_activity'|'return_disposition'|'return_inspection'|'return_inspection_line_item'|'return_line_item'|'return_policy'|'return_policy_revision'|'return_reason'|'return_receipt'|'return_receipt_line_item'|'return_resolution'|'risk_list'|'risk_list_item'|'risk_rule'|'sandbox'|'settings'|'shipment'|'shop'|'shop_listing'|'subscription'|'subscription_delivery_migration'|'subscription_line_item'|'subscription_offer'|'subscription_payment_retry'|'subscription_plan'|'subscription_plan_line_item'|'tax_calculation_callback'|'tax_connection'|'tax_registration'|'test_clock'|'ticket'|'user'|'webhook_delivery'|'webhook_endpoint'|'webhook_event'|'workload_identity'|string|null $resource_type The kind of resource the request is about, when Flint can attribute it to one.
 * @property-read \Flint\FlintObject|null $response_body The captured body. A JSON object or array body is returned as redacted JSON. Any other body, or a body Flint truncated or could not parse, is returned as a string. Absent when there was no body or the route does not capture bodies. Requests under /v1/me never store bodies.
 * @property-read string|null $response_content_type Content-Type of the response.
 * @property-read 'same_request'|'after_refresh'|'none'|string|null $retry Whether sending this request again can succeed, and how. It depends only on code and details[0].reason; the errors reference lists the value for each.
 * @property-read string $route_pattern The matched route as a method and path template, such as `POST /v1/orders`.
 * @property-read string|null $served_api_version The API version Flint used to encode the response.
 * @property-read int $status_code HTTP status Flint returned.
 * @property-read string|null $user_agent The User-Agent header the request sent. For a buyer-side caller it is kept for 30 days and removed when the customer is deleted. Absent when the request sent none or `caller` is absent.
 */
class APIRequestLogDetail extends \Flint\FlintObject
{
    protected const FIELDS = ['api_request_log_id', 'caller', 'client_request_id', 'client_trace_id', 'created_at', 'customer_id', 'error_code', 'error_summary', 'error_type', 'expand', 'http_method', 'ip_address', 'latency_milliseconds', 'partner_app_id', 'path', 'query_params', 'recommended_action', 'reference_url', 'reproduction', 'request_body', 'request_headers', 'request_id', 'requested_api_version', 'requested_api_version_source', 'resource_id', 'resource_type', 'response_body', 'response_content_type', 'retry', 'route_pattern', 'served_api_version', 'status_code', 'user_agent'];
    protected const TYPES = [
        'caller' => \Flint\Model\ResourceReference::class,
        'query_params' => [\Flint\Model\APIRequestLogQueryParam::class],
        'reproduction' => \Flint\Model\APIRequestLogReproduction::class,
        'request_headers' => ['*' => null],
    ] + parent::TYPES;
}
