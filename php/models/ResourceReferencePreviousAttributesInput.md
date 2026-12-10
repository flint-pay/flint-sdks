[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ResourceReferencePreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `resource_id` | Optional | string or null | Public Flint ID of the referenced resource. `resource_id`: [declared alternatives](../models/ErrorResourceReferencePreviousAttributesInput.md#errorresourcereferencepreviousattributesinputresource_id). |
| `resource_type` | Optional | string or null | Public resource kind identified by resource_id, such as payment_intent for a payment. Values: [169 declared values](APIRequestLogInput.md#apirequestloginput-resource_type-values). `resource_type`: [declared alternatives](../models/ResourceReferencePreviousAttributesInput.md#resourcereferencepreviousattributesinputresource_type). |

### ResourceReferencePreviousAttributesInput.resource_id

Declared alternatives: [ErrorResourceReferencePreviousAttributesInput.resource_id](../models/ErrorResourceReferencePreviousAttributesInput.md#errorresourcereferencepreviousattributesinputresource_id).

### ResourceReferencePreviousAttributesInput.resource_type

### ResourceReferencePreviousAttributesInput.resource_type variant 1

anyOf variant 1: Public resource kind identified by resource_id, such as payment_intent for a payment..

- Value shape: string. Public resource kind identified by resource_id, such as payment_intent for a payment. Public resource kind identified by resource_id, such as payment_intent for a payment. Example: `"order"`. Values: `"api_key"`, `"api_request_log"`, `"balance"`, `"balance_transaction"`, `"bundle"`, `"bundle_component"`, `"category"`, `"checkout_session"`, `"checkout_session_customer_verification"`, `"credit_note"`, `"credit_note_allocation"`, `"custom_domain"`, `"customer"`, `"customer_address"`, `"customer_deletion_request"`, `"customer_email_preferences"`, `"customer_session"`, `"customer_tax_exemption"`, `"customer_verification"`, `"delivery_choice_group"`, `"delivery_location_set"`, `"delivery_method"`, `"delivery_profile"`, `"delivery_quote"`, `"delivery_rate"`, `"delivery_rate_callback"`, `"delivery_revocation"`, `"delivery_selection"`, `"delivery_zone"`, `"demo_session"`, `"device"`, `"discount"`, `"dispute"`, `"email_change_request"`, `"environment_grant"`, `"file"`, `"flint_wallet"`, `"flint_wallet_card"`, `"fraud_warning"`, `"fulfillment"`, `"fulfillment_event"`, `"fulfillment_notification"`, `"gift_card"`, `"gift_card_funding_disposition"`, `"gift_card_import_allowance"`, `"gift_card_load"`, `"gift_card_notification"`, `"gift_card_redemption"`, `"gift_card_transaction"`, `"image"`, `"import"`, `"import_entry"`, `"inventory_adjustment"`, `"inventory_allocation_policy"`, `"inventory_allocation_policy_revision"`, `"inventory_count"`, `"inventory_item"`, `"inventory_level"`, `"inventory_movement"`, `"inventory_receipt"`, `"inventory_reservation"`, `"inventory_reservation_line"`, `"inventory_transfer"`, `"inventory_transfer_line"`, `"invoice"`, `"invoice_delivery_attempt"`, `"invoice_late_fee"`, `"invoice_line_item"`, `"invoice_manual_payment"`, `"invoice_payment_attempt"`, `"invoice_payment_term"`, `"license_key"`, `"license_key_activation"`, `"license_key_pool"`, `"license_key_pool_key"`, `"location"`, `"loyalty_account"`, `"loyalty_earning_rule"`, `"loyalty_program"`, `"loyalty_reward"`, `"loyalty_transaction"`, `"merchant"`, `"merchant_billing_balance"`, `"merchant_billing_entry"`, `"merchant_billing_invoice"`, `"merchant_signup"`, `"modifier"`, `"modifier_group"`, `"modifier_set"`, `"notification_contact"`, `"order"`, `"order_charge"`, `"order_edit"`, `"order_line_item"`, `"order_line_item_modifier"`, `"order_payment_attempt"`, `"package"`, `"package_item"`, `"partner_app"`, `"partner_app_credential"`, `"partner_app_install"`, `"payment_attempt"`, `"payment_intent"`, `"payment_link"`, `"payment_link_custom_field"`, `"payment_link_line_item"`, `"payment_method"`, `"payment_method_domain"`, `"payment_review"`, `"payment_split"`, `"payout"`, `"payout_destination"`, `"payout_settings"`, `"platform_fee"`, `"platform_fee_balance_transaction"`, `"platform_fee_payout"`, `"price_list"`, `"price_list_price"`, `"product"`, `"product_option"`, `"product_option_value"`, `"product_variant"`, `"promotion"`, `"promotion_code"`, `"purchase_refund_allocation"`, `"reader"`, `"refund"`, `"refund_allocation"`, `"refund_line_item_adjustment"`, `"remembered_buyer"`, `"report"`, `"report_download"`, `"return"`, `"return_activity"`, `"return_disposition"`, `"return_inspection"`, `"return_inspection_line_item"`, `"return_line_item"`, `"return_policy"`, `"return_policy_revision"`, `"return_reason"`, `"return_receipt"`, `"return_receipt_line_item"`, `"return_resolution"`, `"risk_list"`, `"risk_list_item"`, `"risk_rule"`, `"sandbox"`, `"settings"`, `"shipment"`, `"shop"`, `"shop_listing"`, `"subscription"`, `"subscription_delivery_migration"`, `"subscription_line_item"`, `"subscription_offer"`, `"subscription_payment_retry"`, `"subscription_plan"`, `"subscription_plan_line_item"`, `"tax_calculation_callback"`, `"tax_connection"`, `"tax_registration"`, `"test_clock"`, `"ticket"`, `"user"`, `"webhook_delivery"`, `"webhook_endpoint"`, `"webhook_event"`, `"workload_identity"`.

### ResourceReferencePreviousAttributesInput.resource_type variant 2

anyOf variant 2.

- Value shape: null. Public resource kind identified by resource_id, such as payment_intent for a payment. 

