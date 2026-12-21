import { certifies } from './type-certificate.js';
import { DescriptorSource } from './descriptor-source.js';
import { errorMapping, VALIDATION_MESSAGES, compileRuntimePlan, assertRuntimePlan, isBaseUrlSyntax, FORM_REQUEST_MEDIA, } from './runtime-plan.js';
import { compileCodec, ANY_CODEC, exactValue, wireKind } from './codec-plan.js';
export { directionalSchema } from './codec-plan.js';
const inspectCustom = Symbol.for('nodejs.util.inspect.custom');
function sensitiveKey(key, fields) {
    return fields.includes(key) || /authorization|token|secret|password|api.?key/i.test(key);
}
function inspectResponseObject(value, codec, redactFields, definitions) {
    if (typeof codec.extra === 'object' && !Object.keys(codec.fields ?? {}).length) {
        const sensitiveValues = redactCodec(null, codec, redactFields, definitions) === '[REDACTED]' ||
            redactCodec(null, codec.extra, redactFields, definitions) === '[REDACTED]';
        for (const key of Object.keys(value)) {
            if (!sensitiveValues && !sensitiveKey(key, redactFields))
                continue;
            // Keep a plain record for Fetch and serializers. Ordinary inspection skips getters.
            let field = value[key];
            Object.defineProperty(value, key, {
                enumerable: true,
                configurable: true,
                get: () => field,
                set: (updated) => {
                    field = updated;
                },
            });
        }
        return;
    }
    Object.defineProperty(value, inspectCustom, {
        value: () => redactCodec(value, codec, redactFields, definitions),
    });
}
const resultMetadata = new WeakMap();
function metadata(result) {
    return resultMetadata.get(result) ?? result.lastResponse;
}
function responseResult(data, meta, raw) {
    const result = { data, raw };
    const { url: _, ...info } = meta;
    Object.defineProperty(result, 'lastResponse', {
        value: { ...info, requestIds: meta.requestIds ?? [], body: data },
    });
    resultMetadata.set(result, meta);
    return result;
}
function isErrorObject(value) {
    return (value !== null &&
        typeof value === 'object' &&
        !Array.isArray(value) &&
        !(value instanceof ParsedNumber));
}
const errorCauses = new WeakMap();
const publicErrorDetailsCertificate = {"type":{"kind":"array","element":{"kind":"reference","name":"ErrorDetail"}},"definitions":{"ErrorDetail":{"kind":"record","fields":{"accepted_auth_types":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"allowed_key_modes":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"auth_type":{"type":{"kind":"string"},"optional":true},"available_by_source_type":{"type":{"kind":"record","fields":{},"extra":{"kind":"reference","name":"MoneyValue"}},"optional":true},"available_points":{"type":{"kind":"number"},"optional":true},"available_quantity":{"type":{"kind":"number"},"optional":true},"blocking_resource_count":{"type":{"kind":"number"},"optional":true},"blocking_resources":{"type":{"kind":"array","element":{"kind":"reference","name":"ErrorResourceReference"}},"optional":true},"bundle_component_id":{"type":{"kind":"string"},"optional":true},"capability":{"type":{"kind":"string"},"optional":true},"captured_physical_version":{"type":{"kind":"number"},"optional":true},"closed_reason":{"type":{"kind":"string"},"optional":true},"code":{"type":{"kind":"reference","name":"ErrorDetailCode"},"optional":false},"conflict_type":{"type":{"kind":"string"},"optional":true},"conflicting_fields":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"current_api_version":{"type":{"kind":"string"},"optional":true},"current_count":{"type":{"kind":"number"},"optional":true},"current_delivery_selection_id":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":true},"current_disclosure_version":{"type":{"kind":"string"},"optional":true},"current_interval":{"type":{"kind":"string"},"optional":true},"current_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"current_physical_version":{"type":{"kind":"number"},"optional":true},"current_refund_ids":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"current_resource":{"type":{"kind":"union","members":[{"kind":"intersection","members":[{"kind":"record","fields":{"resource_type":{"type":{"kind":"string"},"optional":false},"resource_id":{"type":{"kind":"string"},"optional":false}}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"ErrorResourceReference"},{"kind":"object"}]}}]},{"kind":"intersection","members":[{"kind":"record","fields":{"fulfillment_id":{"type":{"kind":"string"},"optional":false}}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"Fulfillment"},{"kind":"object"}]}}]},{"kind":"intersection","members":[{"kind":"record","fields":{"shipment_id":{"type":{"kind":"string"},"optional":false}}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"Shipment"},{"kind":"object"}]}}]},{"kind":"intersection","members":[{"kind":"record","fields":{"package_id":{"type":{"kind":"string"},"optional":false}}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"Package"},{"kind":"object"}]}}]},{"kind":"intersection","members":[{"kind":"record","fields":{"custom_domain_id":{"type":{"kind":"string"},"optional":false}}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"CustomDomain"},{"kind":"object"}]}}]},{"kind":"intersection","members":[{"kind":"record","fields":{"delivery_revocation_id":{"type":{"kind":"string"},"optional":false}}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"DeliveryRevocation"},{"kind":"object"}]}}]},{"kind":"record","fields":{},"extra":{"kind":"unknown"}}]},"optional":true},"current_selection_id":{"type":{"kind":"string"},"optional":true},"current_source_observation_sequence":{"type":{"kind":"number"},"optional":true},"current_status":{"type":{"kind":"string"},"optional":true},"current_version":{"type":{"kind":"number"},"optional":true},"delivery_method_id":{"type":{"kind":"string"},"optional":true},"demand_key":{"type":{"kind":"string"},"optional":true},"eligibility_reason":{"type":{"kind":"string"},"optional":true},"expected_attempt_outstanding_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"failure_category":{"type":{"kind":"string"},"optional":true},"failure_code":{"type":{"kind":"string"},"optional":true},"inactive_message":{"type":{"kind":"string"},"optional":true},"inventory_count_line_id":{"type":{"kind":"string"},"optional":true},"inventory_item_id":{"type":{"kind":"string"},"optional":true},"inventory_reservation_line_id":{"type":{"kind":"string"},"optional":true},"latest_status_occurred_at":{"type":{"kind":"string"},"optional":true},"limit":{"type":{"kind":"number"},"optional":true},"location_id":{"type":{"kind":"string"},"optional":true},"location_outcome":{"type":{"kind":"string"},"optional":true},"maximum_frozen_at":{"type":{"kind":"string"},"optional":true},"maximum_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"message":{"type":{"kind":"string"},"optional":false},"minimum_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"minimum_quantity":{"type":{"kind":"number"},"optional":true},"missing_scopes":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"mode":{"type":{"kind":"string"},"optional":true},"order_id":{"type":{"kind":"string"},"optional":true},"order_line_item_id":{"type":{"kind":"string"},"optional":true},"param":{"type":{"kind":"string"},"optional":true},"payment_option":{"type":{"kind":"string"},"optional":true},"previous_key_expires_at":{"type":{"kind":"string"},"optional":true},"quota":{"type":{"kind":"reference","name":"QuotaDetails"},"optional":true},"reason":{"type":{"kind":"string"},"optional":true},"remediation":{"type":{"kind":"reference","name":"ErrorRemediation"},"optional":true},"requested_quantity":{"type":{"kind":"number"},"optional":true},"required_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"required_points":{"type":{"kind":"number"},"optional":true},"required_roles":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"requoted_shipping_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"requoted_tax_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"resets_at":{"type":{"kind":"string"},"optional":true},"resource_id":{"type":{"kind":"string"},"optional":true},"resource_type":{"type":{"kind":"string"},"optional":true},"restrictions":{"type":{"kind":"array","element":{"kind":"reference","name":"GiftCardRestriction"}},"optional":true},"role":{"type":{"kind":"string"},"optional":true},"sandbox_id":{"type":{"kind":"string"},"optional":true},"scope":{"type":{"kind":"string"},"optional":true},"scope_requirement":{"type":{"kind":"reference","name":"ScopeRequirement"},"optional":true},"selectable_resources":{"type":{"kind":"array","element":{"kind":"reference","name":"SelectableErrorResource"}},"optional":true},"shipping_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"shortage_quantity":{"type":{"kind":"number"},"optional":true},"submitted_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"submitted_source_observation_sequence":{"type":{"kind":"number"},"optional":true},"suggestions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"supported_actions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"supported_api_versions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"tax_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"unavailable_reason":{"type":{"kind":"string"},"optional":true},"verification_max_age_seconds":{"type":{"kind":"number"},"optional":true},"verified_at":{"type":{"kind":"string"},"optional":true}}},"MoneyValue":{"kind":"record","fields":{"amount":{"type":{"kind":"integer-string"},"optional":false},"currency":{"type":{"kind":"string"},"optional":false}}},"ErrorResourceReference":{"kind":"record","fields":{"resource_id":{"type":{"kind":"string"},"optional":false},"resource_type":{"type":{"kind":"string"},"optional":false},"status":{"type":{"kind":"string"},"optional":true}}},"ErrorDetailCode":{"kind":"string"},"Fulfillment":{"kind":"record","fields":{"active_hold":{"type":{"kind":"reference","name":"FulfillmentHold"},"optional":true},"automatic_completion_at":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":true},"charges":{"type":{"kind":"array","element":{"kind":"reference","name":"FulfillmentChargeLink"}},"optional":true},"completed_at":{"type":{"kind":"string"},"optional":true},"created_at":{"type":{"kind":"string"},"optional":false},"customer_id":{"type":{"kind":"string"},"optional":true},"delivery_choice_group_id":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":true},"delivery_execution_leg_id":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":true},"delivery_method_id":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":true},"delivery_selection_id":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":true},"device_id":{"type":{"kind":"string"},"optional":true},"digital_details":{"type":{"kind":"reference","name":"DigitalFulfillmentDetails"},"optional":true},"dispatched_at":{"type":{"kind":"string"},"optional":true},"external_reference_id":{"type":{"kind":"string"},"optional":true},"fulfillment_id":{"type":{"kind":"string"},"optional":false},"idempotency_key":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"line_items":{"type":{"kind":"array","element":{"kind":"reference","name":"FulfillmentLineItem"}},"optional":false},"local_delivery_details":{"type":{"kind":"reference","name":"DeliveryFulfillmentDetails"},"optional":true},"location_id":{"type":{"kind":"string"},"optional":true},"metadata":{"type":{"kind":"reference","name":"MetadataMap"},"optional":true},"order":{"type":{"kind":"union","members":[{"kind":"reference","name":"ExpandedOrderSummary"},{"kind":"null"}]},"optional":true},"order_id":{"type":{"kind":"string"},"optional":false},"order_number":{"type":{"kind":"string"},"optional":true},"outcome":{"type":{"kind":"reference","name":"FulfillmentOutcome"},"optional":true},"packages":{"type":{"kind":"array","element":{"kind":"reference","name":"ExpandedPackageSummary"}},"optional":true},"packed_at":{"type":{"kind":"string"},"optional":true},"picked_at":{"type":{"kind":"string"},"optional":true},"pickup_details":{"type":{"kind":"reference","name":"PickupFulfillmentDetails"},"optional":true},"recipient":{"type":{"kind":"reference","name":"FulfillmentRecipient"},"optional":true},"scheduled_start_at":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"service_details":{"type":{"kind":"reference","name":"ServiceFulfillmentDetails"},"optional":true},"shipment_details":{"type":{"kind":"reference","name":"ShipmentFulfillmentDetails"},"optional":true},"shipments":{"type":{"kind":"array","element":{"kind":"reference","name":"ExpandedShipmentSummary"}},"optional":true},"status":{"type":{"kind":"string"},"optional":false},"supported_actions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"terminal_at":{"type":{"kind":"string"},"optional":true},"type":{"type":{"kind":"string"},"optional":false},"updated_at":{"type":{"kind":"string"},"optional":false},"version":{"type":{"kind":"number"},"optional":false}}},"FulfillmentHold":{"kind":"record","fields":{"created_at":{"type":{"kind":"string"},"optional":false},"display_reason":{"type":{"kind":"string"},"optional":true},"held_by":{"type":{"kind":"string"},"optional":true},"initiated_by":{"type":{"kind":"string"},"optional":false},"previous_status":{"type":{"kind":"string"},"optional":false},"reason":{"type":{"kind":"string"},"optional":false},"reason_notes":{"type":{"kind":"string"},"optional":true}}},"FulfillmentChargeLink":{"kind":"record","fields":{"order_charge_id":{"type":{"kind":"string"},"optional":false},"order_id":{"type":{"kind":"string"},"optional":false}}},"DigitalFulfillmentDetails":{"kind":"record","fields":{"delivered_at":{"type":{"kind":"string"},"optional":true},"delivery_url":{"type":{"kind":"string"},"optional":true}}},"FulfillmentLineItem":{"kind":"record","fields":{"bundle_component_id":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"modifiers":{"type":{"kind":"array","element":{"kind":"reference","name":"OrderLineItemModifier"}},"optional":true},"order_id":{"type":{"kind":"string"},"optional":false},"order_line_item_id":{"type":{"kind":"string"},"optional":false},"quantity":{"type":{"kind":"number"},"optional":false},"refunded_quantity":{"type":{"kind":"number"},"optional":false}}},"OrderLineItemModifier":{"kind":"record","fields":{"metadata":{"type":{"kind":"reference","name":"MetadataMap"},"optional":true},"modifier_group_name":{"type":{"kind":"string"},"optional":false},"modifier_id":{"type":{"kind":"string"},"optional":true},"name":{"type":{"kind":"string"},"optional":false},"order_line_item_modifier_id":{"type":{"kind":"string"},"optional":false},"quantity":{"type":{"kind":"number"},"optional":false},"show_on_fulfillment":{"type":{"kind":"boolean"},"optional":false},"show_on_receipt":{"type":{"kind":"boolean"},"optional":false},"source_type":{"type":{"kind":"string"},"optional":false},"text":{"type":{"kind":"reference","name":"TextModifierRequest"},"optional":true},"text_value":{"type":{"kind":"string"},"optional":true},"total_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"unit_price_delta_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false}}},"MetadataMap":{"kind":"record","fields":{},"extra":{"kind":"string"}},"TextModifierRequest":{"kind":"record","fields":{"modifier_group_id":{"type":{"kind":"string"},"optional":false},"value":{"type":{"kind":"string"},"optional":false}}},"DeliveryFulfillmentDetails":{"kind":"record","fields":{"carrier":{"type":{"kind":"string"},"optional":true},"courier_pickup_at":{"type":{"kind":"string"},"optional":true},"courier_pickup_window_duration_seconds":{"type":{"kind":"number"},"optional":true},"courier_provider_name":{"type":{"kind":"string"},"optional":true},"courier_support_phone":{"type":{"kind":"string"},"optional":true},"delivered_at":{"type":{"kind":"string"},"optional":true},"delivery_due_at":{"type":{"kind":"string"},"optional":true},"dispatched_at":{"type":{"kind":"string"},"optional":true},"dropoff_notes":{"type":{"kind":"string"},"optional":true},"external_delivery_id":{"type":{"kind":"string"},"optional":true},"instructions":{"type":{"kind":"string"},"optional":true},"no_contact":{"type":{"kind":"boolean"},"optional":true},"prep_time_duration_seconds":{"type":{"kind":"number"},"optional":true},"ready_at":{"type":{"kind":"string"},"optional":true},"service_area_id":{"type":{"kind":"string"},"optional":true},"timezone":{"type":{"kind":"string"},"optional":true},"tracking_url":{"type":{"kind":"string"},"optional":true},"window_end_at":{"type":{"kind":"string"},"optional":true},"window_start_at":{"type":{"kind":"string"},"optional":true}}},"ExpandedOrderSummary":{"kind":"record","fields":{"buyer_contact":{"type":{"kind":"reference","name":"CheckoutBuyerContact"},"optional":true},"closed_at":{"type":{"kind":"string"},"optional":true},"closed_reason":{"type":{"kind":"string"},"optional":true},"created_at":{"type":{"kind":"string"},"optional":true},"customer_id":{"type":{"kind":"string"},"optional":true},"deferred_promotions":{"type":{"kind":"array","element":{"kind":"reference","name":"DeferredPromotion"}},"optional":false},"fulfillment_status":{"type":{"kind":"string"},"optional":true},"governing_delivery_selection_id":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"is_on_payment_terms":{"type":{"kind":"boolean"},"optional":true},"order_id":{"type":{"kind":"string"},"optional":false},"order_number":{"type":{"kind":"string"},"optional":true},"paid_at":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"payment_intent_ids":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"payment_status":{"type":{"kind":"string"},"optional":false},"placed_on_account_at":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"pricing_amounts":{"type":{"kind":"reference","name":"PricingAmounts"},"optional":false},"refund_status":{"type":{"kind":"string"},"optional":false},"settlement_amounts":{"type":{"kind":"reference","name":"OrderSettlementAmounts"},"optional":false},"status":{"type":{"kind":"string"},"optional":false},"supported_actions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"updated_at":{"type":{"kind":"string"},"optional":true}}},"CheckoutBuyerContact":{"kind":"record","fields":{"accepts_marketing":{"type":{"kind":"boolean"},"optional":true},"company_name":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":true},"email":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"is_email_cleared":{"type":{"kind":"boolean"},"optional":false},"is_phone_cleared":{"type":{"kind":"boolean"},"optional":false},"phone":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"updated_at":{"type":{"kind":"string"},"optional":true}}},"DeferredPromotion":{"kind":"record","fields":{"customer_facing_name":{"type":{"kind":"string"},"optional":false},"deferred_promotion_id":{"type":{"kind":"string"},"optional":false},"promotion_code":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"promotion_id":{"type":{"kind":"string"},"optional":false}}},"PricingAmounts":{"kind":"record","fields":{"additive_tax_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"charge_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"discount_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"inclusive_tax_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"invoice_late_fee_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"late_fee_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"requested_tip_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"subtotal_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"tax_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"total_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false}}},"OrderSettlementAmounts":{"kind":"intersection","members":[{"kind":"record","fields":{"dispute_lost_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"disputed_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"exchange_refundable_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"net_collected_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"overpaid_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"pending_refund_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"released_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"remaining_refundable_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"removed_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"settled_tip_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"subscription_credit_refundable_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"outstanding_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"paid_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"refunded_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"written_off_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false}}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"SettlementAmounts"},{"kind":"object"}]}}]},"SettlementAmounts":{"kind":"record","fields":{"outstanding_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"paid_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"refunded_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"written_off_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false}}},"FulfillmentOutcome":{"kind":"record","fields":{"notes":{"type":{"kind":"string"},"optional":true},"occurred_at":{"type":{"kind":"string"},"optional":false},"outcome_type":{"type":{"kind":"string"},"optional":false},"reason":{"type":{"kind":"string"},"optional":false}}},"ExpandedPackageSummary":{"kind":"record","fields":{"carrier":{"type":{"kind":"string"},"optional":true},"created_at":{"type":{"kind":"string"},"optional":true},"delivered_at":{"type":{"kind":"string"},"optional":true},"expected_delivery_at":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":true},"fulfillment_id":{"type":{"kind":"string"},"optional":false},"package_id":{"type":{"kind":"string"},"optional":false},"service_code":{"type":{"kind":"string"},"optional":true},"shipment_id":{"type":{"kind":"string"},"optional":false},"shipped_at":{"type":{"kind":"string"},"optional":true},"status":{"type":{"kind":"string"},"optional":false},"supported_actions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"tracking_number":{"type":{"kind":"string"},"optional":true},"tracking_url":{"type":{"kind":"string"},"optional":true},"updated_at":{"type":{"kind":"string"},"optional":true},"version":{"type":{"kind":"number"},"optional":false}}},"PickupFulfillmentDetails":{"kind":"record","fields":{"address":{"type":{"kind":"reference","name":"Address"},"optional":true},"curbside_instructions":{"type":{"kind":"string"},"optional":true},"customer_arrived_at":{"type":{"kind":"string"},"optional":true},"instructions":{"type":{"kind":"string"},"optional":true},"location_name":{"type":{"kind":"string"},"optional":true},"picked_up_at":{"type":{"kind":"string"},"optional":true},"pickup_due_at":{"type":{"kind":"string"},"optional":true},"pickup_mode":{"type":{"kind":"string"},"optional":true},"pickup_window_duration_seconds":{"type":{"kind":"number"},"optional":true},"prep_time_duration_seconds":{"type":{"kind":"number"},"optional":true},"ready_at":{"type":{"kind":"string"},"optional":true},"timezone":{"type":{"kind":"string"},"optional":true},"vehicle_description":{"type":{"kind":"string"},"optional":true},"window_end_at":{"type":{"kind":"string"},"optional":true},"window_start_at":{"type":{"kind":"string"},"optional":true}}},"Address":{"kind":"record","fields":{"city":{"type":{"kind":"string"},"optional":true},"country":{"type":{"kind":"string"},"optional":false},"line1":{"type":{"kind":"string"},"optional":true},"line2":{"type":{"kind":"string"},"optional":true},"postal_code":{"type":{"kind":"string"},"optional":true},"state":{"type":{"kind":"string"},"optional":true}}},"FulfillmentRecipient":{"kind":"record","fields":{"address":{"type":{"kind":"reference","name":"Address"},"optional":true},"email":{"type":{"kind":"string"},"optional":true},"instructions":{"type":{"kind":"string"},"optional":true},"name":{"type":{"kind":"string"},"optional":true},"phone":{"type":{"kind":"string"},"optional":true}}},"ServiceFulfillmentDetails":{"kind":"record","fields":{"completed_at":{"type":{"kind":"string"},"optional":true},"notes":{"type":{"kind":"string"},"optional":true},"scheduled_end_at":{"type":{"kind":"string"},"optional":true},"scheduled_start_at":{"type":{"kind":"string"},"optional":true},"timezone":{"type":{"kind":"string"},"optional":true}}},"ShipmentFulfillmentDetails":{"kind":"record","fields":{"shipped_at":{"type":{"kind":"string"},"optional":true},"timezone":{"type":{"kind":"string"},"optional":true},"window_end_at":{"type":{"kind":"string"},"optional":true},"window_start_at":{"type":{"kind":"string"},"optional":true}}},"ExpandedShipmentSummary":{"kind":"record","fields":{"created_at":{"type":{"kind":"string"},"optional":true},"delivered_at":{"type":{"kind":"string"},"optional":true},"direction":{"type":{"kind":"string"},"optional":false},"fulfillment_id":{"type":{"kind":"string"},"optional":false},"handed_off_at":{"type":{"kind":"string"},"optional":true},"package_count":{"type":{"kind":"number"},"optional":false},"return_id":{"type":{"kind":"string"},"optional":true},"shipment_id":{"type":{"kind":"string"},"optional":false},"shipped_at":{"type":{"kind":"string"},"optional":true},"status":{"type":{"kind":"string"},"optional":false},"supported_actions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"updated_at":{"type":{"kind":"string"},"optional":true}}},"Shipment":{"kind":"reference","name":"@435"},"@435":{"kind":"record","fields":{"created_at":{"type":{"kind":"string"},"optional":false},"delivered_at":{"type":{"kind":"string"},"optional":true},"direction":{"type":{"kind":"string"},"optional":false},"external_reference_id":{"type":{"kind":"string"},"optional":true},"external_system":{"type":{"kind":"string"},"optional":true},"fulfillment_id":{"type":{"kind":"string"},"optional":false},"handed_off_at":{"type":{"kind":"string"},"optional":true},"metadata":{"type":{"kind":"reference","name":"MetadataMap"},"optional":true},"order":{"type":{"kind":"union","members":[{"kind":"reference","name":"ExpandedOrderSummary"},{"kind":"null"}]},"optional":true},"order_id":{"type":{"kind":"string"},"optional":false},"package_count":{"type":{"kind":"number"},"optional":false},"packages":{"type":{"kind":"array","element":{"kind":"reference","name":"ExpandedPackageSummary"}},"optional":true},"return_id":{"type":{"kind":"string"},"optional":true},"return_line_items":{"type":{"kind":"array","element":{"kind":"reference","name":"ReturnHandoffRequirementLineItem"}},"optional":true},"shipment_id":{"type":{"kind":"string"},"optional":false},"shipped_at":{"type":{"kind":"string"},"optional":true},"status":{"type":{"kind":"string"},"optional":false},"supported_actions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":false},"updated_at":{"type":{"kind":"string"},"optional":false},"version":{"type":{"kind":"number"},"optional":false}}},"ReturnHandoffRequirementLineItem":{"kind":"record","fields":{"quantity":{"type":{"kind":"number"},"optional":false},"return_id":{"type":{"kind":"string"},"optional":false},"return_line_item_id":{"type":{"kind":"string"},"optional":false}}},"Package":{"kind":"reference","name":"@318"},"@318":{"kind":"record","fields":{"carrier":{"type":{"kind":"string"},"optional":true},"created_at":{"type":{"kind":"string"},"optional":false},"delivered_at":{"type":{"kind":"string"},"optional":true},"dimensions":{"type":{"kind":"reference","name":"Dimensions"},"optional":true},"expected_delivery_at":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":true},"external_reference_id":{"type":{"kind":"string"},"optional":true},"external_system":{"type":{"kind":"string"},"optional":true},"fulfillment_id":{"type":{"kind":"string"},"optional":false},"label_url":{"type":{"kind":"string"},"optional":true},"metadata":{"type":{"kind":"reference","name":"MetadataMap"},"optional":true},"order":{"type":{"kind":"union","members":[{"kind":"reference","name":"ExpandedOrderSummary"},{"kind":"null"}]},"optional":true},"order_id":{"type":{"kind":"string"},"optional":false},"package_id":{"type":{"kind":"string"},"optional":false},"return_id":{"type":{"kind":"string"},"optional":true},"return_line_items":{"type":{"kind":"array","element":{"kind":"reference","name":"ReturnHandoffRequirementLineItem"}},"optional":true},"service_code":{"type":{"kind":"string"},"optional":true},"shipment_id":{"type":{"kind":"string"},"optional":false},"shipped_at":{"type":{"kind":"string"},"optional":true},"status":{"type":{"kind":"string"},"optional":false},"status_reason":{"type":{"kind":"string"},"optional":true},"supported_actions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":false},"tracking_number":{"type":{"kind":"string"},"optional":true},"tracking_url":{"type":{"kind":"string"},"optional":true},"updated_at":{"type":{"kind":"string"},"optional":false},"version":{"type":{"kind":"number"},"optional":false},"weight":{"type":{"kind":"reference","name":"Weight"},"optional":true}}},"Dimensions":{"kind":"record","fields":{"height":{"type":{"kind":"number"},"optional":false},"length":{"type":{"kind":"number"},"optional":false},"unit":{"type":{"kind":"string"},"optional":false},"width":{"type":{"kind":"number"},"optional":false}}},"Weight":{"kind":"record","fields":{"unit":{"type":{"kind":"string"},"optional":false},"value":{"type":{"kind":"number"},"optional":false}}},"CustomDomain":{"kind":"reference","name":"@79"},"@79":{"kind":"record","fields":{"active_payment_attempt_count":{"type":{"kind":"union","members":[{"kind":"number"},{"kind":"null"}]},"optional":false},"created_at":{"type":{"kind":"string"},"optional":false},"custom_domain_id":{"type":{"kind":"string"},"optional":false},"dns_records":{"type":{"kind":"array","element":{"kind":"reference","name":"CustomDomainDNSRecord"}},"optional":false},"hostname":{"type":{"kind":"string"},"optional":false},"last_checked_at":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"payment_method_domain_id":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"redirect_expires_at":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"status":{"type":{"kind":"string"},"optional":false},"status_reason":{"type":{"kind":"reference","name":"@78"},"optional":false},"type":{"type":{"kind":"string"},"optional":false},"updated_at":{"type":{"kind":"string"},"optional":false}}},"CustomDomainDNSRecord":{"kind":"record","fields":{"name":{"type":{"kind":"string"},"optional":false},"type":{"type":{"kind":"string"},"optional":false},"value":{"type":{"kind":"string"},"optional":false}}},"@78":{"kind":"union","members":[{"kind":"literal","value":"dns_record_missing"},{"kind":"literal","value":"dns_record_mismatch"},{"kind":"literal","value":"ownership_record_missing"},{"kind":"literal","value":"ownership_record_mismatch"},{"kind":"literal","value":"caa_record_blocks_certificate"},{"kind":"literal","value":"proxied_by_another_provider"},{"kind":"literal","value":"certificate_pending"},{"kind":"literal","value":"payment_methods_pending"},{"kind":"literal","value":"custom_domains_inactive"},{"kind":"literal","value":"other"},{"kind":"null"},{"kind":"string"},{"kind":"null"}]},"DeliveryRevocation":{"kind":"reference","name":"@150"},"@150":{"kind":"record","fields":{"created_at":{"type":{"kind":"string"},"optional":false},"delivery_revocation_id":{"type":{"kind":"string"},"optional":false},"estimated_impact":{"type":{"kind":"reference","name":"DeliveryRevocationImpact"},"optional":false},"merchant_note":{"type":{"kind":"string"},"optional":true},"reason":{"type":{"kind":"string"},"optional":false},"target":{"type":{"kind":"reference","name":"DeliveryRevocationTarget"},"optional":false}}},"DeliveryRevocationImpact":{"kind":"record","fields":{"active_quote_count":{"type":{"kind":"number"},"optional":false},"current_selection_count":{"type":{"kind":"number"},"optional":false}}},"DeliveryRevocationTarget":{"kind":"intersection","members":[{"kind":"record","fields":{"delivery_method_id":{"type":{"kind":"string"},"optional":true},"delivery_method_revision_id":{"type":{"kind":"string"},"optional":true},"delivery_rate_callback_id":{"type":{"kind":"string"},"optional":true},"delivery_rate_callback_revision_id":{"type":{"kind":"string"},"optional":true},"delivery_rate_callback_signing_key_id":{"type":{"kind":"string"},"optional":true},"location_geography_version":{"type":{"kind":"number"},"optional":true},"location_id":{"type":{"kind":"string"},"optional":true},"target_type":{"type":{"kind":"string"},"optional":false}}},{"kind":"union","members":[{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"DeliveryRevocationTargetLocationGeography"},{"kind":"object"}]}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"DeliveryRevocationTargetDeliveryRateCallbackSigningKey"},{"kind":"object"}]}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"DeliveryRevocationTargetDeliveryRateCallbackRevision"},{"kind":"object"}]}},{"kind":"nonarray","value":{"kind":"intersection","members":[{"kind":"reference","name":"DeliveryRevocationTargetDeliveryMethodRevision"},{"kind":"object"}]}},{"kind":"record","fields":{},"extra":{"kind":"unknown"}}]}]},"DeliveryRevocationTargetLocationGeography":{"kind":"record","fields":{"location_geography_version":{"type":{"kind":"number"},"optional":false},"location_id":{"type":{"kind":"string"},"optional":false},"target_type":{"type":{"kind":"string"},"optional":false}}},"DeliveryRevocationTargetDeliveryRateCallbackSigningKey":{"kind":"record","fields":{"delivery_rate_callback_id":{"type":{"kind":"string"},"optional":false},"delivery_rate_callback_signing_key_id":{"type":{"kind":"string"},"optional":false},"target_type":{"type":{"kind":"string"},"optional":false}}},"DeliveryRevocationTargetDeliveryRateCallbackRevision":{"kind":"record","fields":{"delivery_rate_callback_id":{"type":{"kind":"string"},"optional":false},"delivery_rate_callback_revision_id":{"type":{"kind":"string"},"optional":false},"target_type":{"type":{"kind":"string"},"optional":false}}},"DeliveryRevocationTargetDeliveryMethodRevision":{"kind":"record","fields":{"delivery_method_id":{"type":{"kind":"string"},"optional":false},"delivery_method_revision_id":{"type":{"kind":"string"},"optional":false},"target_type":{"type":{"kind":"string"},"optional":false}}},"QuotaDetails":{"kind":"record","fields":{"limit_bytes":{"type":{"kind":"number"},"optional":false},"next_expiration_at":{"type":{"kind":"string"},"optional":true},"ready_unattached_bytes":{"type":{"kind":"number"},"optional":false},"reserved_bytes":{"type":{"kind":"number"},"optional":false},"resource":{"type":{"kind":"string"},"optional":false},"used_bytes":{"type":{"kind":"number"},"optional":false}}},"ErrorRemediation":{"kind":"record","fields":{"next_actions":{"type":{"kind":"array","element":{"kind":"reference","name":"NextAction"}},"optional":true},"next_steps":{"type":{"kind":"string"},"optional":true},"retry":{"type":{"kind":"string"},"optional":false}}},"NextAction":{"kind":"record","fields":{"action_type":{"type":{"kind":"string"},"optional":false},"expires_at":{"type":{"kind":"string"},"optional":true},"merchant_account_session":{"type":{"kind":"reference","name":"ReadinessMerchantAccountSession"},"optional":true},"method":{"type":{"kind":"string"},"optional":true},"reason_code":{"type":{"kind":"string"},"optional":true},"reason_message":{"type":{"kind":"string"},"optional":true},"required_fields":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"required_scope":{"type":{"kind":"string"},"optional":true},"requires_human_confirmation":{"type":{"kind":"boolean"},"optional":true},"suggested_delay_milliseconds":{"type":{"kind":"number"},"optional":true},"target_resource":{"type":{"kind":"reference","name":"ResourceReference"},"optional":true},"url":{"type":{"kind":"string"},"optional":true}}},"ReadinessMerchantAccountSession":{"kind":"record","fields":{"collection_strategy":{"type":{"kind":"string"},"optional":false},"components":{"type":{"kind":"array","element":{"kind":"string"}},"optional":false},"future_requirements":{"type":{"kind":"string"},"optional":false},"targeted_requirements":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true}}},"ResourceReference":{"kind":"record","fields":{"resource_id":{"type":{"kind":"string"},"optional":false},"resource_type":{"type":{"kind":"string"},"optional":false}}},"GiftCardRestriction":{"kind":"record","fields":{"dispute_id":{"type":{"kind":"string"},"optional":true},"dispute_status":{"type":{"kind":"string"},"optional":true},"reason":{"type":{"kind":"string"},"optional":true},"type":{"type":{"kind":"string"},"optional":false}}},"ScopeRequirement":{"kind":"record","fields":{"mode":{"type":{"kind":"string"},"optional":false},"scopes":{"type":{"kind":"array","element":{"kind":"string"}},"optional":false}}},"SelectableErrorResource":{"kind":"record","fields":{"amount_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"display_name":{"type":{"kind":"string"},"optional":true},"last_payment_error":{"type":{"kind":"reference","name":"PaymentErrorSummary"},"optional":true},"payment_collection":{"type":{"kind":"reference","name":"PaymentCollection"},"optional":true},"resource_id":{"type":{"kind":"string"},"optional":false},"resource_type":{"type":{"kind":"string"},"optional":false},"status":{"type":{"kind":"string"},"optional":true},"supported_actions":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"tip_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true}}},"PaymentErrorSummary":{"kind":"record","fields":{"code":{"type":{"kind":"string"},"optional":false},"failed_at":{"type":{"kind":"string"},"optional":false},"message":{"type":{"kind":"string"},"optional":false},"remediation":{"type":{"kind":"reference","name":"ErrorRemediation"},"optional":false}}},"PaymentCollection":{"kind":"record","fields":{"expected_outstanding_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"stripe":{"type":{"kind":"reference","name":"PaymentCollectionStripe"},"optional":true}}},"PaymentCollectionStripe":{"kind":"record","fields":{"account_id":{"type":{"kind":"union","members":[{"kind":"string"},{"kind":"null"}]},"optional":false},"elements":{"type":{"kind":"reference","name":"PaymentCollectionStripeElements"},"optional":true},"on_behalf_of":{"type":{"kind":"string"},"optional":true},"publishable_key":{"type":{"kind":"string"},"optional":true},"return_url":{"type":{"kind":"string"},"optional":true}}},"PaymentCollectionStripeElements":{"kind":"record","fields":{"amount_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":true},"capture_method":{"type":{"kind":"string"},"optional":true},"digital_wallets":{"type":{"kind":"array","element":{"kind":"string"}},"optional":true},"mode":{"type":{"kind":"string"},"optional":false},"next_step":{"type":{"kind":"string"},"optional":false},"payment_method_creation":{"type":{"kind":"string"},"optional":false},"payment_method_options":{"type":{"kind":"record","fields":{},"extra":{"kind":"unknown"}},"optional":true},"payment_method_types":{"type":{"kind":"array","element":{"kind":"string"}},"optional":false},"payment_options":{"type":{"kind":"array","element":{"kind":"string"}},"optional":false},"selectable_payment_intents":{"type":{"kind":"array","element":{"kind":"reference","name":"SelectableOrderPaymentIntent"}},"optional":true},"submit_to":{"type":{"kind":"string"},"optional":false}}},"SelectableOrderPaymentIntent":{"kind":"record","fields":{"amount_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false},"last_payment_error":{"type":{"kind":"reference","name":"PaymentErrorSummary"},"optional":true},"payment_collection":{"type":{"kind":"reference","name":"PaymentCollection"},"optional":true},"payment_intent_id":{"type":{"kind":"string"},"optional":false},"status":{"type":{"kind":"string"},"optional":false},"tip_money":{"type":{"kind":"reference","name":"MoneyValue"},"optional":false}}}}};
/** SDK failure with flattened call context. */
export class SdkError extends Error {
    code;
    param;
    operation;
    outcome;
    retryAllowed;
    status;
    requestId;
    requestIds;
    idempotencyKey;
    attempts;
    durationMs;
    retryAfterMs;
    headers;
    raw;
    constructor(message, init = {}) {
        super(message);
        this.code = init.code ?? '';
        this.outcome = init.outcome ?? 'not_sent';
        this.retryAllowed = init.retryAllowed ?? false;
        this.requestIds = [...(init.requestIds ?? (init.requestId ? [init.requestId] : []))];
        this.attempts = init.attempts ?? 0;
        this.headers = init.headers ?? {};
        for (const key of [
            'param',
            'operation',
            'status',
            'requestId',
            'idempotencyKey',
            'durationMs',
            'retryAfterMs',
            'raw',
        ])
            if (init[key] !== undefined)
                Object.defineProperty(this, key, {
                    value: init[key],
                    writable: true,
                    configurable: true,
                    enumerable: key !== 'raw',
                });
        if ('cause' in init)
            errorCauses.set(this, init.cause);
        Object.defineProperty(this, 'cause', {
            configurable: true,
            get: () => errorCauses.get(this),
            set: (value) => errorCauses.set(this, value),
        });
        Object.defineProperty(this, 'headers', { enumerable: false });
        Object.defineProperty(this, 'raw', { enumerable: false });
        this.name = errorNames.get(new.target) ?? new.target.name;
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            code: this.code,
            ...(this.param !== undefined ? { param: this.param } : {}),
            operation: this.operation ?? null,
            outcome: this.outcome,
            retryAllowed: this.retryAllowed,
            status: this.status ?? null,
            requestId: this.requestId ?? null,
            requestIds: this.requestIds,
            idempotencyKey: this.idempotencyKey ?? null,
            attempts: this.attempts,
            retryAfterMs: this.retryAfterMs ?? null,
            ...(this instanceof errors.ApiError
                ? {
                    type: this.type ?? null,
                    param: this.param ?? null,
                    errorSource: this.errorSource ?? null,
                    docUrl: this.docUrl ?? null,
                    remediation: this.remediation ?? null,
                    details: this.details,
                }
                : {}),
            ...(this instanceof errors.InvalidInputError ? { details: this.details } : {}),
            ...(this instanceof errors.PaginationLimitError
                ? { nextPageToken: this.nextPageToken, pages: this.pages }
                : {}),
            cause: this.cause instanceof Error
                ? {
                    name: this.cause instanceof TypeError
                        ? 'TypeError'
                        : this.cause instanceof SyntaxError
                            ? 'SyntaxError'
                            : 'Error',
                    code: transportCode(this.cause) ?? null,
                }
                : null,
            stack: this.stack ?? null,
        };
    }
    [inspectCustom]() {
        return this.toJSON();
    }
}
const BaseSdkError = SdkError;
export var errors;
(function (errors) {
    errors.SdkError = BaseSdkError;
    class ApiError extends BaseSdkError {
        details;
        type;
        errorSource;
        docUrl;
        requestLogUrl;
        remediation;
        body;
        constructor(message, init = {}) {
            super(message, init);
            this.details =
                Array.isArray(init.details) &&
                    (!publicErrorDetailsCertificate || certifies(init.details, publicErrorDetailsCertificate))
                    ? init.details
                    : [];
            for (const key of ['type', 'errorSource', 'docUrl', 'requestLogUrl', 'remediation'])
                if (init[key] !== undefined)
                    Object.defineProperty(this, key, { value: init[key], writable: true, enumerable: true });
            Object.defineProperty(this, 'body', { value: init.body, writable: true, enumerable: false });
        }
    }
    errors.ApiError = ApiError;
    class InvalidRequestError extends ApiError {
    }
    errors.InvalidRequestError = InvalidRequestError;
    class AuthenticationError extends ApiError {
    }
    errors.AuthenticationError = AuthenticationError;
    class PermissionError extends ApiError {
    }
    errors.PermissionError = PermissionError;
    class NotFoundError extends ApiError {
    }
    errors.NotFoundError = NotFoundError;
    class ConflictError extends ApiError {
    }
    errors.ConflictError = ConflictError;
    class RateLimitError extends ApiError {
    }
    errors.RateLimitError = RateLimitError;
    class ServerError extends ApiError {
    }
    errors.ServerError = ServerError;
    class ConnectionError extends BaseSdkError {
    }
    errors.ConnectionError = ConnectionError;
    class TimeoutError extends ConnectionError {
    }
    errors.TimeoutError = TimeoutError;
    class InvalidInputError extends BaseSdkError {
        details;
        constructor(message, init = {}) {
            super(message, { code: 'INVALID_REQUEST', ...init });
            this.details = Array.isArray(init.details)
                ? init.details.filter((detail) => detail &&
                    typeof detail === 'object' &&
                    ['REQUIRED', 'INVALID_VALUE', 'UNKNOWN_FIELD', 'NOT_ALLOWED'].includes(detail.code) &&
                    typeof detail.param === 'string')
                : [];
        }
    }
    errors.InvalidInputError = InvalidInputError;
    class ConfigurationError extends BaseSdkError {
        workloadIdentity;
        constructor(message, init = {}) {
            super(message, init);
            delete this.param;
        }
    }
    errors.ConfigurationError = ConfigurationError;
    class CancelledError extends BaseSdkError {
    }
    errors.CancelledError = CancelledError;
    class UnexpectedResponseError extends BaseSdkError {
        event;
    }
    errors.UnexpectedResponseError = UnexpectedResponseError;
    class WebhookVerificationError extends BaseSdkError {
    }
    errors.WebhookVerificationError = WebhookVerificationError;
    class PaginationLimitError extends BaseSdkError {
        nextPageToken;
        pages;
        constructor(message, init = {}) {
            super(message, { code: 'pagination_limit_exceeded', ...init });
            this.nextPageToken = init.nextPageToken;
            this.pages = init.pages ?? 0;
        }
    }
    errors.PaginationLimitError = PaginationLimitError;
})(errors || (errors = {}));
const errorNames = new Map([
    [SdkError, 'SdkError'],
    ...Object.entries(errors).map(([name, value]) => [value, name]),
]);
const errorKinds = new WeakMap();
const internalKind = (error) => errorKinds.get(error) ?? (error instanceof errors.InvalidInputError ? 'validation' : undefined);
function apiErrorClass(status) {
    if (status === 400 || status === 422)
        return errors.InvalidRequestError;
    if (status === 401)
        return errors.AuthenticationError;
    if (status === 403)
        return errors.PermissionError;
    if (status === 404)
        return errors.NotFoundError;
    if (status === 409 || status === 412)
        return errors.ConflictError;
    if (status === 429)
        return errors.RateLimitError;
    if (status >= 500 && status < 600)
        return errors.ServerError;
    return errors.ApiError;
}
/** Internal migration adapter. Remove kind routing when the call sites migrate. */
export function createSdkError(kind, message, outcome = 'not_sent', retryAllowed = false, meta, code, details, options, raw) {
    const Class = meta &&
        meta.status >= 400 &&
        meta.status < 600 &&
        !['transport', 'timeout', 'deadline', 'cancelled'].includes(kind)
        ? apiErrorClass(meta.status)
        : kind === 'webhook'
            ? errors.WebhookVerificationError
            : kind === 'transport'
                ? errors.ConnectionError
                : kind === 'timeout' || kind === 'deadline'
                    ? errors.TimeoutError
                    : kind === 'cancelled'
                        ? errors.CancelledError
                        : kind === 'protocol' ||
                            kind === 'api' ||
                            (kind === 'destination' && meta !== undefined)
                            ? errors.UnexpectedResponseError
                            : kind === 'authentication' || kind === 'destination'
                                ? errors.ConfigurationError
                                : errors.InvalidInputError;
    if (Class === errors.InvalidInputError && !Array.isArray(details))
        details = [{ code: 'INVALID_VALUE', param: 'body' }];
    const error = new Class(message, {
        ...meta,
        outcome,
        retryAllowed,
        code: code ??
            (kind === 'destination'
                ? 'invalid_destination'
                : kind === 'authentication'
                    ? 'credential_invalid'
                    : Class === errors.InvalidInputError
                        ? 'INVALID_REQUEST'
                        : ''),
        ...(Class === errors.InvalidInputError && Array.isArray(details)
            ? { param: details[0]?.param }
            : {}),
        ...(raw !== undefined ? { raw } : {}),
        ...options,
        ...(Class.prototype instanceof errors.ApiError ||
            Class === errors.ApiError ||
            Class === errors.InvalidInputError
            ? { details }
            : {}),
    });
    if (error instanceof errors.ConfigurationError &&
        details &&
        typeof details === 'object' &&
        'error_description' in details) {
        const { error_description, ...identity } = details;
        error.workloadIdentity = { ...identity, errorDescription: error_description };
    }
    if (error instanceof errors.UnexpectedResponseError &&
        details &&
        typeof details === 'object' &&
        'eventId' in details &&
        typeof details.eventId === 'string' &&
        'position' in details &&
        typeof details.position === 'number')
        error.event = { id: details.eventId, position: details.position };
    errorKinds.set(error, kind);
    if (typeof Error.captureStackTrace === 'function')
        Error.captureStackTrace(error, createSdkError);
    return error;
}
const webhookError = (kind, code, message) => {
    throw createSdkError('webhook', message, 'not_sent', false, undefined, 'webhook_' + code);
};
function webhookHeaderValues(headers, name, optional = false) {
    if (!headers || typeof headers !== 'object' || Array.isArray(headers))
        return webhookError('validation', 'invalid_input', 'Webhook headers must be Headers or a header record');
    const values = [];
    const entries = headers instanceof Headers ? headers.entries() : Object.entries(headers);
    for (const [key, value] of entries) {
        if (key.toLowerCase() !== name.toLowerCase() || value === undefined)
            continue;
        const parts = Array.isArray(value) ? value : [value];
        if (!Array.from(parts).every((part) => typeof part === 'string'))
            return webhookError('validation', 'invalid_input', 'Webhook signing header values must be strings');
        values.push(...parts);
    }
    if (!values.length || values.every((value) => !value.trim())) {
        if (optional)
            return [];
        return webhookError('authentication', 'missing_header', 'Missing webhook signing header: ' + name);
    }
    return values;
}
function webhookScalarHeader(headers, name, timestamp = false) {
    const values = webhookHeaderValues(headers, name);
    const value = values[0];
    if (values.length !== 1 || value === undefined || value.includes(','))
        return webhookError('authentication', timestamp ? 'invalid_timestamp' : 'invalid_signature', 'Webhook signing header must have exactly one value: ' + name);
    return value.trim();
}
const identityTokens = new Map();
const identityFlights = new Map();
const cliTokens = new Map();
const cliFlights = new Map();
// Node 24+ can configure proxying globally; an empty proxyEnv also opts private agents out.
const identityAgentOptions = { keepAlive: false, proxyEnv: {} };
async function identityMetadata(endpoint, headers, context, deadline, method = 'GET') {
    const agent = endpoint.protocol === 'https:'
        ? new (process.getBuiltinModule('https').Agent)(identityAgentOptions)
        : new (process.getBuiltinModule('http').Agent)(identityAgentOptions);
    const controller = new AbortController();
    const abort = () => controller.abort();
    context?.signal?.addEventListener('abort', abort, { once: true });
    if (context?.signal?.aborted || deadline <= performance.now())
        controller.abort();
    const timer = schedule(abort, Math.max(0, Math.min(2000, deadline - performance.now())));
    try {
        // Private agents bypass environment proxies; native HTTP never follows redirects.
        const response = context?.transport && context.transport !== fetch
            ? await abortable(context.transport(endpoint, {
                method,
                headers,
                redirect: 'manual',
                signal: controller.signal,
            }), controller.signal)
            : await new Promise((resolve, reject) => {
                const request = (endpoint.protocol === 'https:'
                    ? process.getBuiltinModule('https')
                    : process.getBuiltinModule('http')).request(endpoint, { method, headers, signal: controller.signal, agent }, (response) => {
                    const chunks = [];
                    let size = 0;
                    response.on('data', (chunk) => {
                        size += chunk.length;
                        if (size > 65536)
                            request.destroy(new Error());
                        else
                            chunks.push(chunk);
                    });
                    response.on('error', reject);
                    response.on('end', () => resolve({
                        status: response.statusCode ?? 0,
                        text: async () => Buffer.concat(chunks).toString('utf8'),
                    }));
                });
                request.on('error', reject);
                request.end();
            });
        if (response.status !== 200)
            throw new Error();
        return await abortable(response.text(), controller.signal);
    }
    finally {
        timer.cancel();
        agent.destroy();
        context?.signal?.removeEventListener('abort', abort);
    }
}
/** Generated package wrappers supply API and environment configuration. */
export function configuredDefaultCredentials(config, baseUrl) {
    return new AmbientCredentialProvider(config, undefined, baseUrl);
}
export function configuredWorkloadIdentityCredentials(config, options, baseUrl) {
    return new AmbientCredentialProvider(config, options, baseUrl);
}
class AmbientCredentialProvider {
    config;
    identity;
    baseUrl;
    #lastCredential;
    #invalidations = new WeakMap();
    constructor(config, identity, baseUrl) {
        this.config = config;
        this.identity = identity;
        this.baseUrl = baseUrl;
    }
    toJSON() {
        return { credentials: '[REDACTED]' };
    }
    [inspectCustom]() {
        return { credentials: '[REDACTED]' };
    }
    canInvalidate(credential = this.#lastCredential) {
        return credential !== undefined && this.#invalidations.has(credential);
    }
    invalidate(credential = this.#lastCredential) {
        if (credential)
            this.#invalidations.get(credential)?.();
    }
    async cliCredential(context, fail) {
        const help = `Set ${this.config.environment.apiKey}, ${this.config.environment.token}, or ${this.config.workloadIdentity.envPrefix}_WORKLOAD_IDENTITY_ID with token/token_file, GitHub permissions: id-token: write, GitLab id_tokens:, Kubernetes projected /var/run/secrets/flint/token, GCP metadata identity, Azure managed identity with OIDC_AUDIENCE, or AWS STS GetWebIdentityToken.`;
        const key = JSON.stringify([
            'cli',
            context?.baseUrl ?? this.baseUrl,
            this.config.workloadIdentity.envPrefix,
            process.env.PATH,
            process.env.FLINT_PROFILE,
            process.env.FLINT_BASE_URL,
        ]);
        const result = (entry) => {
            const credential = {
                value: entry.value,
                ...(entry.expiresAt ? { expiresAt: entry.expiresAt } : {}),
            };
            this.#invalidations.set(credential, () => {
                if (cliTokens.get(key) === entry)
                    cliTokens.delete(key);
            });
            this.#lastCredential = credential;
            return credential;
        };
        const cached = cliTokens.get(key), remaining = cached?.expiresAt ? cached.expiresAt.getTime() - Date.now() : 0;
        if (cached && remaining > 30000 && remaining >= Math.max(60000, cached.lifetime * 0.2))
            return result(cached);
        const existing = cliFlights.get(key);
        if (existing)
            return result(await existing);
        const resolve = async () => {
            const timeout = Math.min(5000, (context?.deadline ?? Infinity) - performance.now());
            if (timeout <= 0 || context?.signal?.aborted)
                return fail('source_unavailable', 'CLI credential request cancelled or expired');
            const output = await new Promise((resolve) => {
                const child = process.getBuiltinModule('child_process').execFile('flint', ['auth', 'token', '--output', 'json'], {
                    encoding: 'utf8',
                    timeout: Math.max(1, Math.ceil(timeout)),
                    maxBuffer: 65536,
                    windowsHide: true,
                    killSignal: 'SIGKILL',
                    ...(context?.signal ? { signal: context.signal } : {}),
                }, (error, stdout, stderr) => resolve({ ok: !error, missing: error?.code === 'ENOENT', stdout, stderr }));
                child.stdin?.end();
            });
            if (output.missing)
                return fail('no_credentials', 'No CLI session: install flint and run flint auth login. ' + help);
            if (!output.ok && (output.stderr + output.stdout).includes('API_KEY_REQUIRED'))
                return fail('no_credentials', 'Run flint auth login. ' + help);
            if (!output.ok)
                return fail('source_unavailable', output.stderr.includes('API_KEY_NOT_EXPORTABLE') ||
                    output.stdout.includes('API_KEY_NOT_EXPORTABLE')
                    ? 'API_KEY_NOT_EXPORTABLE: run flint auth login or configure workload identity; API keys cannot be exported'
                    : 'flint auth token failed; run flint auth login or disable CLI credentials. ' + help);
            let payload;
            try {
                payload = JSON.parse(output.stdout);
            }
            catch {
                return fail('source_unavailable', 'Invalid flint auth token JSON response');
            }
            if (!payload ||
                typeof payload !== 'object' ||
                !('access_token' in payload) ||
                typeof payload.access_token !== 'string' ||
                !payload.access_token.trim() ||
                /[\r\n]/.test(payload.access_token) ||
                !('token_type' in payload) ||
                payload.token_type !== 'Bearer')
                return fail('source_unavailable', 'Invalid flint auth token response');
            if (/^flint_(test|live)_/.test(payload.access_token))
                return fail('source_unavailable', 'API_KEY_NOT_EXPORTABLE: the CLI must export an OAuth or workload identity bearer token');
            const expiresAt = 'expires_at' in payload
                ? new Date(typeof payload.expires_at === 'string' ? payload.expires_at : '')
                : undefined;
            if (expiresAt &&
                (!Number.isFinite(expiresAt.getTime()) || expiresAt.getTime() <= Date.now() + 30000))
                return fail('source_unavailable', 'CLI access token is expired or has an invalid expiry');
            return {
                value: payload.access_token,
                ...(expiresAt ? { expiresAt } : {}),
                lifetime: expiresAt ? expiresAt.getTime() - Date.now() : 0,
            };
        };
        const flight = resolve();
        cliFlights.set(key, flight);
        try {
            const entry = await flight;
            if (entry.expiresAt)
                cliTokens.set(key, entry);
            return result(entry);
        }
        finally {
            cliFlights.delete(key);
        }
    }
    async getCredential(context) {
        const env = this.config.environment;
        const prefix = this.config.workloadIdentity.envPrefix;
        const read = (suffix) => process.env[prefix + '_' + suffix] || undefined;
        const id = this.identity?.workloadIdentityId ?? read('WORKLOAD_IDENTITY_ID');
        let source = this.identity?.source ?? read('OIDC_SOURCE') ?? 'auto';
        let claims = {};
        let subject = '';
        const responseTokens = new Set();
        const clean = (value) => {
            let text = typeof value === 'string' ? value : (JSON.stringify(value) ?? '');
            for (const token of [
                subject,
                ...responseTokens,
                process.env[env.apiKey],
                process.env[env.token],
                process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN,
                process.env.IDENTITY_HEADER,
                process.env.AWS_SECRET_ACCESS_KEY,
                process.env.AWS_SESSION_TOKEN,
                process.env.AWS_CONTAINER_AUTHORIZATION_TOKEN,
                read('OIDC_TOKEN'),
            ])
                if (token)
                    for (const encoded of [token, encodeURIComponent(token)])
                        text = text.split(encoded).join('[REDACTED]');
            return text
                .replace(/eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, '[REDACTED]')
                .slice(0, 2048);
        };
        const fail = (reason, description = '') => {
            const details = {
                reason,
                source: clean(source),
                workloadIdentityId: clean(id ?? ''),
                iss: clean(claims.iss),
                sub: clean(claims.sub),
                aud: clean(claims.aud),
                error_description: clean(description),
            };
            throw createSdkError('authentication', clean(JSON.stringify(details)), 'not_sent', false, undefined, reason === 'ambiguous_credentials'
                ? 'credential_conflict'
                : reason === 'no_credentials'
                    ? 'credential_missing'
                    : 'workload_identity_failed', details);
        };
        if (!this.identity) {
            const apiKey = process.env[env.apiKey], token = process.env[env.token];
            if (apiKey && token)
                fail('ambiguous_credentials', `Set only one of ${env.apiKey} and ${env.token}`);
            if (apiKey || token) {
                this.#lastCredential = undefined;
                return { value: apiKey || token || '' };
            }
            if (!id && read('CLI_CREDENTIALS') !== '0') {
                source = 'cli';
                return this.cliCredential(context, fail);
            }
            if (!id)
                fail('no_credentials', `Set ${env.apiKey}, ${env.token}, or ${prefix}_WORKLOAD_IDENTITY_ID with ${prefix}_OIDC_TOKEN, ${prefix}_OIDC_TOKEN_FILE, or GitHub Actions permissions: id-token: write. Other sources: GitLab id_tokens:, Kubernetes projected /var/run/secrets/flint/token, GCP metadata identity, Azure managed identity with OIDC_AUDIENCE, AWS STS GetWebIdentityToken, or flint auth login (CLI credentials are disabled)`);
        }
        if (typeof id !== 'string' || !id || /[\r\n]/.test(id))
            fail('source_unavailable', 'A workload identity ID is required');
        const base = context?.baseUrl ?? this.baseUrl;
        if (!base)
            fail('source_unavailable', 'Pass this provider to a client with a base URL');
        const url = new URL(base ?? fail('source_unavailable'));
        if (url.protocol !== 'https:' &&
            !(url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)))
            fail('exchange_unavailable', 'Token exchange requires HTTPS or loopback');
        const audience = this.identity?.audience ?? read('OIDC_AUDIENCE') ?? url.origin;
        const scope = this.identity?.scope ?? read('OIDC_SCOPE');
        let file = read('OIDC_TOKEN_FILE');
        if (source === 'auto') {
            if (read('OIDC_TOKEN'))
                source = 'token';
            else if (file)
                source = 'token_file';
            else if (process.env.GITHUB_ACTIONS === 'true')
                source = 'github_actions';
            else if (process.env.GITLAB_CI === 'true')
                source = 'gitlab_ci';
            else if (process.env.KUBERNETES_SERVICE_HOST)
                source = 'kubernetes';
            else if (['K_SERVICE', 'FUNCTION_TARGET', 'GCE_METADATA_HOST'].some((name) => process.env[name]))
                source = 'gcp';
            else if (process.env.IDENTITY_ENDPOINT && process.env.IDENTITY_HEADER)
                source = 'azure';
            else if (['AWS_Lambda_', 'AWS_ECS_'].some((prefix) => process.env.AWS_EXECUTION_ENV?.startsWith(prefix)) ||
                [
                    'AWS_LAMBDA_FUNCTION_NAME',
                    'ECS_CONTAINER_METADATA_URI',
                    'ECS_CONTAINER_METADATA_URI_V4',
                ].some((name) => process.env[name]))
                source = 'aws';
            else
                source = 'none';
        }
        if (![
            'token',
            'token_file',
            'github_actions',
            'gitlab_ci',
            'kubernetes',
            'gcp',
            'azure',
            'aws',
        ].includes(source))
            fail('source_unavailable', 'Choose token, token_file, github_actions (permissions: id-token: write), gitlab_ci (id_tokens:), kubernetes (project /var/run/secrets/flint/token), gcp (metadata identity), azure (managed identity and OIDC_AUDIENCE), or aws (STS GetWebIdentityToken). Cloud auto discovery requires a platform environment marker.');
        if (source === 'gitlab_ci' && !read('OIDC_TOKEN'))
            fail('source_unavailable', `Add GitLab YAML:\nid_tokens:\n  ${prefix}_OIDC_TOKEN:\n    aud: ${audience}`);
        if (source === 'kubernetes')
            file ??= '/var/run/secrets/flint/token';
        if (source === 'azure' && !this.identity?.audience && !read('OIDC_AUDIENCE'))
            fail('source_unavailable', `Set ${prefix}_OIDC_AUDIENCE to the merchant Entra app ID URI`);
        if (source === 'token_file' || source === 'kubernetes') {
            const fs = process.getBuiltinModule('fs');
            const path = process.getBuiltinModule('path');
            const paths = (value) => {
                const absolute = path.resolve(value);
                try {
                    return [absolute, fs.realpathSync(absolute)];
                }
                catch {
                    return [absolute];
                }
            };
            const selected = file ? paths(file) : [];
            if ([
                process.env.AWS_WEB_IDENTITY_TOKEN_FILE,
                process.env.AZURE_FEDERATED_TOKEN_FILE,
                '/var/run/secrets/kubernetes.io/serviceaccount/token',
            ].some((value) => value && paths(value).some((path) => selected.includes(path))))
                fail('source_unavailable', 'Refusing a token file intended for another service; project a separate Flint audience token');
        }
        const azureEndpoint = process.env.IDENTITY_ENDPOINT && process.env.IDENTITY_HEADER
            ? process.env.IDENTITY_ENDPOINT
            : undefined;
        const githubUrl = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
        const githubToken = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
        if (source === 'github_actions' && (!githubUrl || !githubToken))
            fail('source_unavailable', 'GitHub Actions requires permissions: id-token: write');
        const sourceKey = source === 'token' || source === 'gitlab_ci'
            ? process
                .getBuiltinModule('crypto')
                .createHash('sha256')
                .update(read('OIDC_TOKEN') ?? '')
                .digest('hex')
            : source === 'github_actions'
                ? process
                    .getBuiltinModule('crypto')
                    .createHash('sha256')
                    .update(JSON.stringify([githubUrl, githubToken]))
                    .digest('hex')
                : [
                    file,
                    process.env.GCE_METADATA_HOST,
                    process.env.IDENTITY_ENDPOINT,
                    process
                        .getBuiltinModule('crypto')
                        .createHash('sha256')
                        .update(process.env.IDENTITY_HEADER ?? '')
                        .digest('hex'),
                    read('AZURE_CLIENT_ID'),
                    process.env.AWS_PROFILE,
                    process.env.AWS_DEFAULT_PROFILE,
                    process.env.AWS_CONFIG_FILE,
                    process.env.AWS_SHARED_CREDENTIALS_FILE,
                    process.env.AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE,
                    process.env.AWS_REGION,
                    process.env.AWS_DEFAULT_REGION,
                    process.env.AWS_CONTAINER_CREDENTIALS_FULL_URI,
                    process.env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI,
                    process.env.AWS_EC2_METADATA_SERVICE_ENDPOINT,
                    process
                        .getBuiltinModule('crypto')
                        .createHash('sha256')
                        .update(JSON.stringify([
                        process.env.AWS_ACCESS_KEY_ID,
                        process.env.AWS_SECRET_ACCESS_KEY,
                        process.env.AWS_SESSION_TOKEN,
                        process.env.AWS_CONTAINER_AUTHORIZATION_TOKEN,
                    ]))
                        .digest('hex'),
                ];
        const key = JSON.stringify([
            url.origin,
            this.config.workloadIdentity.tokenPath,
            this.config.workloadIdentity.credentialParameter,
            prefix,
            id,
            audience,
            scope ?? '',
            source,
            sourceKey,
        ]);
        // Each resolution retains its own partition and rejected-token comparison.
        const credential = (entry) => {
            const result = { value: entry.value, expiresAt: entry.expiresAt };
            this.#invalidations.set(result, () => {
                if (identityTokens.get(key)?.value === entry.value)
                    identityTokens.delete(key);
            });
            this.#lastCredential = result;
            return result;
        };
        const cached = identityTokens.get(key);
        const remaining = cached ? cached.expiresAt.getTime() - Date.now() : 0;
        if (cached && remaining > 30000 && remaining >= Math.max(60000, cached.lifetime * 0.2)) {
            return credential(cached);
        }
        const existing = identityFlights.get(key);
        if (existing) {
            const value = await existing;
            return credential(value);
        }
        const exchange = async () => {
            const deadline = context?.deadline ?? performance.now() + 30000;
            if (source === 'github_actions') {
                let endpoint;
                try {
                    endpoint = new URL(githubUrl ?? '');
                    if (endpoint.username ||
                        endpoint.password ||
                        endpoint.hash ||
                        (endpoint.protocol !== 'https:' &&
                            !(endpoint.protocol === 'http:' &&
                                ['localhost', '127.0.0.1', '[::1]'].includes(endpoint.hostname))))
                        throw new Error();
                    endpoint.searchParams.set('audience', audience);
                }
                catch {
                    return fail('source_unavailable', 'GitHub Actions identity endpoint requires HTTPS or loopback');
                }
                const controller = new AbortController();
                const abort = () => controller.abort();
                context?.signal?.addEventListener('abort', abort, { once: true });
                if (context?.signal?.aborted || deadline <= performance.now())
                    controller.abort();
                const timer = schedule(abort, Math.max(0, deadline - performance.now()));
                try {
                    const response = await abortable((context?.transport ?? fetch)(endpoint, {
                        method: 'GET',
                        headers: { authorization: 'Bearer ' + githubToken, accept: 'application/json' },
                        redirect: 'manual',
                        signal: controller.signal,
                    }), controller.signal);
                    if (response.status !== 200)
                        return fail('subject_token_request_failed', 'GitHub Actions identity request failed; check permissions: id-token: write');
                    const payload = JSON.parse(await abortable(response.text(), controller.signal));
                    if (!payload ||
                        typeof payload !== 'object' ||
                        !('value' in payload) ||
                        typeof payload.value !== 'string')
                        return fail('subject_token_request_failed', 'Invalid GitHub Actions identity response');
                    subject = payload.value;
                }
                catch {
                    return fail('subject_token_request_failed', 'GitHub Actions identity request failed; check permissions: id-token: write');
                }
                finally {
                    timer.cancel();
                    context?.signal?.removeEventListener('abort', abort);
                }
            }
            else if (source === 'gcp' || source === 'azure') {
                try {
                    const endpoint = source === 'gcp'
                        ? new URL('http://' +
                            (process.env.GCE_METADATA_HOST || 'metadata.google.internal') +
                            '/computeMetadata/v1/instance/service-accounts/default/identity')
                        : new URL(azureEndpoint || 'http://169.254.169.254/metadata/identity/oauth2/token');
                    if (!['http:', 'https:'].includes(endpoint.protocol) ||
                        endpoint.username ||
                        endpoint.password ||
                        endpoint.hash)
                        throw new Error();
                    const headers = {};
                    if (source === 'gcp') {
                        endpoint.searchParams.set('audience', audience);
                        endpoint.searchParams.set('format', 'full');
                        headers['Metadata-Flavor'] = 'Google';
                    }
                    else {
                        endpoint.searchParams.set('api-version', azureEndpoint ? '2019-08-01' : '2018-02-01');
                        endpoint.searchParams.set('resource', audience);
                        if (read('AZURE_CLIENT_ID'))
                            endpoint.searchParams.set('client_id', read('AZURE_CLIENT_ID') ?? '');
                        if (azureEndpoint)
                            headers['X-IDENTITY-HEADER'] = process.env.IDENTITY_HEADER ?? '';
                        else
                            headers.Metadata = 'true';
                    }
                    const body = await identityMetadata(endpoint, headers, context, deadline);
                    const payload = source === 'gcp' ? body.trim() : JSON.parse(body);
                    subject =
                        typeof payload === 'string'
                            ? payload
                            : payload &&
                                typeof payload === 'object' &&
                                'access_token' in payload &&
                                typeof payload.access_token === 'string'
                                ? payload.access_token
                                : '';
                    if (!subject)
                        throw new Error();
                }
                catch {
                    return fail('subject_token_request_failed', 'Metadata identity request failed');
                }
            }
            else if (source === 'aws') {
                // The standard IMDS provider uses the global core HTTP agent. Node's opt-in
                // environment proxy mode changes that agent, so refuse it before SDK I/O.
                if (process.env.NODE_USE_ENV_PROXY === '1' ||
                    process.execArgv.some((arg) => /^--use-env-proxy(?:=|$)/.test(arg)) ||
                    /(?:^|\s)--use-env-proxy(?:[=\s]|$)/.test(process.env.NODE_OPTIONS ?? '') ||
                    [process.getBuiltinModule('http'), process.getBuiltinModule('https')].some((module) => {
                        const agent = module.globalAgent;
                        if (!agent || typeof agent !== 'object' || !('options' in agent))
                            return false;
                        const options = agent.options;
                        if (!options || typeof options !== 'object' || !('proxyEnv' in options))
                            return false;
                        const proxyEnv = options.proxyEnv;
                        return Boolean(proxyEnv && typeof proxyEnv === 'object' && Object.keys(proxyEnv).length > 0);
                    }))
                    return fail('source_unavailable', 'The aws source requires NODE_USE_ENV_PROXY and --use-env-proxy to be disabled');
                // Do not let the standard chain read inbound web-identity subject tokens.
                // Reject shared files containing this setting, including source profiles.
                const fs = process.getBuiltinModule('fs');
                const home = process.getBuiltinModule('os').homedir();
                const sharedFiles = [
                    process.env.AWS_CONFIG_FILE || home + '/.aws/config',
                    process.env.AWS_SHARED_CREDENTIALS_FILE || home + '/.aws/credentials',
                ];
                let inboundIdentity = Boolean(process.env.AWS_WEB_IDENTITY_TOKEN_FILE);
                try {
                    inboundIdentity ||= sharedFiles.some((path) => {
                        try {
                            return /^\s*web_identity_token_file\s*=/m.test(fs.readFileSync(path, 'utf8'));
                        }
                        catch (error) {
                            // A missing file is normal; other errors must not bypass the guard.
                            if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT')
                                return false;
                            throw error;
                        }
                    });
                }
                catch {
                    return fail('source_unavailable', 'Cannot inspect AWS shared configuration for inbound web identity');
                }
                if (inboundIdentity)
                    return fail('source_unavailable', 'The aws source refuses AWS_WEB_IDENTITY_TOKEN_FILE and profile web_identity_token_file; use outbound IAM federation');
                const packageName = '@aws-sdk/client-sts';
                let loaded;
                try {
                    loaded = await import(packageName);
                }
                catch {
                    return fail('source_unavailable', 'Install @aws-sdk/client-sts >=3.1161.0 to use the aws source');
                }
                if (!loaded ||
                    typeof loaded !== 'object' ||
                    !('STSClient' in loaded) ||
                    typeof loaded.STSClient !== 'function' ||
                    !('GetWebIdentityTokenCommand' in loaded) ||
                    typeof loaded.GetWebIdentityTokenCommand !== 'function')
                    return fail('source_unavailable', 'Upgrade @aws-sdk/client-sts to >=3.1161.0 for GetWebIdentityToken');
                // Runtime export guards above protect this optional SDK interop boundary.
                const sdk = loaded;
                const controller = new AbortController();
                const abort = () => controller.abort();
                context?.signal?.addEventListener('abort', abort, { once: true });
                const cloudDeadline = Math.min(deadline, performance.now() + 5000);
                if (context?.signal?.aborted || cloudDeadline <= performance.now())
                    controller.abort();
                const timer = schedule(abort, Math.max(0, cloudDeadline - performance.now()));
                let client;
                try {
                    const requestHandler = {
                        connectionTimeout: 1000,
                        requestTimeout: 2000,
                        httpAgent: new (process.getBuiltinModule('http').Agent)(identityAgentOptions),
                        httpsAgent: new (process.getBuiltinModule('https').Agent)(identityAgentOptions),
                    };
                    client = new sdk.STSClient({
                        region: process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION,
                        maxAttempts: 1,
                        useGlobalEndpoint: false,
                        defaultsMode: 'standard',
                        // The platform default chain owns profile, container and IMDS selection.
                        timeout: 1000,
                        maxRetries: 0,
                        requestHandler,
                        // SSO clients use clientConfig rather than inheriting the parent handler.
                        clientConfig: { requestHandler, defaultsMode: 'standard', maxAttempts: 1 },
                    });
                    const result = await abortable(client.send(new sdk.GetWebIdentityTokenCommand({
                        Audience: [audience],
                        SigningAlgorithm: 'ES384',
                    }), { abortSignal: controller.signal }), controller.signal);
                    if (!result ||
                        typeof result !== 'object' ||
                        !('WebIdentityToken' in result) ||
                        typeof result.WebIdentityToken !== 'string' ||
                        !result.WebIdentityToken)
                        throw new Error();
                    subject = result.WebIdentityToken;
                }
                catch {
                    return fail('subject_token_request_failed', 'AWS STS GetWebIdentityToken failed; configure a regional workload role with sts:GetWebIdentityToken permission');
                }
                finally {
                    timer.cancel();
                    context?.signal?.removeEventListener('abort', abort);
                    client?.destroy();
                }
            }
            else
                try {
                    subject =
                        source === 'token' || source === 'gitlab_ci'
                            ? (read('OIDC_TOKEN') ?? '')
                            : file
                                ? (await process.getBuiltinModule('fs/promises').readFile(file, 'utf8')).trim()
                                : '';
                }
                catch {
                    fail('subject_token_request_failed', 'Cannot read the configured token file');
                }
            if (!subject)
                fail('source_unavailable', 'The selected token source is empty');
            try {
                const parts = subject.split('.');
                if (parts.length !== 3 ||
                    parts[1] === undefined ||
                    !parts.every((part) => /^[A-Za-z0-9_-]+$/.test(part)))
                    throw new Error();
                const payload = JSON.parse(Buffer.from(parts[1] ?? '', 'base64url').toString('utf8'));
                if (!payload || typeof payload !== 'object' || Array.isArray(payload))
                    throw new Error();
                // The parsed payload has passed the non-array object guard.
                claims = payload;
            }
            catch {
                fail('audience_mismatch', 'Subject token must be a JWT with aud and exp');
            }
            if (!(claims.aud === audience ||
                (Array.isArray(claims.aud) && claims.aud.includes(audience))) ||
                typeof claims.exp !== 'number' ||
                !Number.isFinite(claims.exp) ||
                claims.exp * 1000 <= Date.now())
                fail('audience_mismatch', 'Subject token audience differs or expiry has passed');
            const form = new URLSearchParams({
                grant_type: 'urn:ietf:params:oauth:grant-type:token-exchange',
                subject_token: subject,
                subject_token_type: 'urn:ietf:params:oauth:token-type:jwt',
                requested_token_type: 'urn:ietf:params:oauth:token-type:access_token',
                [this.config.workloadIdentity.credentialParameter]: id ?? fail('source_unavailable'),
                ...(scope === undefined ? {} : { scope }),
            });
            for (let attempt = 0; attempt < 3; attempt++) {
                const remaining = deadline - performance.now();
                if (remaining <= 0)
                    fail('exchange_unavailable', 'Exchange deadline exceeded');
                const controller = new AbortController();
                const abort = () => controller.abort();
                context?.signal?.addEventListener('abort', abort, { once: true });
                if (context?.signal?.aborted)
                    controller.abort();
                const timer = schedule(abort, remaining);
                let response, body;
                try {
                    response = await abortable((context?.transport ?? fetch)(new URL(this.config.workloadIdentity.tokenPath, url.origin), {
                        method: 'POST',
                        headers: {
                            'content-type': 'application/x-www-form-urlencoded',
                            accept: 'application/json',
                        },
                        body: form.toString(),
                        redirect: 'manual',
                        signal: controller.signal,
                    }), controller.signal);
                    const raw = await abortable(response.text(), controller.signal);
                    try {
                        body = JSON.parse(raw);
                    }
                    catch {
                        body = undefined;
                    }
                }
                catch {
                    return fail('exchange_unavailable', 'Token exchange transport failed');
                }
                finally {
                    timer.cancel();
                    context?.signal?.removeEventListener('abort', abort);
                }
                const data = body && typeof body === 'object' && !Array.isArray(body)
                    ? body
                    : {};
                for (const [name, value] of Object.entries(data))
                    if ((name === 'token' || name.endsWith('_token')) && typeof value === 'string' && value)
                        responseTokens.add(value);
                const description = typeof data.error_description === 'string' ? data.error_description : '';
                if (response.status === 429 || response.status >= 500) {
                    const instruction = response.headers.get('retry-after');
                    const wait = instruction
                        ? /^\d+(\.\d+)?$/.test(instruction)
                            ? Number(instruction) * 1000
                            : Date.parse(instruction) - Date.now()
                        : 100 * 2 ** attempt;
                    const pause = Number.isFinite(wait) ? Math.max(0, wait) : 100 * 2 ** attempt;
                    if (attempt === 2 || performance.now() + pause >= deadline)
                        fail('exchange_unavailable', description);
                    await delay(pause, context?.signal);
                    continue;
                }
                if (response.status !== 200)
                    fail('exchange_rejected', description);
                if (typeof data.access_token !== 'string' ||
                    !data.access_token ||
                    /[\r\n]/.test(data.access_token) ||
                    data.token_type !== 'Bearer' ||
                    data.issued_token_type !== 'urn:ietf:params:oauth:token-type:access_token' ||
                    typeof data.expires_in !== 'number' ||
                    !Number.isFinite(data.expires_in) ||
                    data.expires_in <= 30 ||
                    (data.scope !== undefined && typeof data.scope !== 'string'))
                    fail('exchange_rejected', 'Invalid token exchange response');
                // Subject expiry is an upper bound even if the server or local clock disagrees.
                const lifetime = Math.min(Number(data.expires_in) * 1000, Number(claims.exp) * 1000 - Date.now());
                if (lifetime <= 30000)
                    fail('exchange_rejected', 'Exchanged token has at most 30 seconds remaining');
                const token = {
                    value: String(data.access_token),
                    expiresAt: new Date(Date.now() + lifetime),
                    lifetime,
                };
                identityTokens.set(key, token);
                return token;
            }
            return fail('exchange_unavailable');
        };
        const flight = exchange()
            .catch((error) => {
            if (cached &&
                cached.expiresAt.getTime() - Date.now() > 30000 &&
                error instanceof errors.ConfigurationError &&
                isErrorObject(error.workloadIdentity) &&
                error.workloadIdentity.reason === 'exchange_unavailable')
                return cached;
            throw error;
        })
            .finally(() => {
            if (identityFlights.get(key) === flight)
                identityFlights.delete(key);
        });
        identityFlights.set(key, flight);
        const value = await flight;
        return credential(value);
    }
}
async function resolveCredential(input, message, rejectNewlines = true, context, providers) {
    let value = input;
    if (typeof input === 'object' && input !== null && 'getCredential' in input) {
        try {
            const credential = await (input instanceof AmbientCredentialProvider
                ? input.getCredential(context)
                : input.getCredential());
            if (input instanceof AmbientCredentialProvider) {
                if (typeof credential === 'object' &&
                    credential !== null &&
                    input.canInvalidate(credential))
                    providers?.set(input, () => input.invalidate(credential));
            }
            else {
                const provider = input;
                if (typeof provider.invalidate === 'function')
                    providers?.set(provider, () => provider.invalidate?.());
            }
            value =
                typeof credential === 'object' && credential !== null && 'value' in credential
                    ? credential.value
                    : undefined;
        }
        catch (error) {
            if (input instanceof AmbientCredentialProvider && error instanceof SdkError)
                throw error;
            // Provider exceptions may contain credentials, including in their causes.
            throw configuration('credential_provider_failed', 'Credential provider failed');
        }
    }
    if (typeof value !== 'string' || !value || (rejectNewlines && /[\x00-\x1f\x7f]/.test(value)))
        throw configuration(input === undefined || input === null ? 'credential_missing' : 'credential_invalid', message);
    return value;
}
/** Validate explicit sources without resolving providers or reading the environment. */
function credentialOptionsPassed(options, shortcuts, client) {
    const values = options;
    const validate = (value, param) => {
        if (value === undefined ||
            value === null ||
            (typeof value === 'string' && /^[\s\u0085]*$/u.test(value))) {
            const state = value === undefined ? 'undefined' : value === null ? 'null' : 'empty or blank';
            const kind = param === 'apiKey' ? 'API key' : 'credential';
            throw new errors.ConfigurationError(`${param} was passed but is ${state}. Pass a nonempty ${kind}; default credentials are used only when no credential option is passed.`, { code: 'credential_missing', param });
        }
    };
    let passed = false;
    for (const key of new Set(['token', ...shortcuts])) {
        if (!Object.hasOwn(options, key))
            continue;
        passed = true;
        validate(values[key], key);
    }
    if (Object.hasOwn(options, 'credentials')) {
        passed = true;
        validate(values.credentials, 'credentials');
        for (const [key, value] of Object.entries(values.credentials)) {
            const param = `credentials.${key}`;
            validate(value, param);
            if (client && typeof value === 'object' && value !== null)
                for (const [scheme, source] of Object.entries(value))
                    validate(source, `${param}.${scheme}`);
        }
    }
    return passed;
}
/** Preserve own credential keys, including non-enumerable ones, across option copies. */
function copyCredentialOptions(options, shortcuts, client) {
    credentialOptionsPassed(options, shortcuts, client);
    const copy = { ...options };
    for (const key of new Set(['token', 'authMode', 'credentials', ...shortcuts])) {
        if (Object.hasOwn(options, key))
            Object.defineProperty(copy, key, {
                value: Reflect.get(options, key),
                enumerable: true,
                writable: true,
                configurable: true,
            });
    }
    return copy;
}
// Node truncates delays above 2^31-1 to one millisecond. Keep the actual
// monotonic deadline and schedule bounded chunks, including for retry waits.
function schedule(callback, duration, unref = false) {
    const deadline = performance.now() + duration;
    let timer;
    const tick = () => {
        const remaining = deadline - performance.now();
        if (remaining <= 0)
            callback();
        else {
            timer = setTimeout(tick, Math.min(2147483647, Math.ceil(remaining)));
            if (unref)
                timer.unref();
        }
    };
    timer = setTimeout(tick, Math.min(2147483647, Math.max(0, Math.ceil(duration))));
    if (unref)
        timer.unref();
    return { cancel: () => clearTimeout(timer) };
}
function inspectedMetadata(meta) {
    return {
        status: meta.status,
        requestId: meta.requestId,
        idempotencyKey: meta.idempotencyKey,
        attempts: meta.attempts,
        durationMs: meta.durationMs,
    };
}
const streamConnections = new WeakMap();
/** Leave an unconsumed default SSE socket unreferenced; iteration retains it. */
async function streamFetch(url, init) {
    const { Readable, pipeline } = process.getBuiltinModule('stream');
    const { createGunzip, createInflate, createBrotliDecompress } = process.getBuiltinModule('zlib');
    const transport = url.protocol === 'https:'
        ? process.getBuiltinModule('https')
        : process.getBuiltinModule('http');
    return new Promise((resolve, reject) => {
        const request = transport.request(url, { method: init.method, headers: init.headers, signal: init.signal }, (incoming) => {
            incoming.socket.unref();
            const headers = new Headers();
            for (const [name, value] of Object.entries(incoming.headers))
                for (const entry of Array.isArray(value) ? value : value === undefined ? [] : [value])
                    headers.append(name, entry);
            const status = incoming.statusCode;
            if (status === undefined || status < 200 || status > 599) {
                incoming.destroy();
                reject(new Error('Invalid HTTP response status'));
                return;
            }
            // Match fetch decompression while retaining direct ownership of the SSE socket.
            const decoders = [];
            for (const encoding of (headers.get('content-encoding') ?? '').split(',').reverse()) {
                switch (encoding.trim().toLowerCase()) {
                    case '':
                    case 'identity':
                        break;
                    case 'gzip':
                    case 'x-gzip':
                        decoders.push(createGunzip());
                        break;
                    case 'deflate':
                        decoders.push(createInflate());
                        break;
                    case 'br':
                        decoders.push(createBrotliDecompress());
                        break;
                    default:
                        incoming.destroy();
                        reject(new Error('Unsupported response content encoding'));
                        return;
                }
            }
            const body = decoders.at(-1) ?? incoming;
            if (decoders.length)
                pipeline([incoming, ...decoders], () => { });
            const response = new Response([204, 205, 304].includes(status)
                ? null
                : Readable.toWeb(body, {
                    strategy: { highWaterMark: 1, size: (chunk) => chunk.byteLength },
                }), { status, headers });
            streamConnections.set(response, () => incoming.socket?.ref());
            resolve(response);
        });
        request.on('error', reject);
        request.end(init.body);
    });
}
/** A single-consumer stream. Breaking iteration releases the response connection. */
export class EventStream {
    reader;
    settings;
    decodeEvent;
    released;
    #meta;
    closed = false;
    started = false;
    failure;
    lifetime;
    unconsumed;
    abort = () => {
        this.failure = createSdkError('cancelled', 'Stream cancelled', 'response', false, this.#meta);
        void this.close();
    };
    constructor(reader, meta, settings, decodeEvent = (_event, data) => data, released = () => { }) {
        this.reader = reader;
        this.settings = settings;
        this.decodeEvent = decodeEvent;
        this.released = released;
        this.#meta = meta;
        this.unconsumed = schedule(() => {
            this.failure = createSdkError('deadline', 'Unconsumed stream idle timeout exceeded', 'response', false, this.#meta);
            void this.close();
        }, settings.idleTimeoutMs, true);
        settings.signal?.addEventListener('abort', this.abort, { once: true });
        if (settings.signal?.aborted)
            this.abort();
        if (settings.lifetimeMs)
            this.lifetime = schedule(() => {
                this.failure = createSdkError('deadline', 'Stream lifetime exceeded', 'response', false, this.#meta);
                void this.close();
            }, settings.lifetimeMs, true);
    }
    async close() {
        if (this.closed)
            return;
        this.closed = true;
        this.lifetime?.cancel();
        this.unconsumed?.cancel();
        this.settings.signal?.removeEventListener('abort', this.abort);
        this.released();
        await this.reader.cancel().catch(() => { });
    }
    get lastResponse() {
        const { url: _, ...info } = this.#meta;
        return { ...info, requestIds: this.#meta.requestIds ?? [], body: this };
    }
    [inspectCustom]() {
        return { lastResponse: inspectedMetadata(this.#meta), closed: this.closed };
    }
    async *[Symbol.asyncIterator]() {
        if (this.started)
            throw createSdkError('validation', 'A stream can only be consumed once');
        this.started = true;
        this.unconsumed?.cancel();
        this.settings.retainConnection?.();
        const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
        let firstCharacter = true;
        let line = '', data = '', event = '', id = '', skipLF = false, bytes = 0;
        let retry;
        let position = 0;
        const consumeLine = () => {
            if (line === '') {
                let decoded;
                if (data !== '') {
                    position++;
                    try {
                        decoded = this.decodeEvent(event || 'message', data.slice(0, -1));
                    }
                    catch (cause) {
                        throw createSdkError('protocol', `Invalid SSE event payload at event ${position}; inspect details.eventId and details.position`, 'response', false, this.#meta, 'invalid_event', { eventId: id, position }, { cause });
                    }
                }
                const frame = data === ''
                    ? undefined
                    : {
                        event: event || 'message',
                        id,
                        rawData: data.slice(0, -1),
                        data: decoded,
                        ...(retry !== undefined ? { retry } : {}),
                    };
                if (frame)
                    Object.defineProperty(frame, inspectCustom, {
                        value: () => ({ event: frame.event }),
                    });
                data = '';
                event = '';
                bytes = 0;
                return frame;
            }
            if (!line.startsWith(':')) {
                const colon = line.indexOf(':');
                const field = colon < 0 ? line : line.slice(0, colon);
                let value = colon < 0 ? '' : line.slice(colon + 1);
                if (value.startsWith(' '))
                    value = value.slice(1);
                if (field === 'data')
                    data += value + '\n';
                else if (field === 'event')
                    event = value;
                else if (field === 'id' && !value.includes('\0'))
                    id = value;
                else if (field === 'retry' && /^\d+$/.test(value) && Number.isSafeInteger(Number(value)))
                    retry = Number(value);
            }
            line = '';
            return undefined;
        };
        try {
            while (!this.closed) {
                let timer;
                const next = await Promise.race([
                    this.reader.read(),
                    new Promise((_resolve, reject) => {
                        timer = schedule(() => reject(createSdkError('deadline', 'Stream idle timeout exceeded', 'response', false, this.#meta)), this.settings.idleTimeoutMs);
                    }),
                ]).finally(() => timer?.cancel());
                if (this.failure)
                    throw this.failure;
                if (next.done) {
                    decoder.decode();
                    break;
                }
                const text = decoder.decode(next.value, { stream: true });
                for (const character of text) {
                    if (this.closed)
                        break;
                    if (firstCharacter) {
                        firstCharacter = false;
                        if (character === '\ufeff') {
                            bytes = 3;
                            if (bytes > this.settings.maxEventBytes)
                                throw createSdkError('protocol', 'SSE event exceeds configured size limit', 'response', false, undefined, 'invalid_event');
                            continue;
                        }
                    }
                    if (skipLF) {
                        skipLF = false;
                        if (character === '\n')
                            continue;
                    }
                    if (character === '\r' || character === '\n') {
                        if (++bytes > this.settings.maxEventBytes)
                            throw createSdkError('protocol', 'SSE event exceeds configured size limit', 'response', false, this.#meta, 'invalid_event');
                        skipLF = character === '\r';
                        const frame = consumeLine();
                        if (frame)
                            yield frame;
                    }
                    else {
                        bytes += Buffer.byteLength(character);
                        if (bytes > this.settings.maxEventBytes)
                            throw createSdkError('protocol', 'SSE event exceeds configured size limit', 'response', false, this.#meta, 'invalid_event');
                        line += character;
                    }
                }
            }
            if (this.failure)
                throw this.failure;
        }
        catch (cause) {
            if (cause instanceof SdkError && !validationFailures.has(cause))
                throw cause;
            throw createSdkError('protocol', 'Invalid or interrupted SSE stream', 'response', false, this.#meta, 'invalid_event', undefined, { cause });
        }
        finally {
            await this.close();
        }
    }
}
const validationFailures = new WeakMap();
const publicParam = (path) => path.replace(/^input(?:\.|(?=\[)|$)/, '') || 'body';
const hasDefinedField = (entries, key) => Object.hasOwn(entries, key) && entries[key] !== undefined;
const pathKey = (path, key) => /^[A-Za-z0-9_-]+$/.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]`;
function suggestion(value, allowed) {
    if (typeof value !== 'string')
        return '';
    const matches = allowed.filter((candidate) => {
        if (typeof candidate !== 'string')
            return false;
        const a = [...value], b = [...candidate];
        if (Math.abs(a.length - b.length) > 2 || a.length > 256 || b.length > 256)
            return false;
        let row = b.map((_, i) => i + 1);
        row.unshift(0);
        for (let i = 0; i < a.length; i++) {
            const next = [i + 1];
            for (let j = 0; j < b.length; j++)
                next.push(Math.min(next[j] + 1, row[j + 1] + 1, row[j] + (a[i] === b[j] ? 0 : 1)));
            row = next;
        }
        return row[b.length] <= 2;
    });
    return matches.length === 1 ? ` (did you mean ${JSON.stringify(matches[0])}?)` : '';
}
const allowedValues = (values) => values
    .slice(0, 20)
    .map((value) => JSON.stringify(value))
    .join(', ') + (values.length > 20 ? ` and ${values.length - 20} more` : '');
function issue(path, category, args = {}) {
    const param = publicParam(path);
    const values = { param, ...args };
    const message = VALIDATION_MESSAGES[category].replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));
    const code = category === 'required' || category === 'discriminator'
        ? 'REQUIRED'
        : category === 'unknown'
            ? 'UNKNOWN_FIELD'
            : category === 'notAllowed'
                ? 'NOT_ALLOWED'
                : 'INVALID_VALUE';
    const error = createSdkError('validation', message, 'not_sent', false, undefined, 'INVALID_REQUEST', [{ code, param }]);
    error.param = param;
    validationFailures.set(error, message);
    throw error;
}
function sensitivePath(path, fields = []) {
    return (/authorization|token|secret|password|api.?key/i.test(path) ||
        fields.some((key) => path.includes(`[${JSON.stringify(key)}]`) || path.split(/[.\[\]]/).includes(key)));
}
function enumError(path, value, allowed, sensitive = false) {
    sensitive ||= sensitivePath(path);
    const encoded = value instanceof ParsedNumber
        ? value.value
        : typeof value === 'bigint'
            ? String(value)
            : (JSON.stringify(value) ?? 'undefined');
    const chars = [...encoded];
    return issue(path, 'enum', {
        allowed: allowedValues(allowed),
        value: sensitive ? 'a value' : chars.length > 40 ? chars.slice(0, 39).join('') + '…' : encoded,
        suggestion: sensitive ? '' : suggestion(value, allowed),
    });
}
function typeError(path, expectation, value) {
    const type = value === null
        ? 'null'
        : Array.isArray(value)
            ? 'an array'
            : typeof value === 'object' && !(value instanceof ParsedNumber)
                ? 'an object'
                : typeof value === 'number' || value instanceof ParsedNumber
                    ? 'a number'
                    : typeof value === 'boolean'
                        ? 'a boolean'
                        : typeof value === 'string'
                            ? 'a string'
                            : 'undefined';
    return bad(path, `expected ${expectation}; received ${type}`);
}
const bad = (path, reason, _code) => {
    if (/^required .+ is missing$/.test(reason))
        return issue(path, 'required');
    if (reason === 'null is not permitted')
        return issue(path, 'invalid', { expectation: 'a non-null value' });
    if (reason === 'readOnly fields cannot be sent')
        return issue(path, 'notAllowed', { reason: 'it is read-only' });
    return issue(path, 'invalid', { expectation: reason.replace(/^expected /, '') });
};
// Unlike $, the lookahead requires the true end, including after line terminators.
const exactInteger = /^-?(?:0|[1-9]\d*)(?![\s\S])/;
const exactDecimal = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
class RawNumber {
    value;
    constructor(value) {
        this.value = value;
    }
}
// JSON numeric meaning, established by the wire parser or a positive codec declaration.
class ParsedNumber {
    value;
    constructor(value) {
        this.value = value;
    }
}
/** An explicit JSON number for inputs whose schema also permits JSON strings. */
export class ExactNumber extends ParsedNumber {
    constructor(value) {
        if (typeof value !== 'string' || !exactDecimal.test(value))
            bad('ExactNumber', 'expected a JSON number token');
        super(value);
        Object.freeze(this);
    }
}
/** Parse JSON without rounding integers or decimal tokens. Unknown numeric tokens remain exact strings. */
export function parseExact(text) {
    return parseJson(text);
}
function parseJson(text, preserveNumbers = false) {
    let encoded = '';
    let quoted = false;
    let escaped = false;
    for (let i = 0; i < text.length;) {
        const c = text[i];
        if (quoted) {
            encoded += c;
            i++;
            if (escaped)
                escaped = false;
            else if (c === '\\')
                escaped = true;
            else if (c === '"')
                quoted = false;
            continue;
        }
        if (c === '"') {
            quoted = true;
            encoded += c;
            i++;
            continue;
        }
        if (c === '-' || /[0-9]/.test(c)) {
            const match = text.slice(i).match(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/);
            if (!match)
                throw new SyntaxError('Invalid JSON number');
            const token = match[0];
            const n = Number(token);
            encoded +=
                exactInteger.test(token) && Number.isSafeInteger(n) ? token : JSON.stringify(token);
            i += token.length;
            continue;
        }
        encoded += c;
        i++;
    }
    // Validate original grammar as well: quoting tokens must not repair malformed JSON.
    const original = JSON.parse(text);
    const parsed = JSON.parse(encoded, (key, value) => {
        if (/[\uD800-\uDFFF]/u.test(key) ||
            (typeof value === 'string' && /[\uD800-\uDFFF]/u.test(value)))
            throw new SyntaxError('JSON strings must contain well-formed Unicode');
        return value;
    });
    // The original tree supplies only token kinds, never rounded numeric values.
    const mark = (value, source) => {
        if (typeof source === 'number' && typeof value === 'string')
            return new ParsedNumber(value);
        if (value && typeof value === 'object')
            for (const key of Object.keys(value))
                value[key] = mark(value[key], source[key]);
        return value;
    };
    return preserveNumbers ? mark(parsed, original) : parsed;
}
function plainNumbers(value) {
    if (value instanceof ParsedNumber)
        return value.value;
    if (value && typeof value === 'object')
        for (const key of Object.keys(value))
            value[key] = plainNumbers(value[key]);
    return value;
}
/** Expand integral decimal/exponent tokens exactly, with bounded exponent expansion. */
function integerToken(token, path) {
    if (exactInteger.test(token))
        return token;
    const [coefficient, exponent = '0'] = token.toLowerCase().split('e');
    const fraction = coefficient.split('.')[1]?.length ?? 0;
    let digits = coefficient.replace(/^-/, '').replace('.', '').replace(/^0+/, '');
    if (!digits)
        return '0';
    const shift = Number(exponent) - fraction;
    if (shift < 0) {
        if (-shift >= digits.length || /[1-9]/.test(digits.slice(shift)))
            return bad(path, 'expected an integral JSON number');
        digits = digits.slice(0, shift);
    }
    else {
        if (shift > 10000)
            return bad(path, 'integer exponent expansion exceeds 10000 digits');
        digits += '0'.repeat(shift);
    }
    return (token.startsWith('-') ? '-' : '') + digits;
}
function denseArray(value, path) {
    for (let i = 0; i < value.length; i++)
        if (!Object.hasOwn(value, i))
            bad(`${path}[${i}]`, 'sparse arrays are unsupported');
}
function encode(value, depth = 0) {
    if (depth > 256)
        bad('value', 'value exceeds the supported nesting depth or contains a cycle');
    if (value instanceof CompiledModel)
        return encode(value.toJSON(), depth + 1);
    if (value instanceof RawNumber)
        return value.value;
    if (value === null)
        return 'null';
    if (typeof value === 'string' || typeof value === 'boolean')
        return JSON.stringify(value);
    if (typeof value === 'number') {
        if (!Number.isFinite(value))
            bad('value', 'expected a finite number');
        return String(value);
    }
    if (Array.isArray(value)) {
        denseArray(value, 'value');
        return '[' + value.map((v) => encode(v, depth + 1)).join(',') + ']';
    }
    if (value && typeof value === 'object')
        return ('{' +
            Object.entries(value)
                .filter(([, v]) => v !== undefined)
                .map(([k, v]) => JSON.stringify(k) + ':' + encode(v, depth + 1))
                .join(',') +
            '}');
    return bad('value', 'unsupported JSON value');
}
/** Merge independently validated representations without discarding typed numeric tokens. */
function combine(left, right, path, source) {
    if (left instanceof ParsedNumber || right instanceof ParsedNumber) {
        const token = left instanceof ParsedNumber ? left : right;
        const other = left instanceof ParsedNumber ? right : left;
        if (typeof other === 'number' && Number.isFinite(other) && other === Number(token.value))
            return other;
        const text = other instanceof ParsedNumber || other instanceof RawNumber ? other.value : String(other);
        if (!exactDecimal.test(text) || compareDecimal(token.value, text) !== 0)
            bad(path, 'alternatives have incompatible numeric representations');
        return other instanceof RawNumber ? new RawNumber(token.value) : other;
    }
    if (left instanceof RawNumber || right instanceof RawNumber) {
        const token = left instanceof RawNumber ? left : right;
        const other = left instanceof RawNumber ? right : left;
        if (source instanceof ParsedNumber &&
            token.value === source.value &&
            typeof other === 'number' &&
            Number.isFinite(other) &&
            other === Number(source.value))
            return token;
        const text = other instanceof RawNumber ? other.value : String(other);
        if (!exactDecimal.test(text) || compareDecimal(token.value, text) !== 0)
            bad(path, 'alternatives have incompatible numeric representations');
        return token;
    }
    // A matching exact branch retains precision when another branch projects
    // this same JSON token to a native number. Independent constraints ran first.
    if (source instanceof ParsedNumber) {
        const exact = typeof left === 'string' ? left : typeof right === 'string' ? right : undefined;
        const native = typeof left === 'number' ? left : typeof right === 'number' ? right : undefined;
        if (exact !== undefined &&
            native !== undefined &&
            Number.isFinite(native) &&
            exactDecimal.test(exact) &&
            compareDecimal(source.value, exact) === 0 &&
            native === Number(source.value))
            return exact;
    }
    // Decoding can unwrap both numeric tokens into SDK strings before a later
    // branch is merged. The shared source view proves these are JSON numbers.
    if (source instanceof ParsedNumber &&
        typeof left === 'string' &&
        typeof right === 'string' &&
        left !== right) {
        if (!exactDecimal.test(left) ||
            !exactDecimal.test(right) ||
            compareDecimal(source.value, left) !== 0 ||
            compareDecimal(source.value, right) !== 0)
            bad(path, 'alternatives have incompatible numeric representations');
        return source.value;
    }
    const childSource = (key) => source && typeof source === 'object' && Object.hasOwn(source, key)
        ? source[key]
        : undefined;
    if (Array.isArray(left) && Array.isArray(right))
        return left.map((v, i) => combine(v, right[i], `${path}[${i}]`, childSource(String(i))));
    if (left && right && typeof left === 'object' && typeof right === 'object')
        return Object.fromEntries([...new Set([...Object.keys(left), ...Object.keys(right)])].map((key) => [
            key,
            Object.hasOwn(left, key) && Object.hasOwn(right, key)
                ? combine(left[key], right[key], `${path}.${key}`, childSource(key))
                : Object.hasOwn(left, key)
                    ? left[key]
                    : right[key],
        ]));
    if (left === right)
        return right;
    if (typeof left === 'number' && typeof right === 'string' && String(left) === right)
        return right;
    if (typeof right === 'number' && typeof left === 'string' && String(right) === left)
        return left;
    return bad(path, 'alternatives have incompatible representations');
}
// Compare finite decimal tokens without floating-point conversion or expanding
// exponents. Bounds originate in the contract; even enormous caller exponents
// can be ordered against them with bounded memory.
function compareDecimal(left, right) {
    const parts = (value) => {
        const [coefficient, exponent = '0'] = value.toLowerCase().split('e');
        const negative = coefficient.startsWith('-');
        const unsigned = coefficient.replace(/^-/, '');
        const fraction = unsigned.split('.')[1]?.length ?? 0;
        const digits = unsigned.replace('.', '').replace(/^0+/, '');
        const power = Math.max(-1e9, Math.min(1e9, Number(exponent))) - fraction + digits.length;
        return { sign: digits ? (negative ? -1 : 1) : 0, digits, power };
    };
    const a = parts(left), b = parts(right);
    if (a.sign !== b.sign)
        return Math.sign(a.sign - b.sign);
    if (!a.sign)
        return 0;
    if (a.power !== b.power)
        return a.sign * Math.sign(a.power - b.power);
    const size = Math.max(a.digits.length, b.digits.length);
    const x = a.digits.padEnd(size, '0'), y = b.digits.padEnd(size, '0');
    return a.sign * (x < y ? -1 : x > y ? 1 : 0);
}
function trimTrailingZeros(digits) {
    let end = digits.length;
    while (end > 0 && digits[end - 1] === '0')
        end--;
    return digits.slice(0, end);
}
// Collision-free JSON value identity: numeric spellings and object key order
// are immaterial, while arrays and JSON strings retain their own identity.
function jsonIdentity(value, depth = 0) {
    if (depth > 256)
        return bad('value', 'JSON equality exceeds nesting limit or contains a cycle');
    if (value instanceof ParsedNumber || value instanceof RawNumber || typeof value === 'number') {
        const text = typeof value === 'number' ? String(value) : value.value;
        const [coefficient = '', exponent = '0'] = text.toLowerCase().split('e');
        const fraction = coefficient.split('.')[1]?.length ?? 0;
        const digits = coefficient.replace(/[-.]/g, '').replace(/^0+/, '');
        const trimmed = trimTrailingZeros(digits);
        if (!trimmed)
            return '["number","0"]';
        return JSON.stringify([
            'number',
            coefficient.startsWith('-') ? '-' + trimmed : trimmed,
            String(BigInt(exponent) - BigInt(fraction) + BigInt(digits.length - trimmed.length)),
        ]);
    }
    if (Array.isArray(value))
        return JSON.stringify(['array', value.map((child) => jsonIdentity(child, depth + 1))]);
    if (value && typeof value === 'object')
        return JSON.stringify([
            'object',
            Object.entries(value)
                .filter(([, child]) => child !== undefined)
                .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
                .map(([key, child]) => [key, jsonIdentity(child, depth + 1)]),
        ]);
    return JSON.stringify([typeof value, value]);
}
function decimalMultiple(token, divisor, path) {
    const parts = (text) => {
        const [coefficient = '', exponent = '0'] = text.toLowerCase().split('e');
        const fraction = coefficient.split('.')[1]?.length ?? 0;
        const digits = coefficient.replace(/[-.]/g, '').replace(/^0+/, '');
        const trimmed = trimTrailingZeros(digits);
        return {
            digits: trimmed,
            power: Math.max(-1e9, Math.min(1e9, Number(exponent))) - fraction + digits.length - trimmed.length,
        };
    };
    const a = parts(token), b = parts(divisor);
    if (!a.digits)
        return true;
    const shift = a.power - b.power;
    if (shift < 0)
        return false;
    if (b.digits === '1')
        return true;
    if (shift > 10000)
        return bad(path, 'multipleOf exponent expansion exceeds 10000 digits');
    return BigInt(a.digits + '0'.repeat(shift)) % BigInt(b.digits) === 0n;
}
function numericConstraints(token, s, path, full = true) {
    const range = s.range;
    if (range && (compareDecimal(token, range[0]) < 0 || compareDecimal(token, range[1]) > 0))
        bad(path, 'value is outside the declared integer format range');
    if (!full)
        return;
    if (s.checks.multipleOf !== undefined &&
        !decimalMultiple(token, String(s.checks.multipleOf), path))
        issue(path, 'multipleOf', { limit: s.checks.multipleOf });
    for (const keyword of ['minimum', 'maximum', 'exclusiveMinimum', 'exclusiveMaximum']) {
        if (s.checks[keyword] === undefined)
            continue;
        const order = compareDecimal(token, String(s.checks[keyword]));
        if ((keyword === 'minimum' && order < 0) ||
            (keyword === 'maximum' && order > 0) ||
            (keyword === 'exclusiveMinimum' && order <= 0) ||
            (keyword === 'exclusiveMaximum' && order >= 0))
            issue(path, keyword, { limit: s.checks[keyword] });
    }
}
export function normalize(value, s, path = 'input', response = false, redactFields = [], matching = false, definitions = {}, depth = 0, validateConstraints = true, allowUnknownResponseFields = false) {
    return executeCodec(value, compileCodec(schemaWithDefinitions(s, definitions)), {
        ...codecMode(response, matching),
        path,
        redactFields,
        depth,
        validateConstraints,
        allowUnknownResponseFields,
    });
}
function schemaWithDefinitions(schema, definitions) {
    return Object.keys(definitions).length && !schema['x-sdk-definitions']
        ? { ...schema, 'x-sdk-definitions': definitions }
        : schema;
}
function codecMode(response, matching) {
    return matching
        ? { mode: 'match', direction: response ? 'response' : 'request' }
        : { mode: response ? 'response' : 'request' };
}
/** Keep branch selection identical during numeric interpretation and validation. */
function selectAlternatives(value, branches, oneOf, tag, nullableAlternative, context, matches) {
    const response = (context.direction ?? context.mode) === 'response';
    const matching = context.mode === 'match';
    const path = context.path ?? 'input';
    let tolerateUnknownFields = context.allowUnknownResponseFields ?? false;
    let selected;
    const failures = new Map();
    const match = (branch, allowUnknownFields) => {
        const result = matches(branch, allowUnknownFields);
        if (result instanceof SdkError)
            failures.set(branch, result);
        return result === true;
    };
    if (nullableAlternative !== undefined && response && !matching) {
        const branch = branches[value === null ? 1 - nullableAlternative : nullableAlternative];
        if (!branch)
            throw new Error('Invalid nullable alternative policy');
        return { selected: [branch], tolerateUnknownFields: true };
    }
    if (oneOf && tag) {
        const allowed = [
            ...new Set(branches.flatMap((branch) => branch.tagValues ?? branch.fields?.[tag]?.members ?? [])),
        ];
        const tagPath = pathKey(path, tag);
        if (!value || typeof value !== 'object' || Array.isArray(value) || !Object.hasOwn(value, tag))
            issue(tagPath, 'discriminator', { allowed: allowedValues(allowed) });
        const tagValue = value[tag];
        if (typeof tagValue !== 'string' || ((!response || matching) && !allowed.includes(tagValue)))
            enumError(tagPath, tagValue, allowed, context.sensitive ||
                branches.some((branch) => branch.fields?.[tag]?.sensitive) ||
                context.redactFields?.includes(tag));
        selected = branches.filter((branch) => (branch.tagValues ?? branch.fields?.[tag]?.members)?.some((member) => member === value[tag]));
    }
    else {
        // anyOf response selection always uses the compatible set. Computing the
        // discarded closed set first doubles work at each recursive anyOf edge.
        selected =
            !oneOf && response && (!matching || tolerateUnknownFields)
                ? []
                : branches.filter((branch) => match(branch, false));
        // Prefer closed oneOf matches before tolerating new response fields. anyOf
        // retains every compatible branch's declared numeric representations.
        if ((!oneOf || !selected.length) && response && (!matching || tolerateUnknownFields)) {
            const compatible = branches.filter((branch) => match(branch, true));
            if (!oneOf || compatible.length === 1) {
                selected = compatible;
                tolerateUnknownFields = true;
            }
        }
    }
    if (!selected.length && response && !matching) {
        if (branches.every((branch) => branch.objectOnlyAlternative) &&
            (!value || typeof value !== 'object' || Array.isArray(value)))
            bad(path, 'expected an object response alternative');
    }
    else if (!selected.length || (oneOf && selected.length !== 1)) {
        if (!selected.length) {
            const closest = [...failures.entries()].sort((a, b) => (b[1].param ?? '').split(/\.|\[/).length - (a[1].param ?? '').split(/\.|\[/).length)[0];
            const index = closest ? branches.indexOf(closest[0]) : 0;
            const branch = branches[index];
            issue(closest?.[1].param ?? path, 'union', {
                param: publicParam(path),
                count: branches.length,
                shape: branch?.label ?? `shape ${index + 1}`,
                failure: closest?.[1].message ?? 'no shape matched',
            });
        }
        bad(path, 'match exactly one of its shapes');
    }
    return { selected, tolerateUnknownFields };
}
function conditionalBranch(value, { codec, definitions }, context) {
    if (!codec.when)
        return undefined;
    let matched = true;
    try {
        executeNode(value, codec.when.test, {
            ...codecMode((context.direction ?? context.mode) === 'response', true),
            path: context.path ?? 'input',
            depth: (context.depth ?? 0) + 1,
            definitions,
            allowUnknownResponseFields: false,
        });
    }
    catch (error) {
        if (!(error instanceof SdkError) || !validationFailures.has(error))
            throw error;
        matched = false;
    }
    return matched ? codec.when.then : codec.when.else;
}
const numericSearchLimit = 256;
/** Resolve circular dependencies only after ordinary union selection stalls.
 * A hypothesis contributes numeric meaning only if its branches are selected
 * by the original unions, including their oneOf and response-tolerance policies.
 */
function jointNumericView(value, unions, context) {
    if (unions.length < 2)
        return undefined;
    const convertible = (child, depth = 0) => {
        if (depth > 256)
            bad(context.path ?? 'input', 'value exceeds supported nesting depth or contains a cycle');
        if (typeof child === 'bigint')
            return true;
        if (typeof child === 'string')
            return exactDecimal.test(child);
        if (child instanceof ParsedNumber || child instanceof RawNumber)
            return false;
        if (child instanceof CompiledModel)
            child = modelInputs.get(child) ?? child.toJSON();
        return Boolean(child &&
            typeof child === 'object' &&
            Object.values(child).some((value) => convertible(value, depth + 1)));
    };
    if (!convertible(value))
        return undefined;
    const path = context.path ?? 'input';
    // An explicitly string-valued field cannot change under a numeric hypothesis.
    // Reuse full validation for these fields to prune incompatible literal tags.
    const choices = unions.map(({ codec, definitions, branches }) => branches.filter((branch) => {
        if ((branches === codec.exactlyOne && codec.tag) || !value || typeof value !== 'object')
            return true;
        try {
            for (const [key, field] of Object.entries(branch.fields ?? {}))
                if (field.value.kind === 'string' && Object.hasOwn(value, key))
                    executeNode(value[key], field, {
                        ...codecMode((context.direction ?? context.mode) === 'response', true),
                        definitions: branch.definitions ?? codec.definitions ?? definitions,
                        path: `${path}.${key}`,
                        depth: (context.depth ?? 0) + 1,
                    });
            return true;
        }
        catch (error) {
            if (error instanceof SdkError && validationFailures.has(error))
                return false;
            throw error;
        }
    }));
    function* groups(branches, multiple, start = 0, prefix = []) {
        for (let i = start; i < branches.length; i++) {
            const branch = branches[i];
            if (!branch)
                continue;
            const selected = [...prefix, branch];
            yield selected;
            if (multiple)
                yield* groups(branches, true, i + 1, selected);
        }
    }
    const chosen = [];
    const search = (index) => {
        const scope = unions[index];
        if (scope) {
            for (const branches of groups(choices[index] ?? [], scope.branches === scope.codec.some)) {
                chosen.push({ scope, branches });
                const found = search(index + 1);
                chosen.pop();
                if (found)
                    return found;
            }
            return undefined;
        }
        const remaining = context.search.remaining.get(path) ?? numericSearchLimit;
        context.search.remaining.set(path, remaining - 1);
        if (remaining <= 0) {
            context.search.exhausted = true;
            bad(path, 'numeric interpretation exceeds 256 alternative combinations');
        }
        try {
            const candidate = numericView(value, chosen.flatMap(({ scope, branches }) => branches.map((codec) => ({ codec, definitions: scope.definitions }))), { ...context, depth: (context.depth ?? 0) + 1 });
            if (!numericViewChanged(value, candidate))
                return undefined;
            for (const { scope, branches } of chosen) {
                const branchContext = {
                    ...codecMode((context.direction ?? context.mode) === 'response', true),
                    path: context.path ?? 'input',
                    definitions: scope.definitions,
                    depth: (context.depth ?? 0) + 1,
                };
                const { selected } = selectAlternatives(candidate, scope.branches, scope.branches === scope.codec.exactlyOne, scope.codec.tag, scope.codec.nullableAlternative, context, (branch, allowUnknownResponseFields) => {
                    try {
                        executeNode(candidate, branch, { ...branchContext, allowUnknownResponseFields });
                        return true;
                    }
                    catch (error) {
                        if (error instanceof SdkError && validationFailures.has(error))
                            return error;
                        throw error;
                    }
                });
                if (branches.some((branch) => !selected.includes(branch)))
                    return undefined;
                // Untagged selection fully validates its branches. Tagged selection
                // deliberately leaves other constraints to the caller's validation mode.
            }
            return { value: candidate };
        }
        catch (error) {
            if (context.search.exhausted)
                throw error;
            if (error instanceof SdkError && validationFailures.has(error))
                return undefined;
            throw error;
        }
    };
    return search(0);
}
/** Interpretation only adds numeric meaning; unchanged subtrees need no traversal. */
function numericViewChanged(before, after, depth = 0) {
    if (before === after || depth > 256)
        return false;
    if (after instanceof ParsedNumber)
        return !(before instanceof ParsedNumber);
    if (!before || !after || typeof before !== 'object' || typeof after !== 'object')
        return false;
    return Object.entries(after).some(([key, child]) => numericViewChanged(before[key], child, depth + 1));
}
/** Branch views differ only in established numeric meaning, never in JSON data. */
function mergeNumericViews(left, right, depth = 0) {
    if (depth > 256)
        bad('value', 'value exceeds the supported nesting depth (256) or contains a cycle');
    if (left instanceof Date && typeof right === 'string')
        return right;
    if (left === right || left instanceof ParsedNumber)
        return left;
    if (right instanceof ParsedNumber)
        return right;
    if (left instanceof CompiledModel)
        left = left.toJSON();
    if (right instanceof CompiledModel)
        right = right.toJSON();
    if (!left || !right || typeof left !== 'object' || typeof right !== 'object')
        return left;
    if (Array.isArray(left)) {
        const children = left.map((child, index) => mergeNumericViews(child, right[index], depth + 1));
        return children.every((child, index) => child === left[index]) ? left : children;
    }
    const entries = Object.entries(left).map(([key, child]) => [key, mergeNumericViews(child, right[key], depth + 1)]);
    if (entries.every(([key, child]) => child === left[key]))
        return left;
    return Object.fromEntries(entries);
}
/** Follow same-instance declarations with the registry of each reference. */
function codecShapes(scopes, path, depth, alternatives) {
    const shapes = [];
    const collect = ({ codec, definitions }, level) => {
        if (level > 256)
            bad(path, 'value exceeds the supported nesting depth (256) or contains a cycle');
        definitions = codec.definitions ?? definitions;
        if (codec.reference) {
            const target = Object.hasOwn(definitions, codec.reference)
                ? definitions[codec.reference]
                : undefined;
            if (!target)
                bad(path, 'unresolved recursive model ' + codec.reference);
            collect({ codec: target, definitions }, level + 1);
        }
        else {
            shapes.push({ codec, definitions });
            for (const child of [
                ...(codec.every ?? []),
                ...(alternatives?.({ codec, definitions }) ?? []),
            ])
                collect({ codec: child, definitions }, level + 1);
        }
    };
    scopes.forEach((scope) => collect(scope, depth));
    return shapes;
}
/** Every added number must still have a positive declaration in the final selection.
 * Interpretation can invalidate a previously matching branch through negation.
 * Validate provenance before any encoding, including fields accepted as unknown.
 */
function assertNumericSources(source, value, scopes, context) {
    if (source instanceof CompiledModel)
        source = source.toJSON();
    if (!numericViewChanged(source, value))
        return;
    const path = context.path ?? 'input';
    const depth = context.depth ?? 0;
    const shapes = codecShapes(scopes, path, depth, ({ codec, definitions }) => {
        const conditional = conditionalBranch(value, { codec, definitions }, context);
        return [
            ...(conditional ? [conditional] : []),
            ...[codec.exactlyOne, codec.some].flatMap((branches) => {
                if (!branches)
                    return [];
                return selectAlternatives(value, branches, branches === codec.exactlyOne, codec.tag, codec.nullableAlternative, context, (branch, allowUnknownResponseFields) => {
                    try {
                        executeNode(value, branch, {
                            ...codecMode((context.direction ?? context.mode) === 'response', true),
                            path,
                            depth: depth + 1,
                            definitions,
                            allowUnknownResponseFields,
                        });
                        return true;
                    }
                    catch (error) {
                        if (error instanceof SdkError && validationFailures.has(error))
                            return error;
                        throw error;
                    }
                }).selected;
            }),
        ];
    });
    if (value instanceof ParsedNumber) {
        if (!shapes.some(({ codec }) => exactValue(codec.value) ||
            (codec.value.kind === 'native-number' && typeof source === 'number')))
            bad(path, 'numeric interpretation depends on an unmatched alternative');
        return;
    }
    if (!value || typeof value !== 'object')
        return;
    const original = source && typeof source === 'object' ? source : {};
    for (const [key, child] of Object.entries(value)) {
        const children = shapes.flatMap(({ codec, definitions }) => {
            const field = Array.isArray(value)
                ? codec.element
                : Object.hasOwn(codec.fields ?? {}, key)
                    ? codec.fields?.[key]
                    : typeof codec.extra === 'object'
                        ? codec.extra
                        : undefined;
            return field ? [{ codec: field, definitions }] : [];
        });
        assertNumericSources(original[key], child, children, {
            ...context,
            path: Array.isArray(value) ? `${path}[${key}]` : pathKey(path, key),
            depth: depth + 1,
        });
    }
}
/** Give every conjunct the same JSON numeric view of caller-owned SDK values.
 * Walk the finite value, resolving named shapes as needed; never expand a recursive
 * schema or infer a number from a string without a positive numeric declaration.
 * Alternative candidates establish their own view before full branch matching.
 */
function numericView(value, scopes, context, previous) {
    if (!scopes.length)
        return value;
    // Revisit a matched branch only where another branch added numeric meaning.
    // The previous view was computed with these same scopes and direction policy.
    if (previous && !numericViewChanged(previous.value, value))
        return value;
    const previousChild = (key) => previous && previous.value && typeof previous.value === 'object'
        ? { value: previous.value[key] }
        : undefined;
    const depth = context.depth ?? 0;
    const path = context.path ?? 'input';
    if (context.search.exhausted)
        bad(path, 'numeric interpretation exceeds 256 alternative combinations');
    if (depth > 256)
        bad(path, 'value exceeds the supported nesting depth (256) or contains a cycle');
    if (value instanceof CompiledModel)
        value = modelInputs.get(value) ?? value.toJSON();
    const shapes = codecShapes(scopes, path, depth);
    context = {
        ...context,
        sensitive: context.sensitive ||
            shapes.some(({ codec }) => codec.sensitive) ||
            sensitivePath(path, context.redactFields),
    };
    if (typeof value === 'bigint' &&
        (context.direction ?? context.mode) !== 'response' &&
        shapes.some(({ codec }) => codec.value.kind === 'exact-integer'))
        value = new ParsedNumber(value.toString());
    if (value instanceof Date &&
        (context.direction ?? context.mode) !== 'response' &&
        shapes.some(({ codec }) => codec.value.kind === 'date-time')) {
        if (!Number.isFinite(value.getTime()))
            bad(path, 'expected a valid Date');
        value = value.toISOString();
    }
    if (typeof value === 'string' &&
        shapes.some(({ codec }) => exactValue(codec.value) &&
            codec.numberInput !== 'explicit' &&
            (codec.value.kind === 'exact-integer' ? exactInteger : exactDecimal).test(value)))
        value = new ParsedNumber(value);
    if (Array.isArray(value)) {
        const children = shapes.flatMap(({ codec, definitions }) => codec.element ? [{ codec: codec.element, definitions }] : []);
        if (children.length) {
            denseArray(value, path);
            value = value.map((child, i) => numericView(child, children, { ...context, path: `${path}[${i}]`, depth: depth + 1 }, previousChild(String(i))));
        }
    }
    else if (value &&
        typeof value === 'object' &&
        !(value instanceof ParsedNumber) &&
        !(value instanceof Date)) {
        value = Object.fromEntries(Object.entries(value).map(([key, child]) => {
            // Request omission is decided before a property's union is matched.
            // Required fields are still checked by executeNode on the parent.
            if (child === undefined && (context.direction ?? context.mode) !== 'response')
                return [key, child];
            const children = shapes.flatMap(({ codec, definitions }) => {
                const field = Object.hasOwn(codec.fields ?? {}, key)
                    ? codec.fields[key]
                    : typeof codec.extra === 'object'
                        ? codec.extra
                        : undefined;
                return field ? [{ codec: field, definitions }] : [];
            });
            return [
                key,
                numericView(child, children, { ...context, path: `${path}.${key}`, depth: depth + 1 }, previousChild(key)),
            ];
        }));
    }
    const unions = shapes.flatMap(({ codec, definitions }) => [codec.exactlyOne, codec.some].flatMap((branches) => branches ? [{ codec, definitions, branches }] : []));
    let pending = unions;
    // A constraint-only union may need the numeric view supplied by another
    // conjunct. Retry it after successful selections, independent of allOf order.
    // Each productive pass removes a union. If no selection can progress, retain
    // the validation failure rather than returning a partially interpreted value.
    while (pending.length) {
        const before = value;
        const deferred = [];
        let failure;
        for (const scope of pending) {
            const { codec, definitions, branches } = scope;
            try {
                const candidates = new Map();
                const { selected, tolerateUnknownFields } = selectAlternatives(value, branches, branches === codec.exactlyOne, codec.tag, codec.nullableAlternative, context, (branch, allowUnknownFields) => {
                    try {
                        const branchContext = {
                            ...codecMode((context.direction ?? context.mode) === 'response', true),
                            search: context.search,
                            path,
                            definitions,
                            depth: depth + 1,
                            allowUnknownResponseFields: allowUnknownFields,
                        };
                        const candidate = numericView(value, [{ codec: branch, definitions }], branchContext);
                        executeNode(candidate, branch, branchContext);
                        candidates.set(branch, candidate);
                        return true;
                    }
                    catch (error) {
                        if (error instanceof SdkError && validationFailures.has(error))
                            return error;
                        throw error;
                    }
                });
                if (!selected.length) {
                    deferred.push(scope);
                    continue;
                }
                // Reuse every matched view. Rewalking all selected branches makes
                // overlapping recursive anyOf schemas exponential even without numbers.
                if (selected.every((branch) => candidates.has(branch))) {
                    for (const branch of selected)
                        value = mergeNumericViews(value, candidates.get(branch));
                    let changed;
                    do {
                        const beforeRefinement = value;
                        for (const branch of selected) {
                            const candidate = candidates.get(branch);
                            if (!numericViewChanged(candidate, value))
                                continue;
                            const refined = numericView(value, [{ codec: branch, definitions }], {
                                ...codecMode((context.direction ?? context.mode) === 'response', true),
                                search: context.search,
                                path,
                                depth: depth + 1,
                                allowUnknownResponseFields: tolerateUnknownFields,
                            }, { value: candidate });
                            candidates.set(branch, refined);
                            value = mergeNumericViews(value, refined);
                        }
                        changed = numericViewChanged(beforeRefinement, value);
                    } while (changed);
                }
                else {
                    value = numericView(value, selected.map((branch) => ({ codec: branch, definitions })), {
                        ...context,
                        depth: depth + 1,
                        allowUnknownResponseFields: tolerateUnknownFields,
                    });
                }
            }
            catch (error) {
                if (!(error instanceof SdkError) || !validationFailures.has(error))
                    throw error;
                failure ??= error;
                deferred.push(scope);
            }
        }
        // An earlier anyOf may gain compatible numeric branches after a later
        // conjunct supplies their required numeric context. Retry all unions only
        // when numeric meaning changed; single recursive unions keep their fast path.
        if (unions.length > 1 && numericViewChanged(before, value)) {
            pending = unions;
            continue;
        }
        if (deferred.length === pending.length) {
            const joint = jointNumericView(value, unions, context);
            if (joint) {
                value = joint.value;
                pending = unions;
                continue;
            }
            if (failure)
                throw failure;
            break;
        }
        pending = deferred;
    }
    if (context.search.exhausted)
        bad(path, 'numeric interpretation exceeds 256 alternative combinations');
    for (const scope of shapes) {
        const branch = conditionalBranch(value, scope, context);
        if (branch)
            value = numericView(value, [{ codec: branch, definitions: scope.definitions }], {
                ...context,
                depth: depth + 1,
            });
    }
    return value;
}
/** Internal descriptor entry point. Raw schemas are accepted only by the adapter above. */
export function executeCodec(value, s, context) {
    if (!['request', 'response', 'match'].includes(context.mode))
        throw new Error('Unknown codec execution mode');
    const scopes = [{ codec: s, definitions: context.definitions ?? {} }];
    const interpreted = numericView(value, scopes, {
        ...context,
        search: { remaining: new Map(), exhausted: false },
    });
    assertNumericSources(value, interpreted, scopes, context);
    return executeNode(interpreted, s, context);
}
function executeNode(value, s, context) {
    const { path = 'input', redactFields = [], depth = 0, allowUnknownResponseFields = false, } = context;
    const sensitive = context.sensitive || s.sensitive || sensitivePath(path, redactFields);
    const response = (context.direction ?? context.mode) === 'response';
    const matching = context.mode === 'match';
    let validateConstraints = s.constraints ?? context.validateConstraints ?? true;
    let definitions = s.definitions ?? context.definitions ?? {};
    if ((!response || matching) &&
        s.literal !== undefined &&
        jsonIdentity(value) !== jsonIdentity(parseJson(s.literal, true)))
        enumError(path, value, [parseJson(s.literal, true)], sensitive);
    if (depth > 256)
        bad(path, 'value exceeds the supported nesting depth (256) or contains a cycle');
    if (s.reference) {
        const target = Object.hasOwn(definitions, s.reference) ? definitions[s.reference] : undefined;
        if (!target)
            return bad(path, 'unresolved recursive model ' + s.reference);
        return executeNode(value, target, {
            ...codecMode(response, matching),
            sensitive,
            path: path,
            dictionaryValue: context.dictionaryValue ?? false,
            redactFields: redactFields,
            definitions: definitions,
            depth: depth + 1,
            validateConstraints: validateConstraints,
            allowUnknownResponseFields: allowUnknownResponseFields,
        });
    }
    if (value instanceof CompiledModel)
        value = modelInputs.get(value) ?? value.toJSON();
    wireKind(s.value); // Exhaustively reject unknown instruction kinds.
    if (s.every || s.some || s.exactlyOne || s.exclude || s.when) {
        const { every: allOf, some: anyOf, exactlyOne: oneOf, exclude: not, tag: discriminator, when, ...base } = s;
        let result = executeNode(value, base, {
            ...codecMode(response, matching),
            sensitive,
            path: path,
            dictionaryValue: context.dictionaryValue ?? false,
            redactFields: redactFields,
            definitions: definitions,
            depth: depth + 1,
            validateConstraints: validateConstraints,
            allowUnknownResponseFields: allowUnknownResponseFields,
        });
        // Matching executes the complete branch. Reuse that result when this node
        // is itself matching; re-executing each selected recursive branch doubles
        // the work at every value depth. Ordinary decoding/encoding still runs in
        // its own mode, whose enum, bound and unknown-field policies differ.
        const matched = new Map();
        const matches = (branch, allowUnknownFields) => {
            try {
                const result = executeNode(value, branch, {
                    ...codecMode(response, true),
                    sensitive,
                    path: path,
                    dictionaryValue: context.dictionaryValue ?? false,
                    redactFields: redactFields,
                    definitions: definitions,
                    depth: depth + 1,
                    validateConstraints: validateConstraints,
                    allowUnknownResponseFields: allowUnknownFields,
                });
                const results = matched.get(branch) ?? new Map();
                results.set(allowUnknownFields, result);
                matched.set(branch, results);
                return true;
            }
            catch (error) {
                if (error instanceof SdkError && validationFailures.has(error))
                    return error;
                throw error;
            }
        };
        if (not && matches(not, false) === true) {
            const input = value && typeof value === 'object' && !Array.isArray(value)
                ? value
                : undefined;
            const fields = input &&
                s.excludeFields?.find((group) => group.every((key) => hasDefinedField(input, key)));
            if (!fields)
                issue(path, 'forbidden');
            const paths = fields.map((field) => publicParam(pathKey(path, field)));
            const last = paths.pop();
            issue(path, paths.length ? 'forbiddenFields' : 'forbiddenField', {
                fields: paths.length ? paths.join(', ') + ' and ' + last : last,
            });
        }
        const conditional = conditionalBranch(value, { codec: s, definitions }, context);
        for (const branch of [...(allOf ?? []), ...(conditional ? [conditional] : [])])
            result = combine(result, executeNode(value, branch, {
                ...codecMode(response, matching),
                sensitive,
                path: path,
                dictionaryValue: context.dictionaryValue ?? false,
                redactFields: redactFields,
                definitions: definitions,
                depth: depth + 1,
                validateConstraints: validateConstraints,
                allowUnknownResponseFields: allowUnknownResponseFields,
            }), path, value);
        for (const [keyword, branches] of [
            ['oneOf', oneOf],
            ['anyOf', anyOf],
        ]) {
            if (!branches)
                continue;
            const { selected, tolerateUnknownFields } = selectAlternatives(value, branches, keyword === 'oneOf', discriminator, s.nullableAlternative, { ...context, sensitive }, matches);
            for (const branch of selected) {
                const results = matched.get(branch);
                result = combine(result, matching && results?.has(tolerateUnknownFields)
                    ? results.get(tolerateUnknownFields)
                    : executeNode(value, branch, {
                        ...codecMode(response, matching),
                        sensitive,
                        path: path,
                        dictionaryValue: context.dictionaryValue ?? false,
                        redactFields: redactFields,
                        definitions: definitions,
                        depth: depth + 1,
                        validateConstraints: validateConstraints,
                        allowUnknownResponseFields: tolerateUnknownFields,
                    }), path, value);
            }
        }
        if (response &&
            result &&
            typeof result === 'object' &&
            !Array.isArray(result) &&
            !(result instanceof ParsedNumber)) {
            const object = Object.assign(Object.create(null), result);
            inspectResponseObject(object, s, redactFields, definitions);
            return object;
        }
        return result;
    }
    if (value === null) {
        if ((!response || matching) && s.members && !s.members.includes(null))
            enumError(path, value, s.members, sensitive);
        if (s.nullable)
            return null;
        return bad(path, 'null is not permitted');
    }
    const type = wireKind(s.value);
    // Positive declarations establish numeric meaning in numericView before
    // matching. A remaining string is JSON text, including inside a negation;
    // the numeric branch being tested must not reinterpret it as an SDK number.
    if ((matching || (!response && s.numberInput === 'explicit')) &&
        exactValue(s.value) &&
        typeof value === 'string')
        return bad(path, `expected ${type}; received a JSON string`);
    if (!response &&
        type === 'integer' &&
        value instanceof ExactNumber &&
        !exactInteger.test(value.value))
        return bad(path, 'expected an integer string');
    const numberToken = value instanceof ParsedNumber ? value.value : undefined;
    if (value instanceof ParsedNumber) {
        if (type === undefined) {
            const token = value.value;
            if ((!response || matching) &&
                s.members &&
                !s.members.some((v) => typeof v === 'number' && compareDecimal(token, String(v)) === 0))
                enumError(path, value, s.members, sensitive);
            if (!response || matching)
                numericConstraints(value.value, s, path, validateConstraints || matching);
            return response ? value : new RawNumber(value.value);
        }
        if (type === 'integer') {
            const token = integerToken(value.value, path);
            value = exactValue(s.value) ? token : Number(token);
        }
        else if (type === 'number')
            value = exactValue(s.value) ? value.value : Number(value.value);
        else
            return bad(path, `expected ${type}; received a JSON number`);
    }
    const exactEnum = exactValue(s.value) || s.value.kind === 'native-number';
    if ((!response || matching) &&
        s.members &&
        !(exactEnum
            ? (typeof value === 'string' || typeof value === 'number') &&
                exactDecimal.test(String(value)) &&
                s.members.some((member) => typeof member === 'number' &&
                    compareDecimal(numberToken ?? String(value), String(member)) === 0)
            : s.members.some((member) => member === value)))
        enumError(path, value, s.members, sensitive);
    if (type === 'integer' || type === 'number') {
        const exact = exactValue(s.value);
        if (exact) {
            const token = typeof value === 'number' && Number.isSafeInteger(value) ? String(value) : value;
            if (typeof token !== 'string' ||
                !(type === 'integer' ? exactInteger : exactDecimal).test(token))
                return bad(path, type === 'integer' ? 'expected an integer string' : 'expected an exact numeric string');
            if (!response || matching)
                numericConstraints(token, s, path, validateConstraints || matching);
            return response ? token : new RawNumber(token);
        }
        if (s.value.kind === 'native-number') {
            if (typeof value !== 'number' || !Number.isFinite(value))
                return typeError(path, 'a finite number', value);
            if (!response || matching)
                numericConstraints(numberToken ?? String(value), s, path, validateConstraints || matching);
            return value;
        }
        if (typeof value !== 'number' || !Number.isSafeInteger(value))
            return bad(path, 'expected a safe integer in ±(2^53 − 1)', 'invalid_value');
        if (!response || matching)
            numericConstraints(String(value), s, path, validateConstraints || matching);
        return value;
    }
    if (type === 'null')
        return typeError(path, 'null', value);
    if (type === 'object' ||
        (type === undefined && value && typeof value === 'object' && !Array.isArray(value))) {
        if (!value || typeof value !== 'object' || Array.isArray(value))
            return typeError(path, 'an object', value);
        const entries = value;
        for (const k of response ? s.requiredOutput : s.requiredInput)
            if (!hasDefinedField(entries, k))
                bad(pathKey(path, k), 'required field is missing');
        const out = Object.create(null);
        for (const [k, v] of Object.entries(entries)) {
            if (v === undefined && !response)
                continue;
            if (s.propertyNames)
                executeNode(k, s.propertyNames, {
                    mode: 'match',
                    direction: 'response',
                    path: `${path}[${JSON.stringify(k)}]`,
                    definitions,
                    depth: depth + 1,
                    validateConstraints: true,
                });
            const child = Object.hasOwn(s.fields ?? {}, k) ? s.fields[k] : undefined;
            if (!response && child?.rejectInput)
                bad(pathKey(path, k), 'readOnly fields cannot be sent');
            if (child)
                out[k] = executeNode(v, child, {
                    ...codecMode(response, matching),
                    sensitive,
                    path: pathKey(path, k),
                    redactFields: redactFields,
                    definitions: definitions,
                    depth: depth + 1,
                    validateConstraints: validateConstraints,
                    allowUnknownResponseFields: allowUnknownResponseFields,
                });
            else if ((!response || (matching && !allowUnknownResponseFields)) && s.extra === false)
                issue(pathKey(path, k), 'unknown', {
                    where: publicParam(path) === 'body'
                        ? 'this input'
                        : 'this ' +
                            publicParam(path)
                                .replace(/\[\d+\]$/, '')
                                .split('.')
                                .at(-1)
                                .replaceAll('_', ' ')
                                .replace(/s$/, ''),
                    suggestion: suggestion(k, Object.keys(s.fields ?? {})),
                });
            else if (typeof s.extra === 'object')
                out[k] = executeNode(v, s.extra, {
                    ...codecMode(response, matching),
                    sensitive,
                    path: pathKey(path, k),
                    dictionaryValue: true,
                    redactFields: redactFields,
                    definitions: definitions,
                    depth: depth + 1,
                    validateConstraints: validateConstraints,
                    allowUnknownResponseFields: allowUnknownResponseFields,
                });
            else
                out[k] = v;
        }
        if ((!response || matching) && (validateConstraints || matching)) {
            const count = Object.keys(out).length;
            if (s.checks.minProperties !== undefined && count < s.checks.minProperties)
                issue(path, 'minProperties', { limit: s.checks.minProperties, length: count });
            if (s.checks.maxProperties !== undefined && count > s.checks.maxProperties)
                issue(path, 'maxProperties', { limit: s.checks.maxProperties, length: count });
        }
        if (response)
            inspectResponseObject(out, s, redactFields, definitions);
        return out;
    }
    if (type === 'array' || (type === undefined && Array.isArray(value))) {
        if (!Array.isArray(value))
            return typeError(path, 'an array', value);
        denseArray(value, path);
        if ((!response || matching) && (validateConstraints || matching)) {
            if (s.checks.minItems !== undefined && value.length < s.checks.minItems)
                issue(path, 'minItems', { limit: s.checks.minItems, length: value.length });
            if (s.checks.maxItems !== undefined && value.length > s.checks.maxItems)
                issue(path, 'maxItems', { limit: s.checks.maxItems, length: value.length });
            if (s.checks.uniqueItems &&
                new Set(value.map((child) => jsonIdentity(child, depth + 1))).size !== value.length)
                issue(path, 'uniqueItems', {});
            if (s.includes &&
                !value.some((child, index) => {
                    try {
                        executeNode(child, s.includes, {
                            ...codecMode(response, true),
                            sensitive,
                            path: `${path}[${index}]`,
                            definitions,
                            depth: depth + 1,
                            allowUnknownResponseFields: false,
                        });
                        return true;
                    }
                    catch (error) {
                        if (error instanceof SdkError && validationFailures.has(error))
                            return false;
                        throw error;
                    }
                }))
                issue(path, 'contains', {});
        }
        return value.map((v, i) => executeNode(v, s.element ?? ANY_CODEC, {
            ...codecMode(response, matching),
            sensitive,
            path: `${path}[${i}]`,
            redactFields: redactFields,
            definitions: definitions,
            depth: depth + 1,
            validateConstraints: validateConstraints,
            allowUnknownResponseFields: allowUnknownResponseFields,
        }));
    }
    if (type === 'string' && typeof value !== 'string')
        return typeError(path, 'a string', value);
    if (typeof value === 'string' && (!response || matching)) {
        if (/[\uD800-\uDFFF]/u.test(value))
            bad(path, 'expected well-formed Unicode');
        if (validateConstraints || matching) {
            const length = [...value].length;
            if (s.checks.minLength !== undefined && length < s.checks.minLength)
                issue(path, 'minLength', { limit: s.checks.minLength, length: length });
            if (s.checks.maxLength !== undefined && length > s.checks.maxLength)
                issue(path, 'maxLength', { limit: s.checks.maxLength, length: length });
            if (s.checks.pattern !== undefined && !new RegExp(s.checks.pattern, 'u').test(value))
                issue(path, s.checks.pattern === '^[A-Z]{3}$' &&
                    !context.dictionaryValue &&
                    (path === 'currency' || path.endsWith('.currency'))
                    ? 'uppercaseCurrency'
                    : 'pattern');
        }
    }
    if (type === undefined && typeof value === 'number' && (!response || matching))
        numericConstraints(String(value), s, path, validateConstraints || matching);
    if (type === 'boolean' && typeof value !== 'boolean')
        return typeError(path, 'a boolean', value);
    return value;
}
export function serialize(value, schema) {
    return encode(normalize(value, schema));
}
export function isKnownVariant(value, schema) {
    return isKnownCodec(value, compileCodec(schema));
}
export function isKnownCodec(value, codec, certificate) {
    if (certificate && !certifies(value, certificate))
        return false;
    try {
        let definitions = codec.definitions ?? {};
        for (let depth = 0; codec.reference; depth++) {
            if (depth > 256)
                bad('response', 'codec reference exceeds nesting limit');
            const target = Object.hasOwn(definitions, codec.reference)
                ? definitions[codec.reference]
                : undefined;
            if (!target)
                return false;
            codec = target;
            definitions = codec.definitions ?? definitions;
        }
        if (!codec.exactlyOne && !codec.some)
            return false;
        const tag = codec.tag;
        if (tag &&
            (!value ||
                typeof value !== 'object' ||
                !Object.hasOwn(value, tag) ||
                !codec.exactlyOne?.some((branch) => (branch.tagValues ?? branch.fields?.[tag]?.members)?.some((member) => member === value[tag]))))
            return false;
        executeCodec(value, codec, {
            mode: 'match',
            direction: 'response',
            path: 'response',
            allowUnknownResponseFields: true,
            definitions,
        });
        return true;
    }
    catch (error) {
        if (error instanceof SdkError && validationFailures.has(error))
            return false;
        throw error;
    }
}
export function redact(value, schema, fields = [], definitions = {}, depth = 0) {
    return redactCodec(value, schema ? compileCodec(schemaWithDefinitions(schema, definitions)) : undefined, fields, {}, depth);
}
export function redactCodec(value, schema, fields = [], definitions = {}, depth = 0) {
    if (depth > 256)
        return '[Nesting limit]';
    definitions = schema?.definitions ?? definitions;
    if (schema?.sensitive)
        return '[REDACTED]';
    if (schema?.reference) {
        const target = definitions[schema.reference];
        return target
            ? redactCodec(value, target, fields, definitions, depth + 1)
            : '[Unresolved model]';
    }
    const shapes = (s) => s?.reference
        ? [s, ...shapes(definitions[s.reference])]
        : s
            ? [
                s,
                ...[
                    ...(s.every ?? []),
                    ...(s.some ?? []),
                    ...(s.exactlyOne ?? []),
                    ...(s.when?.then ? [s.when.then] : []),
                    ...(s.when?.else ? [s.when.else] : []),
                ].flatMap(shapes),
            ]
            : [];
    const schemas = shapes(schema);
    if (schemas.some((s) => s.sensitive))
        return '[REDACTED]';
    if (value instanceof ParsedNumber)
        return value;
    if (Array.isArray(value))
        return value.map((v) => redactCodec(v, { ...ANY_CODEC, every: schemas.flatMap((s) => (s.element ? [s.element] : [])) }, fields, definitions, depth + 1));
    if (value && typeof value === 'object')
        return Object.fromEntries(Object.entries(value).map(([k, v]) => [
            k,
            sensitiveKey(k, fields)
                ? '[REDACTED]'
                : redactCodec(v, {
                    ...ANY_CODEC,
                    every: schemas.flatMap((s) => Object.hasOwn(s.fields ?? {}, k)
                        ? [s.fields[k]]
                        : typeof s.extra === 'object'
                            ? [s.extra]
                            : []),
                }, fields, definitions, depth + 1),
        ]));
    return value;
}
const modelInputs = new WeakMap();
class CompiledModel {
    dynamicCodec;
    value;
    codec;
    constructor(value, codec, dynamicCodec) {
        this.dynamicCodec = dynamicCodec;
        this.codec = codec;
        const unwrap = (v, depth = 0) => {
            if (depth > 256)
                bad('value', 'value exceeds the supported nesting depth or contains a cycle');
            if (v instanceof CompiledModel)
                return unwrap(v.toJSON(), depth + 1);
            if (v instanceof RawNumber)
                return v.value;
            if (Array.isArray(v))
                return v.map((child) => unwrap(child, depth + 1));
            if (v && typeof v === 'object')
                return Object.assign(Object.create(null), Object.fromEntries(Object.entries(v).map(([key, child]) => [key, unwrap(child, depth + 1)])));
            return v;
        };
        const normalized = executeCodec(value, this.codec, { mode: 'request' });
        modelInputs.set(this, parseJson(encode(normalized), true));
        this.value = unwrap(normalized);
    }
    toJSON() {
        return structuredClone(this.value);
    }
    [inspectCustom]() {
        return redactCodec(this.value, this.dynamicCodec ? this.dynamicCodec() : this.codec);
    }
}
/** Public schema adapter; compiled factories use the same model executor. */
export class Model extends CompiledModel {
    constructor(value, schema, compiled) {
        super(value, compiled ?? compileCodec(schema), compiled ? undefined : () => compileCodec(schema));
    }
    static [Symbol.hasInstance](value) {
        return this === Model
            ? value instanceof CompiledModel
            : Function.prototype[Symbol.hasInstance].call(this, value);
    }
}
export function isModel(value) {
    return value instanceof CompiledModel;
}
/** Internal input copy for argument adapters; not exported by the SDK entrypoint. */
export function modelInputValue(model) {
    // Positional arguments must retain numeric kinds while separating body and
    // parameter fields. The public toJSON representation deliberately uses strings.
    const copy = (value) => {
        if (value instanceof ParsedNumber)
            return new ExactNumber(value.value);
        if (Array.isArray(value))
            return value.map(copy);
        if (value && typeof value === 'object')
            return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, copy(child)]));
        return value;
    };
    return copy(modelInputs.get(model) ?? model.toJSON());
}
/** Internal factory; does not expand the public Model class method surface. */
export function modelFromCodec(value, codec) {
    return new CompiledModel(value, codec);
}
const field = (value, path) => path
    .split('.')
    .reduce((v, key) => v !== null &&
    typeof v === 'object' &&
    !(v instanceof ParsedNumber) &&
    (!Array.isArray(v) || /^(?:0|[1-9]\d*)$/.test(key)) &&
    Object.hasOwn(v, key)
    ? v[key]
    : undefined, value);
const encoded = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
function scalar(v) {
    return v instanceof RawNumber ? v.value : String(v);
}
/**
 * Encode a request-codec result as application/x-www-form-urlencoded. Fields use
 * the exploded form style and percent-encoding of query parameters; the contract
 * admits only flat objects of scalars, and undeclared open-object values are checked here.
 */
function formEncode(value) {
    if (value instanceof CompiledModel)
        value = value.toJSON();
    if (!value || typeof value !== 'object' || Array.isArray(value) || value instanceof RawNumber)
        return typeError('input', 'an object', value);
    return Object.entries(value)
        .filter(([, v]) => v !== undefined)
        .map(([name, v]) => {
        if (!(typeof v === 'string' ||
            typeof v === 'boolean' ||
            (typeof v === 'number' && Number.isFinite(v)) ||
            v instanceof RawNumber))
            typeError(pathKey('input', name), 'a boolean, string or number', v);
        return encoded(name) + '=' + encoded(scalar(v));
    })
        .join('&');
}
function userAgent(base, app) {
    let suffix = '';
    if (app !== undefined) {
        if (!isErrorObject(app) ||
            Object.keys(app).some((key) => !['name', 'version', 'url'].includes(key)) ||
            typeof app.name !== 'string' ||
            !/^[A-Za-z0-9._-]{1,64}$/.test(app.name) ||
            (app.version !== undefined &&
                (typeof app.version !== 'string' || !/^[A-Za-z0-9._-]{1,64}$/.test(app.version))))
            invalidOption('appInfo', 'expected name and optional version containing 1 to 64 letters, digits, dots, underscores or hyphens');
        if (app.url !== undefined) {
            try {
                if (typeof app.url !== 'string' ||
                    Array.from(app.url).length > 256 ||
                    /[\s\x00-\x20\x7f\\]/u.test(app.url) ||
                    !/^https:\/\//i.test(app.url) ||
                    new URL(app.url).protocol !== 'https:' ||
                    !new URL(app.url).hostname)
                    throw new Error();
                encodeURI(app.url); // Reject malformed Unicode before building an HTTP header.
            }
            catch {
                invalidOption('appInfo.url', 'expected an absolute HTTPS URL of at most 256 characters');
            }
        }
        suffix = ` ${app.name}${app.version ? '/' + app.version : ''}${app.url ? ' (+' + app.url.replace(/[^\x00-\x7f]/gu, encodeURIComponent) + ')' : ''}`;
    }
    return `${base} (Node.js ${process.versions.node}; ${process.platform} ${process.arch})${suffix}`;
}
function configuration(code, message) {
    return new errors.ConfigurationError(message, { code });
}
function invalidOption(label, message) {
    throw configuration('invalid_option', `${label}: ${message}`);
}
function notAllowed(param, reason) {
    return issue(param, 'notAllowed', { reason });
}
function positive(v, label) {
    if (!Number.isFinite(v) || v <= 0)
        invalidOption(label, 'must be a positive finite number');
    return v;
}
function settleCallError(error, context) {
    const last = context.observations.at(-1);
    if (error instanceof errors.ApiError && last?.state === 'answered') {
        error.outcome = last.inProgress || last.uncertainWrite ? 'unknown' : 'response';
        error.retryAllowed =
            Boolean(context.replaySafe) &&
                error.status !== 401 &&
                error.status !== 412 &&
                (error.outcome === 'unknown' || last.retryAllowed);
    }
    else if (error instanceof errors.ConnectionError ||
        error instanceof errors.CancelledError ||
        (last && last.state !== 'answered')) {
        error.outcome = context.observations.some((attempt) => attempt.state === 'no_answer' ||
            (attempt.state === 'answered' &&
                ((attempt.status >= 500 && attempt.status < 600) || attempt.inProgress)))
            ? 'unknown'
            : 'not_sent';
        error.retryAllowed =
            (error instanceof errors.ConnectionError || error instanceof errors.CancelledError) &&
                Boolean(context.replaySafe) &&
                error.status !== 401 &&
                error.status !== 412;
    }
}
function stopped(signal, outcome = 'unknown') {
    if (signal?.aborted)
        throw createSdkError('cancelled', 'Local request cancelled; this does not cancel the remote operation', outcome);
}
function abortable(promise, signal) {
    return new Promise((resolve, reject) => {
        const abort = () => {
            signal.removeEventListener('abort', abort);
            reject(new Error('HTTP attempt aborted'));
        };
        if (signal.aborted)
            abort();
        else
            signal.addEventListener('abort', abort, { once: true });
        promise.then((value) => {
            signal.removeEventListener('abort', abort);
            resolve(value);
        }, (error) => {
            signal.removeEventListener('abort', abort);
            reject(error);
        });
    });
}
async function delay(ms, signal) {
    stopped(signal);
    await new Promise((resolve, reject) => {
        const timer = schedule(() => {
            signal?.removeEventListener('abort', cancel);
            resolve();
        }, ms);
        const cancel = () => {
            timer?.cancel();
            reject(createSdkError('cancelled', 'Local waiting cancelled', 'unknown'));
        };
        signal?.addEventListener('abort', cancel, { once: true });
    });
}
const safeTransportCodes = new Set([
    'ECONNREFUSED',
    'ENOTFOUND',
    'EAI_AGAIN',
    'ECONNRESET',
    'EPIPE',
    'ETIMEDOUT',
    'EHOSTUNREACH',
    'ENETUNREACH',
    'EADDRNOTAVAIL',
    'ABORT_ERR',
    'UND_ERR_CONNECT_TIMEOUT',
    'UND_ERR_HEADERS_TIMEOUT',
    'UND_ERR_BODY_TIMEOUT',
    'UND_ERR_SOCKET',
    'ERR_TLS_CERT_ALTNAME_INVALID',
    'DEPTH_ZERO_SELF_SIGNED_CERT',
    'SELF_SIGNED_CERT_IN_CHAIN',
    'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
    'CERT_HAS_EXPIRED',
    'CERT_NOT_YET_VALID',
]);
function transportCode(cause) {
    const seen = new Set();
    while (cause instanceof Error && !seen.has(cause)) {
        seen.add(cause);
        if ('code' in cause && typeof cause.code === 'string' && safeTransportCodes.has(cause.code))
            return cause.code;
        cause = cause.cause;
    }
    return undefined;
}
function parseRetryAfter(instruction) {
    const value = instruction.replace(/^[ \t]+|[ \t]+$/g, '');
    if (/^\d+(?:\.\d+)?$/.test(value)) {
        const ms = Number(value) * 1000;
        return Number.isFinite(ms) ? ms : undefined;
    }
    if (!/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) [1-9]\d{3} \d{2}:\d{2}:\d{2} GMT$/.test(value))
        return undefined;
    const date = Date.parse(value);
    return Number.isFinite(date) && new Date(date).toUTCString() === value
        ? Math.max(0, date - Date.now())
        : undefined;
}
function clientBaseUrl(baseUrl) {
    if (baseUrl === undefined)
        throw configuration('invalid_destination', 'baseUrl: required: pass baseUrl because this SDK has no default server');
    if (!isBaseUrlSyntax(baseUrl))
        throw configuration('invalid_destination', 'baseUrl: expected an absolute URL without credentials, whitespace, backslash, query or fragment');
    try {
        return new URL(baseUrl.endsWith('/') ? baseUrl : baseUrl + '/');
    }
    catch {
        throw configuration('invalid_destination', 'baseUrl: expected a valid absolute URL');
    }
}
function destinationUrl(value, base) {
    if (/[\\\x00-\x20]/.test(value))
        throw createSdkError('destination', 'Invalid destination URL');
    try {
        return new URL(value, base);
    }
    catch {
        throw createSdkError('destination', 'Invalid destination URL');
    }
}
const webhookKeySets = new Map();
const webhookKeyFlights = new Map();
const webhookKeyAttempts = new Map();
// After a failed refresh while serving stale keys, wait before blocking requests again.
const webhookKeyRetryAfter = new Map();
const webhookRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const webhookKeysUnavailable = () => {
    throw createSdkError('webhook', 'Webhook JWKS unavailable; respond with 5xx so delivery can retry', 'not_sent', false, undefined, 'webhook_jwks_unavailable');
};
function webhookBase64url(value) {
    if (typeof value !== 'string' || !/^[A-Za-z0-9_-]+$/.test(value))
        return undefined;
    const bytes = Buffer.from(value, 'base64url');
    return bytes.toString('base64url') === value ? bytes : undefined;
}
/** Index just past the JSON string literal starting at `start` in already-valid JSON. */
function webhookJsonStringEnd(text, start) {
    let index = start + 1;
    while (text[index] !== '"')
        index += text[index] === '\\' ? 2 : 1;
    return index + 1;
}
/** Raw text of each direct member or element of the outer container of already-valid JSON. */
function webhookJsonItems(text) {
    const items = [];
    let depth = 0;
    let start = 0;
    for (let index = 0; index < text.length; index++) {
        const char = text[index];
        if (char === '"')
            index = webhookJsonStringEnd(text, index) - 1;
        else if (char === '{' || char === '[') {
            if (depth++ === 0)
                start = index + 1;
        }
        else if ((char === ',' && depth === 1) || ((char === '}' || char === ']') && --depth === 0)) {
            const item = text.slice(start, index).trim();
            if (item)
                items.push(item);
            start = index + 1;
        }
    }
    return items;
}
/** One JSON object with unique direct member names, mapped to raw member text. */
function webhookJsonObject(text) {
    let value;
    try {
        value = JSON.parse(text);
    }
    catch {
        return undefined;
    }
    if (!webhookRecord(value))
        return undefined;
    const members = new Map();
    for (const item of webhookJsonItems(text)) {
        const end = webhookJsonStringEnd(item, 0);
        const name = JSON.parse(item.slice(0, end));
        if (typeof name !== 'string' || members.has(name))
            return undefined;
        members.set(name, item.slice(item.indexOf(':', end) + 1).trim());
    }
    return members;
}
const webhookJsonString = (members, name) => {
    const raw = members.get(name);
    const value = raw?.startsWith('"') ? JSON.parse(raw) : undefined;
    return typeof value === 'string' ? value : undefined;
};
const webhookJsonInteger = (members, name) => {
    const raw = members.get(name);
    if (raw === undefined || !/^-?(?:0|[1-9][0-9]*)$/.test(raw))
        return undefined;
    const value = Number(raw);
    return Number.isSafeInteger(value) ? value : undefined;
};
/** Validate a JWKS document's shape: unique members, a keys array, and a string kid per key. */
function webhookJwks(text) {
    const raw = webhookJsonObject(text)?.get('keys');
    if (!raw?.startsWith('['))
        throw new Error('Invalid JWKS');
    return webhookJsonItems(raw).map((item) => {
        const members = webhookJsonObject(item);
        const kid = members && webhookJsonString(members, 'kid');
        if (!members || kid === undefined)
            throw new Error('Invalid JWK');
        return { kid, members };
    });
}
/**
 * Select the key for kid; other keys, including unsupported key types, are ignored. A duplicate
 * kid makes the trusted set ambiguous; a unique but unusable key fails only the token naming it.
 */
async function webhookSelectKey(keys, kid) {
    const matches = keys.filter((key) => key.kid === kid);
    const key = matches[0]?.members;
    if (!key)
        return 'unknown';
    if (matches.length !== 1)
        return 'duplicate';
    const x = webhookJsonString(key, 'x');
    const y = webhookJsonString(key, 'y');
    if (x === undefined ||
        y === undefined ||
        webhookJsonString(key, 'kty') !== 'EC' ||
        webhookJsonString(key, 'crv') !== 'P-256' ||
        webhookBase64url(x)?.length !== 32 ||
        webhookBase64url(y)?.length !== 32 ||
        (key.has('alg') && webhookJsonString(key, 'alg') !== 'ES256') ||
        (key.has('use') && webhookJsonString(key, 'use') !== 'sig'))
        return 'unusable';
    try {
        return await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x, y }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    }
    catch {
        return 'unusable';
    }
}
async function webhookFetchKeys(url, transport) {
    const active = webhookKeyFlights.get(url);
    if (active)
        return active;
    const flight = (async () => {
        // Publish the flight before invoking a caller-owned transport, which can reenter.
        await Promise.resolve();
        const controller = new AbortController();
        let timer;
        const timeout = new Promise((_, reject) => {
            timer = setTimeout(() => {
                controller.abort();
                reject(new Error('JWKS timeout'));
            }, 5000);
        });
        const work = (async () => {
            const response = await transport(url, {
                signal: controller.signal,
                redirect: 'error',
                credentials: 'omit',
                headers: { accept: 'application/json' },
            });
            if (response.status !== 200 || !response.body)
                throw new Error('JWKS HTTP failure');
            const reader = response.body.getReader();
            const chunks = [];
            let length = 0;
            try {
                for (;;) {
                    const chunk = await reader.read();
                    if (chunk.done)
                        break;
                    length += chunk.value.byteLength;
                    if (length > 256 * 1024)
                        throw new Error('JWKS response too large');
                    chunks.push(chunk.value);
                }
            }
            finally {
                void reader.cancel().catch(() => { });
            }
            const keys = webhookJwks(new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(Buffer.concat(chunks)));
            const match = /(?:^|,)\s*max-age\s*=\s*"?(\d+)"?(?=\s*(?:,|$))/i.exec(response.headers.get('cache-control') ?? '');
            const ttl = match ? Math.min(86400, Math.max(300, Number(match[1]))) : 900;
            const fetchedAt = Date.now() / 1000;
            return { keys, fetchedAt, expiresAt: fetchedAt + ttl };
        })();
        try {
            const entry = await Promise.race([work, timeout]);
            webhookKeySets.set(url, entry);
            webhookKeyRetryAfter.delete(url);
            return entry;
        }
        catch {
            const previous = webhookKeySets.get(url);
            const now = Date.now() / 1000;
            if (!previous || now - previous.fetchedAt > 86400)
                return webhookKeysUnavailable();
            webhookKeyRetryAfter.set(url, now + 60);
            return previous;
        }
        finally {
            if (timer !== undefined)
                clearTimeout(timer);
            controller.abort();
        }
    })();
    webhookKeyFlights.set(url, flight);
    webhookKeyAttempts.set(url, Date.now() / 1000);
    try {
        return await flight;
    }
    finally {
        webhookKeyFlights.delete(url);
    }
}
async function webhookJwtKey(url, kid, options) {
    let key;
    if (options.jwks !== undefined) {
        const invalidJwks = () => webhookError('validation', 'invalid_input', 'Webhook jwks must be a JWKS object with a string kid on every key and unique key IDs');
        let keys;
        try {
            keys = webhookJwks(JSON.stringify(options.jwks));
        }
        catch {
            return invalidJwks();
        }
        key = await webhookSelectKey(keys, kid);
        if (key === 'duplicate')
            return invalidJwks();
    }
    else {
        const transport = options.fetch ?? fetch;
        let entry = webhookKeySets.get(url);
        const active = webhookKeyFlights.get(url);
        const now = Date.now() / 1000;
        if (active)
            entry = await active;
        else if (!entry ||
            (entry.expiresAt <= now &&
                (now >= (webhookKeyRetryAfter.get(url) ?? 0) || now - entry.fetchedAt > 86400)))
            entry = await webhookFetchKeys(url, transport);
        if (!entry.keys.some((key) => key.kid === kid) &&
            Date.now() / 1000 - (webhookKeyAttempts.get(url) ?? -Infinity) >= 60)
            entry = await webhookFetchKeys(url, transport);
        key = await webhookSelectKey(entry.keys, kid);
        // Like a malformed trusted set, a duplicate kid is a provider fault and retryable.
        if (key === 'duplicate')
            return webhookKeysUnavailable();
    }
    // A token naming an unusable key is invalid, never an outage, so forged tokens cannot cause 5xx.
    if (key === 'unusable')
        return webhookError('authentication', 'invalid_token', 'Invalid webhook JWT');
    return key === 'unknown'
        ? webhookError('authentication', 'unknown_key', 'Webhook signing key is unknown')
        : key;
}
/** JWT takes precedence whenever the caller supplies endpoint IDs and a bearer token. */
export async function verifyWebhookAsyncFromPlan(source, rawBody, headers, options, redactFields = []) {
    const w = source instanceof DescriptorSource ? source.webhook() : source.webhook;
    if (!w)
        throw configuration('operation_unavailable', 'webhook capability is not declared');
    if (!webhookRecord(options) ||
        Object.keys(options).some((key) => !['endpointIds', 'secrets', 'jwks', 'baseUrl', 'fetch', 'nowSeconds'].includes(key)))
        return webhookError('validation', 'invalid_input', 'Supply webhook verification options');
    const strings = (value) => {
        const values = typeof value === 'string' ? [value] : Array.isArray(value) ? value : [];
        if (!values.length ||
            !values.every((item) => typeof item === 'string' && item.length > 0))
            return webhookError('validation', 'invalid_input', 'Supply a nonempty string or array of nonempty strings');
        return values;
    };
    const endpointIds = options.endpointIds === undefined ? undefined : strings(options.endpointIds);
    const secrets = options.secrets === undefined ? undefined : strings(options.secrets);
    if (!endpointIds && options.secrets === undefined)
        return webhookError('validation', 'invalid_input', 'Supply endpointIds or secrets');
    if (options.fetch !== undefined && typeof options.fetch !== 'function')
        return webhookError('validation', 'invalid_input', 'Webhook fetch must be a function');
    const now = options.nowSeconds === undefined ? Date.now() / 1000 : options.nowSeconds;
    if (typeof now !== 'number' || !Number.isFinite(now) || Math.abs(now) >= 100_000_000_000)
        return webhookError('validation', 'invalid_input', 'Webhook nowSeconds must be finite Unix seconds, not milliseconds');
    if (rawBody instanceof ArrayBuffer)
        rawBody = new Uint8Array(rawBody);
    if (!(rawBody instanceof Uint8Array))
        return webhookError('validation', 'invalid_input', 'Webhook body must be original Buffer, Uint8Array or ArrayBuffer bytes');
    // Own the bytes across asynchronous key fetching and signature verification.
    const body = Buffer.from(rawBody);
    const authorization = webhookHeaderValues(headers, w.jwt?.header ?? 'authorization', true);
    const bearer = authorization.some((value) => /(?:^|,)[ \t]*Bearer(?:[ \t]|$)/i.test(value.trim()));
    if (!bearer || !endpointIds) {
        if (options.secrets !== undefined &&
            w.algorithm === 'hmac-sha256' &&
            w.header &&
            webhookHeaderValues(headers, w.header, true).length &&
            (w.format === 'timestamped-hex' ||
                (w.timestampHeader && webhookHeaderValues(headers, w.timestampHeader, true).length)) &&
            (w.format !== 'standard-webhooks' ||
                (w.idHeader && webhookHeaderValues(headers, w.idHeader, true).length)))
            return {
                ...verifyWebhookFromPlan(source, body, headers, secrets ?? [], now, redactFields),
                signingMethod: 'hmac',
            };
        return webhookError('authentication', 'missing_header', 'Missing webhook signing headers');
    }
    const j = w.jwt;
    if (!j)
        return webhookError('validation', 'invalid_input', 'JWT webhook verification is not declared');
    let issuer;
    if (j.issuer === 'baseUrl') {
        if (!isBaseUrlSyntax(options.baseUrl) || !/^https?:/i.test(options.baseUrl))
            return webhookError('validation', 'invalid_input', 'Supply a trusted API baseUrl for JWT verification');
        try {
            issuer = new URL(options.baseUrl).origin;
        }
        catch {
            return webhookError('validation', 'invalid_input', 'Supply a trusted API baseUrl');
        }
    }
    else
        issuer = j.issuer;
    const invalid = () => webhookError('authentication', 'invalid_token', 'Invalid webhook JWT');
    if (authorization.length !== 1)
        return invalid();
    const match = /^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/i.exec(authorization[0]?.trim() ?? '');
    if (!match || !match[1] || match[1].length > 16384)
        return invalid();
    const [encodedHeader, encodedClaims, encodedSignature] = match[1].split('.');
    let jose;
    let claims;
    try {
        const headerBytes = webhookBase64url(encodedHeader);
        const claimBytes = webhookBase64url(encodedClaims);
        if (!headerBytes || !claimBytes)
            return invalid();
        // Keep a BOM so JSON parsing rejects it, as Go's encoding/json does.
        const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
        jose = webhookJsonObject(decoder.decode(headerBytes));
        claims = webhookJsonObject(decoder.decode(claimBytes));
    }
    catch {
        return invalid();
    }
    const signature = webhookBase64url(encodedSignature);
    const kid = jose && webhookJsonString(jose, 'kid');
    // Header members are exactly alg, kid and typ; claims are typed as in Flint's reference verifier.
    const jti = claims && webhookJsonString(claims, 'jti');
    const aud = claims && webhookJsonString(claims, 'aud');
    const iat = claims && webhookJsonInteger(claims, 'iat');
    const exp = claims && webhookJsonInteger(claims, 'exp');
    const bodyHash = claims && webhookJsonString(claims, j.bodyHashClaim);
    if (!jose ||
        jose.size !== 3 ||
        webhookJsonString(jose, 'alg') !== 'ES256' ||
        webhookJsonString(jose, 'typ') !== j.typ ||
        !kid ||
        !signature ||
        signature.length !== 64 ||
        !claims ||
        webhookJsonString(claims, 'iss') !== issuer ||
        aud === undefined ||
        iat === undefined ||
        exp === undefined ||
        !jti?.trim() ||
        bodyHash === undefined ||
        claims.has('sub'))
        return invalid();
    const key = await webhookJwtKey(issuer.replace(/\/$/, '') + j.jwksPath, kid, options);
    try {
        if (!(await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, Uint8Array.from(signature), new TextEncoder().encode(encodedHeader + '.' + encodedClaims))))
            return invalid();
    }
    catch {
        return invalid();
    }
    if (!endpointIds.includes(aud))
        return webhookError('authentication', 'invalid_audience', 'Webhook JWT audience does not match this endpoint');
    if (iat <= 0 ||
        exp <= iat ||
        exp - iat > Math.min(300, j.lifetimeSeconds) ||
        iat > now + j.leewaySeconds ||
        now >= exp + j.leewaySeconds)
        return webhookError('authentication', 'token_expired', 'Webhook JWT timestamps are outside the permitted lifetime or leeway');
    const actualHash = webhookBase64url(bodyHash);
    const { createHash, timingSafeEqual } = process.getBuiltinModule('crypto');
    const expectedHash = createHash('sha256').update(body).digest();
    if (!actualHash ||
        actualHash.length !== expectedHash.length ||
        !timingSafeEqual(expectedHash, actualHash))
        return webhookError('authentication', 'body_mismatch', 'Webhook JWT does not match the original body bytes');
    return { ...decodeWebhookFromPlan(source, body, redactFields), signingMethod: 'jwt' };
}
/** Verify compiled webhook descriptors without constructing an HTTP runtime. */
export function verifyWebhookFromPlan(source, rawBody, headers, secrets, nowSeconds = Date.now() / 1000, redactFields = []) {
    const w = source instanceof DescriptorSource ? source.webhook() : source.webhook;
    if (!w || w.algorithm !== 'hmac-sha256' || !w.header || w.toleranceSeconds === undefined)
        throw configuration('operation_unavailable', 'webhook HMAC capability is not declared');
    if (rawBody instanceof ArrayBuffer)
        rawBody = new Uint8Array(rawBody);
    if (!(rawBody instanceof Uint8Array))
        return webhookError('validation', 'invalid_input', 'Webhook body must be original Buffer, Uint8Array or ArrayBuffer bytes; capture it before JSON parsing');
    if (typeof nowSeconds !== 'number' || !Number.isFinite(nowSeconds))
        return webhookError('validation', 'invalid_input', 'Webhook nowSeconds must be a finite Unix timestamp in seconds');
    if (Math.abs(nowSeconds) >= 100_000_000_000)
        return webhookError('validation', 'invalid_input', 'Webhook nowSeconds appears to be milliseconds; divide by 1000 to pass Unix seconds');
    const supplied = typeof secrets === 'string' ? [secrets] : Array.isArray(secrets) ? Array.from(secrets) : [];
    if (!supplied.length || !supplied.every((secret) => typeof secret === 'string'))
        return webhookError('validation', 'invalid_secret', 'Webhook secrets must be a nonempty string or array of strings');
    const format = w.format ?? 'hex';
    const keys = [];
    for (const secret of supplied) {
        if (!secret)
            continue;
        if (format !== 'standard-webhooks')
            keys.push(secret);
        else if (/^whsec_[A-Za-z0-9+/]{43}=$/.test(secret)) {
            const key = Buffer.from(secret.slice(6), 'base64');
            if (key.length === 32 && key.toString('base64') === secret.slice(6))
                keys.push(key);
        }
    }
    if (!keys.length)
        return webhookError('validation', 'invalid_secret', format === 'standard-webhooks'
            ? 'Webhook secret must be whsec_ followed by canonical base64 encoding of 32 bytes'
            : 'Provide at least one nonempty webhook signing secret');
    const signatures = webhookHeaderValues(headers, w.header);
    let timestamp = '';
    let candidates = [];
    let prefix = '';
    if (format === 'timestamped-hex') {
        const parts = signatures.flatMap((signature) => signature.split(',').map((part) => part.trim()));
        const timestamps = parts.filter((part) => part.startsWith('t='));
        const signedTimestamp = timestamps[0];
        if (timestamps.length !== 1 || signedTimestamp === undefined)
            return webhookError('authentication', 'invalid_timestamp', 'Webhook signature must contain exactly one t= timestamp');
        timestamp = signedTimestamp.slice(2);
        candidates = parts.filter((part) => part.startsWith('v1=')).map((part) => part.slice(3));
    }
    else {
        if (!w.timestampHeader)
            return bad('webhook', 'timestamp header is not declared');
        timestamp = webhookScalarHeader(headers, w.timestampHeader, true);
        if (format === 'standard-webhooks') {
            if (!w.idHeader)
                return bad('webhook', 'ID header is not declared');
            prefix = webhookScalarHeader(headers, w.idHeader) + '.';
            // Fetch combines repeated header lines with commas. The comma inside v1,<digest>
            // belongs to the signature token; commas between versioned tokens delimit values.
            candidates = signatures
                .flatMap((signature) => signature.trim().split(/(?:\s+|,\s*(?=v\d+,))/))
                .filter((part) => part.startsWith('v1,'))
                .map((part) => part.slice(3));
        }
        else
            candidates = signatures.flatMap((signature) => signature.split(',').map((part) => part.trim()));
    }
    if (!/^\d+$/.test(timestamp) || !Number.isSafeInteger(Number(timestamp)))
        return webhookError('authentication', 'invalid_timestamp', 'Webhook timestamp must be an integer Unix timestamp in seconds');
    if (Math.abs(nowSeconds - Number(timestamp)) > w.toleranceSeconds)
        return webhookError('authentication', 'timestamp_out_of_tolerance', 'Webhook timestamp is outside the allowed tolerance; check the server clock and delivery age');
    const signed = Buffer.concat([
        Buffer.from(prefix + timestamp + w.separator),
        Buffer.from(rawBody),
    ]);
    const digests = candidates
        .filter((candidate) => format === 'standard-webhooks'
        ? /^[A-Za-z0-9+/]{43}=$/.test(candidate) &&
            Buffer.from(candidate, 'base64').toString('base64') === candidate
        : /^[a-fA-F0-9]{64}$/.test(candidate))
        .map((candidate) => Buffer.from(candidate, format === 'standard-webhooks' ? 'base64' : 'hex'));
    let valid = false;
    const { createHmac, timingSafeEqual } = process.getBuiltinModule('crypto');
    for (const key of keys) {
        const expected = createHmac('sha256', key).update(signed).digest();
        for (const actual of digests)
            valid = timingSafeEqual(expected, actual) || valid;
    }
    if (!valid)
        return webhookError('authentication', 'invalid_signature', 'Invalid webhook signature; check the signing secret and preserve the original request body bytes without reserializing JSON');
    return decodeWebhookFromPlan(source, rawBody, redactFields);
}
function decodeWebhookFromPlan(source, rawBody, redactFields) {
    const decode = (value, codec, context) => executeCodec(value, codec, {
        ...context,
        definitions: source instanceof DescriptorSource ? source.definitions() : (source.definitions ?? {}),
    });
    const w = source instanceof DescriptorSource ? source.webhook() : source.webhook;
    if (!w)
        throw configuration('operation_unavailable', 'webhook capability is not declared');
    let event;
    try {
        event = parseJson(new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(Buffer.from(rawBody)), true);
    }
    catch (cause) {
        throw createSdkError('webhook', 'Invalid webhook JSON', 'response', false, undefined, 'webhook_invalid_json', undefined, { cause });
    }
    const eventType = field(event, w.typeField);
    const schema = typeof eventType === 'string' && Object.hasOwn(w.events, eventType)
        ? w.events[eventType]
        : undefined;
    // The signature authenticates the event independently of the generated schema.
    // Match the original exact JSON values, rather than the decoded strings.
    let decoded = event;
    if (schema) {
        try {
            decoded = decode(event, schema, {
                mode: 'response',
                path: 'event',
                redactFields: redactFields,
            });
        }
        catch (cause) {
            if (!(cause instanceof SdkError) || !validationFailures.has(cause))
                throw cause;
            return { event: plainNumbers(event), known: false, reason: 'unmatched_envelope' };
        }
    }
    let known = false;
    if (schema) {
        try {
            decode(event, schema, {
                mode: 'match',
                direction: 'response',
                path: 'event',
                allowUnknownResponseFields: true,
            });
            known = !w.certificate || certifies(plainNumbers(structuredClone(decoded)), w.certificate);
        }
        catch (error) {
            if (!(error instanceof SdkError) || !validationFailures.has(error))
                throw error;
        }
    }
    return known
        ? { event: plainNumbers(decoded), known: true }
        : {
            event: plainNumbers(decoded),
            known: false,
            reason: schema ? 'unmatched_envelope' : 'unknown_event',
        };
}
class CompiledRuntime {
    dynamicPlan;
    streams = new Set();
    async close() {
        await Promise.all([...this.streams].map((stream) => stream.close()));
    }
    options;
    base;
    allowed;
    compiledContract;
    descriptors;
    operation(id) {
        return this.descriptors
            ? this.descriptors.operation(id)
            : this.contract.operations.find((op) => op.id === id);
    }
    definitions() {
        return this.descriptors?.definitions() ?? this.contract.definitions ?? {};
    }
    get contract() {
        // Public source-taking Runtime construction retains caller-owned schemas.
        // Generated clients always supply compiledContract and never enter this adapter.
        return this.dynamicPlan ? this.dynamicPlan() : this.compiledContract;
    }
    constructor(compiled, options, dynamicPlan) {
        this.dynamicPlan = dynamicPlan;
        this.descriptors = compiled instanceof DescriptorSource ? compiled : undefined;
        this.compiledContract = compiled instanceof DescriptorSource ? compiled.settings : compiled;
        if (!this.descriptors)
            assertRuntimePlan(this.compiledContract);
        if (!options || typeof options !== 'object' || Array.isArray(options))
            invalidOption('options', 'expected a client options object');
        const allowedOptions = new Set([
            'appInfo',
            'ambientCredentials',
            'baseUrl',
            'token',
            'authMode',
            'credentials',
            'allowedOrigins',
            'allowInsecureHttp',
            'timeoutMs',
            'deadlineMs',
            'maxAttempts',
            'transport',
            'diagnostics',
            'redactFields',
            ...Object.keys(this.compiledContract.authShortcuts ?? {}),
        ]);
        for (const key of Object.keys(options))
            if (!allowedOptions.has(key))
                invalidOption(`options.${key}`, `unknown client option${key === 'maxRetries' ? '; use maxAttempts (total attempts, including the first)' : '; see ClientOptions for supported keys'}`);
        userAgent('', options.appInfo);
        this.options = copyCredentialOptions(options, Object.keys(this.compiledContract.authShortcuts ?? {}), true);
        this.base = clientBaseUrl(options.baseUrl === undefined ? this.compiledContract.defaultBaseUrl : options.baseUrl);
        if (!this.base.hostname || this.base.username || this.base.password)
            throw configuration('invalid_destination', 'baseUrl: expected an absolute URL without embedded credentials');
        if (this.compiledContract.authentication &&
            options.token !== undefined &&
            !this.compiledContract.authShortcuts?.token)
            throw createSdkError('authentication', `token is not configured for this SDK; use ${Object.keys(this.compiledContract.authShortcuts ?? {})
                .sort()
                .join(', ') || 'authMode and credentials'}`, 'not_sent', false, undefined, 'auth_mode_not_permitted');
        this.allowed = new Set(options.allowedOrigins ?? [this.base.origin]);
        this.checkUrl(this.base);
        positive(options.timeoutMs ?? 10000, 'timeoutMs');
        positive(options.deadlineMs ?? 30000, 'deadlineMs');
        if (options.maxAttempts !== undefined &&
            (!Number.isSafeInteger(options.maxAttempts) || options.maxAttempts < 1))
            invalidOption('maxAttempts', 'must be a positive safe integer');
    }
    [inspectCustom]() {
        return { baseUrl: this.base.origin, credentials: '[REDACTED]' };
    }
    decode(value, codec, context) {
        return executeCodec(value, codec, {
            redactFields: this.options.redactFields ?? [],
            ...context,
            definitions: this.definitions(),
        });
    }
    decodeProjection(value, codecs, path) {
        let failure;
        for (const codec of codecs) {
            try {
                const decoded = this.decode(value, codec, {
                    mode: 'response',
                    path,
                    redactFields: this.options.redactFields ?? [],
                });
                return plainNumbers(decoded);
            }
            catch (cause) {
                if (!(cause instanceof SdkError && validationFailures.has(cause)))
                    throw cause;
                failure ??= cause;
            }
        }
        if (!failure)
            throw new Error('Missing compiled projection codecs');
        throw failure;
    }
    decodePayload(id, result, path) {
        const codecs = this.operation(id)?.payloadCodecs;
        const certificate = this.operation(id)?.payloadCertificate;
        let value = codecs?.length && typeof result.raw === 'string' ? parseJson(result.raw, true) : result.data;
        for (const key of path)
            value = field(value, key);
        try {
            const decoded = codecs?.length
                ? this.decodeProjection(value, codecs, 'response.' + path.join('.'))
                : value;
            if (!certificate || !certifies(decoded, certificate))
                bad('response', 'payload does not fit its public type');
            return decoded;
        }
        catch (cause) {
            if (!(cause instanceof SdkError && validationFailures.has(cause)))
                throw cause;
            throw createSdkError('protocol', 'Response payload does not match a declared alternative', 'response', false, metadata(result), 'schema_mismatch', undefined, { cause }, typeof result.raw === 'string' ? result.raw : undefined);
        }
    }
    validateHeaderValue(value, codec, path) {
        // Simple headers carry scalars or comma-separated scalar arrays. Validate
        // their possible wire interpretations with the request codec, keeping the
        // original header spelling and exact numeric tokens intact.
        const parseScalar = (text) => text === 'true' || text === 'false'
            ? text === 'true'
            : exactDecimal.test(text)
                ? new ParsedNumber(text)
                : text;
        const parts = value.split(',');
        let failure;
        for (const candidate of [value, parseScalar(value), parts, parts.map(parseScalar)]) {
            try {
                this.decode(candidate, codec, { mode: 'request', path });
                return;
            }
            catch (error) {
                if (!(error instanceof SdkError) || !validationFailures.has(error))
                    throw error;
                failure ??= error;
            }
        }
        if (failure)
            throw failure;
        throw new Error('Header validation did not evaluate a value');
    }
    checkUrl(url) {
        if (!url.hostname || url.username || url.password || url.hash)
            throw createSdkError('destination', 'Invalid destination: embedded credentials and fragments are not allowed');
        if (!['https:', 'http:'].includes(url.protocol))
            throw createSdkError('destination', 'Unsupported destination protocol; use HTTPS');
        if (url.protocol === 'http:' && !this.options.allowInsecureHttp)
            throw createSdkError('destination', 'HTTP is disabled; set allowInsecureHttp: true for deliberate local testing');
        if (!this.allowed.has(url.origin))
            throw createSdkError('destination', 'Destination origin is not in allowedOrigins');
    }
    async request(id, input = {}, options = {}, continuation) {
        const op = this.operation(id);
        const header = op?.idempotency?.header.toLowerCase();
        const key = header
            ? (options?.idempotencyKey ??
                (op?.idempotency?.auto
                    ? (op.idempotency.autoKeyPrefix ?? '') + process.getBuiltinModule('crypto').randomUUID()
                    : undefined))
            : undefined;
        const context = {
            attempts: 0,
            requestIds: [],
            observations: [],
            start: performance.now(),
        };
        try {
            return await this.executeRequest(id, input, typeof key === 'string' && options && typeof options === 'object' && !Array.isArray(options)
                ? {
                    ...copyCredentialOptions(options, Object.keys(this.contract.authShortcuts ?? {}), false),
                    idempotencyKey: key,
                }
                : options, continuation, context);
        }
        catch (error) {
            if (error instanceof SdkError) {
                error.attempts = context.attempts;
                error.requestIds = [...context.requestIds];
                error.durationMs = performance.now() - context.start;
                if (context.lastResponse) {
                    error.status = context.lastResponse.status;
                    error.headers = context.lastResponse.headers;
                    if (context.lastResponse.requestId !== undefined)
                        error.requestId = context.lastResponse.requestId;
                    if (context.retryAfterMs !== undefined)
                        error.retryAfterMs = context.retryAfterMs;
                }
                settleCallError(error, context);
                error.operation = op ? op.resource + '.' + op.method : id;
                if (typeof key === 'string')
                    error.idempotencyKey = key;
            }
            throw error;
        }
    }
    async executeRequest(id, input = {}, options = {}, continuation, context = {
        attempts: 0,
        requestIds: [],
        observations: [],
        start: performance.now(),
    }) {
        if (!input || typeof input !== 'object' || Array.isArray(input))
            bad('input', 'expected an object');
        if (!options || typeof options !== 'object' || Array.isArray(options))
            invalidOption('options', 'expected an object');
        const op = this.operation(id);
        if (!op)
            throw configuration('operation_unavailable', 'operation is not included in this SDK');
        const allowedOptions = new Set([
            ...op.parameters.flatMap((p) => (p.requestOption ? [p.requestOption.node] : [])),
            'headers',
            'timeoutMs',
            'deadlineMs',
            'maxAttempts',
            'signal',
            'idempotencyKey',
            'ifMatch',
            'maxPages',
            'maxItems',
            'streamIdleTimeoutMs',
            'streamLifetimeMs',
            'authMode',
            'credentials',
            ...Object.keys(this.contract.authShortcuts ?? {}),
        ]);
        for (const key of Object.keys(options))
            if (!allowedOptions.has(key))
                invalidOption(`options.${key}`, 'unknown request option');
        const requestCredentialsPassed = credentialOptionsPassed(options, Object.keys(this.contract.authShortcuts ?? {}), false);
        const clientCredentialsPassed = credentialOptionsPassed(this.options, Object.keys(this.contract.authShortcuts ?? {}), true);
        const { apiVersion } = this.contract;
        const start = performance.now();
        const deadline = start +
            positive(options.deadlineMs ?? this.options.deadlineMs ?? op.defaults?.deadlineMs ?? 30000, 'deadlineMs');
        const timeout = positive(options.timeoutMs ?? this.options.timeoutMs ?? op.defaults?.timeoutMs ?? 10000, 'timeoutMs');
        if (options.streamIdleTimeoutMs !== undefined)
            positive(options.streamIdleTimeoutMs, 'streamIdleTimeoutMs');
        if (options.streamLifetimeMs !== undefined)
            positive(options.streamLifetimeMs, 'streamLifetimeMs');
        const policy = op.retry;
        const budget = options.maxAttempts ?? this.options.maxAttempts ?? policy.maxAttempts;
        if (!Number.isSafeInteger(budget) || budget < 1)
            invalidOption('maxAttempts', 'must be a positive safe integer');
        let attempts = Math.min(budget, policy.maxAttempts);
        const headers = Object.assign(Object.create(null), {
            accept: [
                ...new Set(Object.values(op.responses)
                    .filter((response) => response.classification === 'success')
                    .map((response) => response.mediaType)
                    .filter(Boolean)),
            ].join(', ') || 'application/json',
            'user-agent': userAgent(this.contract.userAgent ?? 'PublicSDK', this.options.appInfo),
        });
        const setHeader = (name, value) => {
            if (!/^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/.test(name) || /[\r\n]/.test(value))
                invalidOption('headers', 'invalid HTTP header');
            headers[name.toLowerCase()] = value;
        };
        const basePath = this.base.pathname.replace(/\/$/, '');
        if (!continuation && basePath && (op.path === basePath || op.path.startsWith(basePath + '/')))
            throw configuration('invalid_destination', 'baseUrl: already includes the operation base path; remove that path from baseUrl');
        let path = op.path;
        const query = [];
        for (const p of op.parameters) {
            if (p.source === 'authentication') {
                if (Object.hasOwn(input, p.name))
                    notAllowed(p.name, 'supply this header through authentication options');
                continue;
            }
            if (p.source === 'request-option') {
                if (Object.hasOwn(input, p.name))
                    notAllowed(p.name, 'supply this header through request options');
                continue;
            }
            let value = Object.hasOwn(input, p.name) ? input[p.name] : undefined;
            if (p.in === 'header' && op.idempotency?.header.toLowerCase() === p.name.toLowerCase()) {
                if (Object.hasOwn(input, p.name))
                    notAllowed(p.name, 'supply this header through options.idempotencyKey');
                value = options.idempotencyKey;
            }
            if (p.in === 'header' &&
                apiVersion?.header.toLowerCase() === p.name.toLowerCase() &&
                Object.hasOwn(input, p.name))
                notAllowed(p.name, 'API version is managed by the SDK');
            if (p.in === 'header' &&
                [op.conditional?.header, apiVersion?.header].some((header) => header?.toLowerCase() === p.name.toLowerCase())) {
                // Match the final header precedence before validating the wire value.
                for (const [name, supplied] of Object.entries(options.headers ?? {}))
                    if (name.toLowerCase() === p.name.toLowerCase())
                        value = supplied;
                if (apiVersion?.header.toLowerCase() === p.name.toLowerCase())
                    value = apiVersion.value;
                if (op.conditional?.header.toLowerCase() === p.name.toLowerCase() &&
                    options.ifMatch !== undefined)
                    value = options.ifMatch;
            }
            if (value === undefined) {
                if (p.required) {
                    throw new errors.InvalidInputError(op.idempotency?.header.toLowerCase() === p.name.toLowerCase()
                        ? `${op.resource}.${op.method} requires idempotencyKey: save a key with the action before the first attempt and reuse it on every retry`
                        : `${p.name} is required`, { param: p.name, details: [{ code: 'REQUIRED', param: p.name }] });
                }
                continue;
            }
            if (p.scalarArray) {
                if (isModel(value))
                    value = modelInputValue(value);
                if (!Array.isArray(value))
                    value = [value];
            }
            let normalized;
            try {
                normalized = this.decode(value, p.codec, { mode: 'request', path: p.name });
            }
            catch (error) {
                if (error instanceof errors.InvalidInputError && validationFailures.has(error)) {
                    error.param = p.name;
                    error.details = error.details.map((detail) => ({ ...detail, param: p.name }));
                }
                throw error;
            }
            const values = Array.isArray(normalized) ? normalized.map(scalar) : [scalar(normalized)];
            if (p.in === 'path') {
                if (values.some((v) => v === '.' || v === '..'))
                    bad(p.name, 'dot path segments are unsupported');
                path = path.replaceAll(`{${p.name}}`, values.map(encoded).join(','));
            }
            if (p.in === 'query') {
                if (Array.isArray(normalized) && p.explode !== false)
                    for (const v of values)
                        query.push(encoded(p.name) + '=' + encoded(v));
                else
                    query.push(encoded(p.name) + '=' + values.map(encoded).join(','));
            }
            if (p.in === 'header')
                setHeader(p.name, values.join(','));
        }
        const url = continuation
            ? destinationUrl(continuation, this.base)
            : destinationUrl(this.base.href.replace(/\/$/, '') + path + (query.length ? '?' + query.join('&') : ''));
        this.checkUrl(url);
        for (const [k, v] of Object.entries(options.headers ?? {})) {
            if (op.idempotency?.header.toLowerCase() === k.toLowerCase())
                notAllowed(op.idempotency.header, 'supply this header through options.idempotencyKey');
            setHeader(k, v);
        }
        for (const p of op.parameters) {
            if (p.source !== 'request-option' || !p.requestOption)
                continue;
            // The descriptor is validated against the option registry before execution.
            const value = options[p.requestOption.node];
            const supplied = headers[p.name.toLowerCase()];
            if (value !== undefined && supplied !== undefined && value !== supplied)
                notAllowed(p.name, 'conflicting request option and header values');
            const effective = value === undefined ? supplied : value;
            if (effective !== undefined) {
                const normalized = this.decode(effective, p.codec, {
                    mode: 'request',
                    path: p.name,
                });
                setHeader(p.name, scalar(normalized));
            }
        }
        const suppliedHeaders = { ...headers };
        const ambient = this.contract.defaultCredentials;
        const ambientProvider = ambient &&
            this.options.ambientCredentials !== false &&
            !requestCredentialsPassed &&
            !clientCredentialsPassed
            ? configuredDefaultCredentials(ambient, this.base.href)
            : undefined;
        const credentialContext = {
            baseUrl: this.base.href,
            transport: this.options.transport ?? fetch,
            deadline,
            ...(options.signal ? { signal: options.signal } : {}),
        };
        const providers = new Map();
        const authenticate = async () => {
            providers.clear();
            if (this.contract.authentication) {
                const permitted = op.authModes ?? [];
                const shortcutAuth = (value) => {
                    const supplied = Object.entries(this.contract.authShortcuts ?? {}).filter(([key]) => Object.hasOwn(value, key));
                    if (supplied.length > 1 ||
                        (supplied.length && (value.authMode !== undefined || value.credentials !== undefined)))
                        throw configuration('credential_conflict', 'Use one authentication shortcut or explicit authMode/credentials, not both');
                    const entry = supplied[0];
                    return entry
                        ? {
                            mode: entry[1].mode,
                            credentials: {
                                [entry[1].scheme]: value[entry[0]],
                            },
                        }
                        : undefined;
                };
                const authHint = (modes, scheme) => {
                    const shortcuts = Object.entries(this.contract.authShortcuts ?? {})
                        .filter(([, value]) => modes.includes(value.mode) && (scheme === undefined || value.scheme === scheme))
                        .map(([key]) => key);
                    return shortcuts.length
                        ? `pass ${shortcuts.join(' or ')} in client options or request options`
                        : scheme !== undefined
                            ? `pass credentials.${modes[0]}.${scheme} in client options or credentials.${scheme} in request options, with authMode '${modes[0]}'`
                            : `pass authMode (${modes.join(', ')}) and credentials in client options or request options`;
                };
                const clientShortcut = shortcutAuth(this.options);
                const requestShortcut = shortcutAuth(options);
                const defaultMode = this.options.authMode ??
                    clientShortcut?.mode ??
                    (ambientProvider && ambient && permitted.includes(ambient.mode)
                        ? ambient.mode
                        : undefined);
                let modeName = requestShortcut?.mode ?? options.authMode ?? (permitted.length ? defaultMode : undefined);
                if (modeName === undefined && op.authenticated && permitted.length === 1)
                    modeName = permitted[0];
                if (modeName === undefined && op.authenticated)
                    throw configuration('credential_missing', `Authentication is required; ${authHint(permitted)}`);
                const selected = modeName === undefined ? undefined : this.contract.authentication[modeName];
                if (modeName !== undefined && (!selected || !permitted.includes(modeName)))
                    throw configuration('auth_mode_not_permitted', `Authentication mode is not permitted; ${authHint(permitted)}`);
                const expected = Object.create(null);
                if (selected && modeName !== undefined) {
                    const credentials = requestShortcut?.credentials ??
                        options.credentials ??
                        (clientShortcut?.mode === modeName
                            ? clientShortcut.credentials
                            : this.options.credentials?.[modeName]);
                    for (const scheme of selected.schemes) {
                        const source = credentials?.[scheme.name] ??
                            (credentials === undefined &&
                                modeName === ambient?.mode &&
                                scheme.name === ambient.scheme
                                ? ambientProvider
                                : undefined);
                        const credential = await resolveCredential(source, `Missing or invalid credentials; ${authHint([modeName], scheme.name)}`, true, credentialContext, providers);
                        expected[scheme.header.toLowerCase()] =
                            scheme.type === 'bearer' ? 'Bearer ' + credential : credential;
                    }
                }
                for (const mode of Object.values(this.contract.authentication))
                    for (const scheme of mode.schemes) {
                        const name = scheme.header.toLowerCase();
                        if (suppliedHeaders[name] !== undefined && suppliedHeaders[name] !== expected[name])
                            throw configuration('credential_conflict', 'Request headers conflict with the selected authentication mode');
                    }
                for (const [name, value] of Object.entries(expected))
                    setHeader(name, value);
            }
            else if (op.authenticated || (op.optionalAuthentication && this.options.token)) {
                if (!this.options.token || !this.contract.auth)
                    throw configuration('credential_missing', 'Explicit API credentials are required');
                const credential = await resolveCredential(this.options.token, 'Explicit API credentials are required', true, credentialContext, providers);
                setHeader(this.contract.auth.header, this.contract.auth.type === 'bearer' ? `Bearer ${credential}` : credential);
            }
            if (apiVersion)
                setHeader(apiVersion.header, apiVersion.value);
            for (const p of op.parameters) {
                if (p.source !== 'authentication')
                    continue;
                const value = headers[p.name.toLowerCase()];
                if (value === undefined) {
                    if (p.required)
                        issue(p.name, 'required');
                }
                else
                    this.validateHeaderValue(value, p.codec, p.name);
            }
        };
        if (options.ifMatch !== undefined) {
            if (!op.conditional)
                notAllowed('If-Match', 'operation does not declare conditional requests');
            setHeader(op.conditional.header, options.ifMatch);
        }
        const key = options.idempotencyKey;
        if (key !== undefined) {
            if (!op.idempotency || !key)
                notAllowed(op.idempotency?.header ?? 'Idempotency-Key', 'a nonempty key and declared capability are required');
            if (/^[ \t]|[ \t]$/.test(key))
                throw new errors.InvalidInputError(`${op.idempotency?.header ?? 'Idempotency-Key'} must not contain leading or trailing HTTP whitespace`, {
                    param: op.idempotency?.header ?? 'Idempotency-Key',
                    details: [
                        { code: 'INVALID_VALUE', param: op.idempotency?.header ?? 'Idempotency-Key' },
                    ],
                });
            setHeader(op.idempotency.header, key);
        }
        const safe = op.replay === 'safe' ||
            Boolean(op.idempotency && headers[op.idempotency.header.toLowerCase()]);
        context.replaySafe = ['GET', 'HEAD'].includes(op.verb) || Boolean(op.idempotency && key);
        if (!safe)
            attempts = 1;
        let body;
        if (Object.hasOwn(input, 'body') && input.body !== undefined) {
            if (!op.body)
                notAllowed('body', 'operation does not accept a body');
            if (['GET', 'HEAD'].includes(op.verb))
                bad('body', 'GET/HEAD request bodies are unsupported by the Node transport');
            const wire = this.decode(input.body, op.body, { mode: 'request' });
            body = op.mediaType === FORM_REQUEST_MEDIA ? formEncode(wire) : encode(wire);
            setHeader('content-type', op.mediaType);
        }
        else if (op.bodyRequired)
            issue('body', 'required');
        for (const key of Object.keys(input))
            if (key !== 'body' && !op.parameters.some((p) => p.name === key))
                issue(key, 'unknown', {
                    where: 'this input',
                    suggestion: key === 'limit' && op.parameters.some((p) => p.in === 'query' && p.name === 'page_size')
                        ? ' (did you mean "page_size"?)'
                        : suggestion(key, [
                            ...op.parameters.map((p) => p.name),
                            ...(op.body ? ['body'] : []),
                        ]),
                });
        const transport = this.options.transport ??
            (Object.values(op.responses).some((r) => r.bodyKind === 'sse') ? streamFetch : fetch);
        const requestIds = context.requestIds;
        let credentialRetries = 0;
        for (let attempt = 1; attempt <= attempts; attempt++) {
            stopped(options.signal, attempt === 1 ? 'not_sent' : 'unknown');
            const remaining = deadline - performance.now();
            if (remaining <= 0)
                throw createSdkError('deadline', 'Overall deadline exceeded', attempt === 1 ? 'not_sent' : 'unknown');
            const controller = new AbortController();
            const abort = () => controller.abort();
            options.signal?.addEventListener('abort', abort, { once: true });
            // Timers truncate fractional durations; rounding up prevents an overall
            // deadline from being reported as an earlier per-attempt transport error.
            const timer = schedule(abort, Math.ceil(Math.min(timeout, remaining)));
            let retryAfter;
            let error;
            let diagnosticMeta;
            let diagnosticError;
            try {
                context.attempts = attempt;
                context.observations.push({ state: 'not_sent' });
                await abortable(authenticate(), controller.signal);
                stopped(options.signal);
                if (performance.now() >= deadline)
                    throw createSdkError('deadline', 'Overall deadline exceeded');
                context.observations[attempt - 1] = { state: 'no_answer' };
                const response = await abortable(transport(url, {
                    method: op.verb,
                    headers: { ...headers },
                    ...(body === undefined ? {} : { body }),
                    signal: controller.signal,
                    redirect: 'manual',
                }), controller.signal);
                const responseHeaders = Object.fromEntries(response.headers.entries());
                const meta = {
                    ...(key !== undefined ? { idempotencyKey: key } : {}),
                    status: response.status,
                    headers: responseHeaders,
                    attempts: attempt,
                    durationMs: performance.now() - start,
                    url: url.href,
                    ...(response.headers.get(this.contract.errors?.requestIdHeader ?? 'x-request-id')
                        ? {
                            requestId: response.headers.get(this.contract.errors?.requestIdHeader ?? 'x-request-id'),
                        }
                        : {}),
                };
                if (meta.requestId)
                    requestIds.push(meta.requestId);
                meta.requestIds = [...requestIds];
                diagnosticMeta = meta;
                const instruction = response.headers.get('retry-after');
                if (instruction)
                    retryAfter = parseRetryAfter(instruction);
                context.lastResponse = meta;
                delete context.retryAfterMs;
                if (retryAfter !== undefined)
                    context.retryAfterMs = retryAfter;
                // Bodyless responses are already complete even if credential refresh stops here.
                if (op.verb === 'HEAD' || response.body === null)
                    context.observations[attempt - 1] = {
                        state: 'answered',
                        status: response.status,
                        inProgress: false,
                        uncertainWrite: false,
                        retryAllowed: false,
                    };
                if (response.status === 401 && safe && credentialRetries === 0 && providers.size > 0) {
                    diagnosticError = 'authentication';
                    try {
                        await response.body?.cancel();
                    }
                    catch {
                        // Cleanup does not establish completion of an unread body.
                    }
                    try {
                        for (const invalidate of providers.values())
                            invalidate();
                    }
                    catch {
                        throw createSdkError('authentication', 'Credential provider invalidation failed', 'response', false, undefined, 'credential_provider_failed');
                    }
                    credentialRetries++;
                    attempts++;
                    continue;
                }
                const declaredResponse = op.responses[String(response.status)] ??
                    op.responses.default ??
                    (response.ok && op.successJsonFallback
                        ? op.responses[op.successJsonFallback]
                        : undefined);
                const sse = response.ok && declaredResponse?.bodyKind === 'sse';
                if (sse &&
                    response.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase() ===
                        'text/event-stream' &&
                    response.body) {
                    const idleTimeoutMs = options.streamIdleTimeoutMs ?? op.stream?.idleTimeoutMs ?? 30000;
                    positive(idleTimeoutMs, 'streamIdleTimeoutMs');
                    if (options.streamLifetimeMs !== undefined)
                        positive(options.streamLifetimeMs, 'streamLifetimeMs');
                    const retainConnection = streamConnections.get(response);
                    const stream = new EventStream(response.body.getReader(), meta, {
                        idleTimeoutMs,
                        maxEventBytes: op.stream?.maxEventBytes ?? 1048576,
                        ...(retainConnection ? { retainConnection } : {}),
                        ...(options.streamLifetimeMs !== undefined
                            ? { lifetimeMs: options.streamLifetimeMs }
                            : {}),
                        ...(options.signal ? { signal: options.signal } : {}),
                    }, (event, raw) => {
                        const codec = op.streamEventCodecs && Object.hasOwn(op.streamEventCodecs, event)
                            ? op.streamEventCodecs[event]
                            : undefined;
                        return codec
                            ? plainNumbers(this.decode(parseJson(raw, true), codec, {
                                mode: 'response',
                                path: 'event',
                                redactFields: this.options.redactFields ?? [],
                            }))
                            : raw;
                    }, () => this.streams.delete(stream));
                    this.streams.add(stream);
                    const result = responseResult(stream, meta, '');
                    Object.defineProperty(result, inspectCustom, {
                        value: () => ({ data: '[Event stream]', lastResponse: inspectedMetadata(meta) }),
                    });
                    return result;
                }
                // Invalid stream handshakes also need a complete body before they settle the call.
                const bytes = await abortable(response.arrayBuffer(), controller.signal);
                context.observations[attempt - 1] = {
                    state: 'answered',
                    status: response.status,
                    inProgress: false,
                    uncertainWrite: false,
                    retryAllowed: false,
                };
                if (sse)
                    throw createSdkError('protocol', 'Expected an SSE response stream', 'response', false, meta, 'unexpected_media_type');
                const redirect = op.responses[String(response.status)]?.classification === 'redirect';
                if (response.ok && declaredResponse?.bodyKind === 'binary') {
                    const contentType = response.headers
                        .get('content-type')
                        ?.split(';')[0]
                        ?.trim()
                        .toLowerCase();
                    if (contentType !== declaredResponse.mediaType)
                        throw createSdkError('protocol', 'Unexpected binary response media type', 'response', false, meta, 'unexpected_media_type');
                    meta.durationMs = performance.now() - start;
                    const data = new Uint8Array(bytes);
                    const result = responseResult(data, meta, data);
                    Object.defineProperty(result, inspectCustom, {
                        value: () => ({ data: '[Binary response]', lastResponse: inspectedMetadata(meta) }),
                    });
                    return result;
                }
                let raw = Buffer.from(bytes).toString('utf8');
                meta.durationMs = performance.now() - start;
                let data;
                try {
                    raw = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
                    data = raw && !redirect ? parseJson(raw, true) : undefined;
                }
                catch (cause) {
                    if (response.ok)
                        throw createSdkError('protocol', 'Invalid JSON success response', 'response', false, meta, 'invalid_json', undefined, { cause }, raw);
                }
                if (response.status >= 300 && response.status < 400 && response.status !== 304 && !redirect)
                    throw createSdkError('destination', 'Redirects are not followed; explicitly configure an approved endpoint', 'response', false, meta, 'unexpected_redirect');
                if (response.ok || response.status === 304 || redirect) {
                    const declared = declaredResponse;
                    if (!declared)
                        throw createSdkError('protocol', 'Undeclared success status', 'response', false, meta, 'undeclared_status', undefined, undefined, raw);
                    let responseErrorCode = 'schema_mismatch';
                    try {
                        if (redirect) {
                            responseErrorCode = 'unexpected_redirect';
                            const location = response.headers.get('location');
                            if (declared.locationRequired && !location)
                                throw new Error('Missing Location header');
                            if (location !== null && /[\u0000-\u001f\u007f]/.test(location))
                                throw new Error('Invalid Location header');
                            data = location === null ? {} : { location };
                        }
                        else if (declared.codec) {
                            if (data === undefined) {
                                responseErrorCode = 'missing_payload';
                                throw new Error('Missing body');
                            }
                            data = plainNumbers(this.decode(data, declared.codec, {
                                mode: 'response',
                                path: 'response',
                                redactFields: this.options.redactFields ?? [],
                            }));
                        }
                        else if (raw)
                            throw new Error('Unexpected body for an empty response');
                        if (op.outputCertificate && !certifies(data, op.outputCertificate))
                            throw new Error('Response does not fit its public type');
                    }
                    catch (cause) {
                        throw createSdkError('protocol', 'Response cannot be represented by the declared schema' +
                            (cause instanceof Error && validationFailures.has(cause)
                                ? ': ' + validationFailures.get(cause)
                                : ''), 'response', false, meta, responseErrorCode, undefined, { cause }, raw);
                    }
                    meta.durationMs = performance.now() - start;
                    const bodyRequestId = field(data, errorMapping(this.contract.errors).fields.requestId);
                    if (!meta.requestId && typeof bodyRequestId === 'string') {
                        meta.requestId = bodyRequestId;
                        requestIds.push(bodyRequestId);
                        meta.requestIds = [...requestIds];
                    }
                    const result = responseResult(data, meta, raw);
                    Object.defineProperty(result, inspectCustom, {
                        value: () => ({
                            data: redactCodec(data, declared.codec, this.options.redactFields, this.definitions()),
                            lastResponse: inspectedMetadata(meta),
                        }),
                    });
                    return result;
                }
                const kind = [401, 403].includes(response.status)
                    ? 'authentication'
                    : response.status === 429
                        ? 'rate_limit'
                        : [400, 422].includes(response.status)
                            ? 'validation'
                            : [409, 412].includes(response.status)
                                ? 'conflict'
                                : response.status === 404
                                    ? 'not_found'
                                    : response.status >= 500 && response.status < 600
                                        ? 'server'
                                        : 'api';
                const mapping = errorMapping(this.contract.errors);
                const object = (body) => mapping.objectPath ? field(body, mapping.objectPath) : body;
                const envelope = object(data);
                const oauth = !isErrorObject(envelope) && typeof field(data, 'error') === 'string';
                const read = (body, key) => oauth
                    ? field(body, key === 'code' ? 'error' : key === 'message' ? 'error_description' : '__absent__')
                    : field(object(body), mapping.fields[key]);
                const code = read(data, 'code');
                const originalMessage = read(data, 'message');
                const errorResponse = op.responses[String(response.status)] ?? op.responses.default;
                const codec = errorResponse?.codec;
                const safeBody = redactCodec(data, codec, this.options.redactFields, this.definitions());
                let details = [];
                try {
                    const decodedBody = codec
                        ? this.decode(safeBody, codec, { mode: 'response', path: 'error' })
                        : safeBody;
                    const detailsValue = plainNumbers(read(decodedBody, 'details'));
                    if (Array.isArray(detailsValue) &&
                        (!this.contract.errorDetailsCertificate ||
                            certifies(detailsValue, this.contract.errorDetailsCertificate)))
                        details = structuredClone(detailsValue);
                }
                catch (cause) {
                    if (!(cause instanceof SdkError && validationFailures.has(cause)))
                        throw cause;
                }
                const redacted = plainNumbers(safeBody);
                const publicCode = read(redacted, 'code');
                const message = read(redacted, 'message');
                const envelopeId = read(redacted, 'requestId');
                if (!meta.requestId && typeof envelopeId === 'string') {
                    meta.requestId = envelopeId;
                    requestIds.push(envelopeId);
                    meta.requestIds = [...requestIds];
                }
                const signal = this.contract.errors?.retry;
                const retryValue = signal ? field(envelope, signal.path) : undefined;
                const eligible = safe &&
                    response.status !== 412 &&
                    (signal
                        ? typeof retryValue === 'string'
                            ? signal.retryValues.includes(retryValue)
                            : policy.statuses.includes(response.status)
                        : policy.statuses.includes(response.status) ||
                            (typeof code === 'string' &&
                                (policy.errors ?? []).some((rule) => rule.status === response.status && rule.codes.includes(code))));
                error = createSdkError(kind, typeof originalMessage === 'string' &&
                    originalMessage.trim() &&
                    typeof message === 'string'
                    ? message
                    : `API returned HTTP ${response.status}`, 'response', response.status !== 401 && eligible, meta, typeof code === 'string' && code.trim() && typeof publicCode === 'string'
                    ? publicCode
                    : 'http_error', details, undefined, raw);
                if (error instanceof errors.ApiError) {
                    error.body = redacted;
                    for (const key of ['type', 'param', 'errorSource', 'docUrl', 'requestLogUrl']) {
                        const value = read(redacted, key);
                        if (typeof value === 'string')
                            error[key] = value;
                    }
                    const remediation = read(redacted, 'remediation');
                    if (isErrorObject(remediation)) {
                        const mapped = { ...remediation };
                        if (mapped.retry !== undefined &&
                            (typeof mapped.retry !== 'string' ||
                                !['same_request', 'after_refresh', 'none'].includes(mapped.retry)))
                            delete mapped.retry;
                        error.remediation = mapped;
                    }
                }
                const reasons = field(envelope, mapping.fields.details);
                const inProgress = typeof code === 'string' && (this.contract.errors?.inProgressCodes ?? []).includes(code);
                const uncertainWrite = !['GET', 'HEAD'].includes(op.verb) &&
                    ((response.status >= 500 && response.status < 600) ||
                        code === 'IDEMPOTENCY_RECOVERY_REQUIRED' ||
                        field(envelope, 'reason') === 'outcome_unknown' ||
                        (Array.isArray(reasons) &&
                            reasons.some((detail) => field(detail, 'reason') === 'outcome_unknown')));
                const hasEnvelope = isErrorObject(envelope);
                const retryAllowed = signal
                    ? (typeof retryValue === 'string' && signal.retryValues.includes(retryValue)) ||
                        (!hasEnvelope && policy.statuses.includes(response.status))
                    : eligible;
                context.observations[attempt - 1] = {
                    state: 'answered',
                    status: response.status,
                    inProgress,
                    uncertainWrite,
                    retryAllowed,
                };
                diagnosticError = kind;
                if (retryAfter !== undefined)
                    error.retryAfterMs = retryAfter;
            }
            catch (cause) {
                if (cause instanceof SdkError) {
                    diagnosticError = internalKind(cause);
                    error = cause;
                    throw cause;
                }
                if (diagnosticMeta?.status === 401) {
                    diagnosticError = 'authentication';
                    error = createSdkError('authentication', 'API returned HTTP 401', 'response', false, diagnosticMeta);
                    throw error;
                }
                if (options.signal?.aborted) {
                    diagnosticError = 'cancelled';
                    error = createSdkError('cancelled', 'Local request cancelled; this does not cancel the remote operation', 'unknown');
                    throw error;
                }
                const code = transportCode(cause);
                const expired = performance.now() >= deadline;
                const timedOut = controller.signal.aborted ||
                    [
                        'ETIMEDOUT',
                        'UND_ERR_CONNECT_TIMEOUT',
                        'UND_ERR_HEADERS_TIMEOUT',
                        'UND_ERR_BODY_TIMEOUT',
                    ].includes(code ?? '');
                const notSent = context.observations[attempt - 1]?.state === 'not_sent' ||
                    (diagnosticMeta === undefined &&
                        ['ECONNREFUSED', 'ENOTFOUND', 'EAI_AGAIN'].includes(code ?? ''));
                if (notSent)
                    context.observations[attempt - 1] = { state: 'not_sent' };
                diagnosticError = expired ? 'deadline' : timedOut ? 'timeout' : 'transport';
                error = createSdkError(diagnosticError, expired
                    ? 'Overall request deadline exceeded; remote outcome is unknown'
                    : timedOut
                        ? 'Request attempt timed out; remote outcome is unknown'
                        : notSent && code === 'ECONNREFUSED'
                            ? 'Connection refused; request was not sent'
                            : notSent && (code === 'ENOTFOUND' || code === 'EAI_AGAIN')
                                ? 'DNS lookup failed; request was not sent'
                                : 'Transport failed before a usable response; remote outcome is unknown', notSent ? 'not_sent' : 'unknown', !expired && safe && diagnosticMeta?.status !== 412 && policy.transport, diagnosticMeta, expired
                    ? 'deadline_exceeded'
                    : timedOut
                        ? 'request_timeout'
                        : (code ?? 'transport_failure'), { transportCode: code ?? null }, { cause });
                if (retryAfter !== undefined)
                    error.retryAfterMs = retryAfter;
            }
            finally {
                timer?.cancel();
                options.signal?.removeEventListener('abort', abort);
                try {
                    this.options.diagnostics?.({
                        operation: id,
                        attempt,
                        durationMs: performance.now() - start,
                        ...(diagnosticMeta
                            ? {
                                status: diagnosticMeta.status,
                                ...(diagnosticMeta.requestId ? { requestId: diagnosticMeta.requestId } : {}),
                            }
                            : {}),
                        ...(error
                            ? { errorName: error.name, errorCode: error.code }
                            : diagnosticError === 'authentication'
                                ? { errorName: 'AuthenticationError', errorCode: 'http_error' }
                                : {}),
                    });
                }
                catch {
                    /* Diagnostics cannot change an operation's outcome. */
                }
            }
            if (!error?.retryAllowed || attempt >= attempts || performance.now() >= deadline)
                throw error;
            const d = Math.min(policy.baseDelayMs * 2 ** (attempt - credentialRetries - 1), policy.maxDelayMs ?? Infinity);
            const wait = Math.max(retryAfter ?? 0, d / 2 + (Math.random() * d) / 2);
            if (performance.now() + wait >= deadline)
                throw error;
            await delay(wait, options.signal);
        }
        throw new Error('Unreachable retry state');
    }
    async *pages(id, input = {}, options = {}) {
        const op = this.operation(id);
        if (!op?.pagination)
            throw configuration('operation_unavailable', 'pagination capability is not declared');
        const p = op.pagination;
        let next;
        const request = { ...input };
        const limit = options.maxPages ?? 1000;
        const seen = new Set();
        let emptyPages = 0;
        if (!Number.isSafeInteger(limit) || limit < 1)
            invalidOption('maxPages', 'must be a positive safe integer');
        for (let page = 0; page < limit; page++) {
            stopped(options.signal);
            // Each page owns its request deadline; time spent consuming yields is unbounded.
            const result = await this.request(id, request, options, p.kind === 'link' && typeof next === 'string' ? next : undefined);
            yield result;
            if (options.maxPages !== undefined && page + 1 >= limit)
                return;
            const sent = p.kind === 'link' ? (next ?? metadata(result).url) : request[p.parameter];
            const previous = sent instanceof CompiledModel ? sent.toJSON() : sent;
            next = field(result.data, p.next);
            if (next === undefined || next === null || next === '')
                return;
            if (page + 1 >= limit)
                throw new errors.PaginationLimitError('Pagination exceeded the implicit limit of 1000 pages', {
                    ...metadata(result),
                    operation: op.resource + '.' + op.method,
                    outcome: 'response',
                    nextPageToken: next,
                    pages: page + 1,
                });
            const values = field(result.data, p.items);
            emptyPages = Array.isArray(values) && values.length === 0 ? emptyPages + 1 : 0;
            if (emptyPages >= 2)
                throw createSdkError('protocol', 'Pagination returned consecutive empty pages with continuations', 'response', false, metadata(result), 'invalid_pagination');
            if (p.kind === 'link' && typeof next !== 'string')
                throw createSdkError('protocol', 'Expected a pagination URL', 'response', false, undefined, 'invalid_pagination');
            if (p.kind === 'link')
                next = destinationUrl(next, metadata(result).url ?? this.base).href;
            if (seen.has(String(next)) ||
                next === previous ||
                (p.kind === 'offset' && previous !== undefined && String(next) === String(previous)) ||
                (p.kind === 'link' && next === metadata(result).url))
                throw createSdkError('protocol', 'Pagination returned a repeated continuation (cursor cycle)', 'response', false, undefined, 'invalid_pagination');
            if (previous !== undefined)
                seen.add(String(previous));
            seen.add(String(next));
            if (p.kind !== 'link')
                request[p.parameter] = next;
        }
    }
    async *items(id, input = {}, options = {}) {
        const p = this.operation(id)?.pagination;
        if (!p)
            throw configuration('operation_unavailable', 'pagination capability is not declared');
        const limit = options.maxItems ?? Number.MAX_SAFE_INTEGER;
        if (!Number.isSafeInteger(limit) || limit < 1)
            invalidOption('maxItems', 'must be a positive safe integer');
        let count = 0;
        for await (const page of this.pages(id, input, options)) {
            const values = field(page.data, p.items);
            if (!Array.isArray(values))
                throw createSdkError('protocol', 'Pagination items field is not an array', 'response', false, undefined, 'invalid_pagination');
            for (const value of values) {
                stopped(options.signal);
                const certificate = this.operation(id)?.itemCertificate;
                if (certificate && !certifies(value, certificate))
                    throw createSdkError('protocol', 'Pagination item does not fit its public type', 'response', false, metadata(page), 'invalid_pagination', undefined, undefined, typeof page.raw === 'string' ? page.raw : undefined);
                yield value;
                if (++count >= limit)
                    return;
            }
        }
    }
    async wait(id, input, options = {}) {
        const op = this.operation(id);
        const p = op?.polling;
        if (!p)
            throw configuration('operation_unavailable', 'polling capability is not declared');
        const deadline = performance.now() +
            positive(options.deadlineMs ?? this.options.deadlineMs ?? op?.defaults?.deadlineMs ?? 30000, 'deadlineMs');
        let interval = p.intervalMs;
        for (;;) {
            const remaining = deadline - performance.now();
            if (remaining <= 0)
                throw createSdkError('deadline', 'Polling deadline exceeded; remote operation may still be running', 'unknown');
            const result = await this.request(id, input, {
                ...copyCredentialOptions(options, Object.keys(this.contract.authShortcuts ?? {}), false),
                deadlineMs: remaining,
            });
            const state = field(result.data, p.state);
            if (p.success.includes(state))
                return result;
            if (p.failure.includes(state))
                throw createSdkError('api', 'Operation reached a declared failure state', 'response', false, metadata(result));
            await delay(Math.min(interval, Math.max(0, deadline - performance.now())), options.signal);
            interval = Math.min(interval * 1.5, 10000);
        }
    }
    verifyWebhook(rawBody, headers, secrets, nowSeconds) {
        return verifyWebhookFromPlan(this.descriptors ?? this.contract, rawBody, headers, secrets, nowSeconds, this.options.redactFields ?? []);
    }
    verifyWebhookAsync(rawBody, headers, options) {
        return verifyWebhookAsyncFromPlan(this.descriptors ?? this.contract, rawBody, headers, { baseUrl: this.base.origin, fetch: this.options.transport ?? fetch, ...options }, this.options.redactFields ?? []);
    }
    money(currency, major) {
        const currencies = this.contract.money?.currencies;
        const digits = currencies && Object.hasOwn(currencies, currency) ? currencies[currency] : undefined;
        if (digits === undefined)
            return bad('currency', 'currency is not declared by this provider');
        if (!/^-?(0|[1-9]\d*)(\.\d+)?$/.test(major))
            return bad('amount', 'expected an exact decimal string');
        const negative = major.startsWith('-');
        const [whole, fraction = ''] = major.replace(/^-/, '').split('.');
        if (fraction.length > digits)
            return bad('amount', 'unsupported precision; rounding must be explicit in application code');
        const amount = BigInt(whole + fraction.padEnd(digits, '0')) * (negative ? -1n : 1n);
        return { currency, amount: amount.toString() };
    }
}
/** Public dynamic-contract adapter; generated clients never retain this compiler path. */
export class Runtime extends CompiledRuntime {
    static [Symbol.hasInstance](value) {
        return this === Runtime
            ? value instanceof CompiledRuntime
            : Function.prototype[Symbol.hasInstance].call(this, value);
    }
    constructor(contract, options, compiled) {
        super(compiled ?? compileRuntimePlan(contract), options, compiled ? undefined : () => compileRuntimePlan(contract));
    }
}
/** Internal factory for generated clients; public Runtime construction remains schema-based. */
export function runtimeFromPlan(contract, options) {
    return new CompiledRuntime(contract, options);
}
