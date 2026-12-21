# Flint Public API models

[API reference](REFERENCE.md) · [Runtime guide](RUNTIME.md)

Fields describe the API's declared shape. Inputs omit read-only fields; responses omit write-only fields and preserve unknown fields and enum values. Request enums are closed unions; response enums accept unknown strings. Input types use the Input suffix.

Integer counters such as version use number with a safe range of ±(2^53 − 1); values outside that range fail without rounding. Integers inside exact components (Money) remain exact strings (TypeScript `${bigint}`; inputs also accept bigint). Money amounts stay exact strings when their component is listed. Sum money amounts with `BigInt(a.amount) + BigInt(b.amount)`. Decimal fields use exact numeric strings. Use each field's declared units.

Schema defaults are metadata; clients do not apply them. Field definitions apply to all variants. Rules under each condition specify presence and additional constraints. Composed alternative groups apply together: satisfy a variant from each numbered group.

## Index

- [AcceptFulfillmentRequestInput to BundleComponentPreviousAttributes](models/index-1.md)
- [BundleComponentVariantSummary to BuyerOrderLineItem](models/index-2.md)
- [BuyerOrderLineItemModifier to BuyerSubscriptionResponse](models/index-3.md)
- [BuyerSubscriptionScheduledPlanChange to CheckoutGiftCardChallengePreviousAttributes](models/index-4.md)
- [CheckoutLegalConfigPreviousAttributes to CollectInvoiceResponse](models/index-5.md)
- [CollectInvoiceResult to CreateDeliveryFulfillmentDetailsInput](models/index-6.md)
- [CreateDeliveryLocationSetRequest to CreateInventoryCountRequest](models/index-7.md)
- [CreateInventoryCountRequestInput to CreateOrderLineItemVariant](models/index-8.md)
- [CreateOrderRequest to CreateReturnReasonRequest](models/index-9.md)
- [CreateReturnReasonRequestInput to CreditNoteBalanceUpdatedInstalledMerchantsEvent](models/index-10.md)
- [CreditNoteBalanceUpdatedMerchantEvent to CustomerTaxExemptionCoverageRequestInput](models/index-11.md)
- [CustomerTaxExemptionCoverageStates to DeliveryEligibilityExpressionRequest](models/index-12.md)
- [DeliveryEligibilityExpressionRequestInput to DeliveryPostalCodeValuePreviousAttributes](models/index-13.md)
- [DeliveryPostalCodeValueRequestInput to DeliveryQuoteResponse](models/index-14.md)
- [DeliveryRadiusCondition to DeliveryTieredPricingStrategyInputWeightInput](models/index-15.md)
- [DeliveryTieredPricingStrategyPreviousAttributes to ErrorDetailCode](models/index-16.md)
- [ErrorEnvelope to GetReturnPolicyResponse](models/index-17.md)
- [GetReturnPolicyRevisionResponse to GiftCardPurchaseSnapshot](models/index-18.md)
- [GiftCardPurchaseSnapshotPreviousAttributes to InventoryCountLine](models/index-19.md)
- [InventoryCountLinePreviousAttributes to InventoryTransferDepartedMerchantEvent](models/index-20.md)
- [InventoryTransferLine to InvoicePartiallyPaidInstalledMerchantsEvent](models/index-21.md)
- [InvoicePartiallyPaidMerchantEvent to InvoiceScheduleDueWriteInvoiceDueDate](models/index-22.md)
- [InvoiceScheduleDueWriteInvoiceDueDateInput to ListReturnInspectionsResponse](models/index-23.md)
- [ListReturnLineItemsResponse to LoyaltyRewardResponse](models/index-24.md)
- [LoyaltyRewardUpdatedInstalledMerchantsEvent to ModifierGroupResponse](models/index-25.md)
- [ModifierGroupUpdatedInstalledMerchantsEvent to OrderDeliveryDestinationRecipientRequest](models/index-26.md)
- [OrderDeliveryDestinationRecipientRequestInput to OrderPartiallyRefundedInstalledMerchantsEvent](models/index-27.md)
- [OrderPartiallyRefundedMerchantEvent to PartnerAppCredentialWorkloadIdentity](models/index-28.md)
- [PartnerAppCredentialWorkloadIdentityRequest to PaymentIntentPaymentFailedInstalledMerchantsEvent](models/index-29.md)
- [PaymentIntentPaymentFailedMerchantEvent to PaymentMethodFailedInstalledMerchantsEvent](models/index-30.md)
- [PaymentMethodFailedMerchantEvent to PayoutSettings](models/index-31.md)
- [PayoutSettingsAutomaticIntervalChange to ProductSales](models/index-32.md)
- [ProductSalesListResponse to PromotionSchedulePreviousAttributes](models/index-33.md)
- [PromotionScheduleRequestInput to RefundLineItemAdjustmentRefundIn](models/index-34.md)
- [RefundLineItemAdjustmentRefundInInput to ResourceTimelineResponse](models/index-35.md)
- [ResourceTimelineWebhookDeliveryAttemptEntry to ReturnPolicyScopeRequestInput](models/index-36.md)
- [ReturnProcessDecision to RiskPredicateNodeAll](models/index-37.md)
- [RiskPredicateNodeAllRequest to ShopListingPatchRequestInput](models/index-38.md)
- [ShopListingRequest to SubscriptionDeliveryDestinationInputCustomerAddressInput](models/index-39.md)
- [SubscriptionDeliveryDestinationRequestInput to SubscriptionPlanLineItemInputVariant](models/index-40.md)
- [SubscriptionPlanLineItemInputVariantInput to TaxComponentRequestRequestInput](models/index-41.md)
- [TaxConnection to UpdateCustomerTaxExemptionRequest](models/index-42.md)
- [UpdateCustomerTaxExemptionRequestInput to UpdateProductVariantRequest](models/index-43.md)
- [UpdateProductVariantRequestInput to WebhookEvent](models/index-44.md)
- [WebhookEventListResponse to WorkloadIdentityResponse](models/index-45.md)

