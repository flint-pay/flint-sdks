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
- [CheckoutLegalConfigPreviousAttributes to CollectInvoiceRequestInput](models/index-5.md)
- [CollectInvoiceResponse to CreateDeliveryFulfillmentDetails](models/index-6.md)
- [CreateDeliveryFulfillmentDetailsInput to CreateInventoryBackorderPolicyRequestInput](models/index-7.md)
- [CreateInventoryCountRequest to CreateOrderLineItemRequestInput](models/index-8.md)
- [CreateOrderLineItemVariant to CreateReturnPreviewResponse](models/index-9.md)
- [CreateReturnReasonRequest to CreditNoteAllocationReversedMerchantEvent](models/index-10.md)
- [CreditNoteBalanceUpdatedInstalledMerchantsEvent to CustomerTaxExemptionCoveragePreviousAttributes](models/index-11.md)
- [CustomerTaxExemptionCoverageRequestInput to DeliveryEligibilityExpressionPreviousAttributes](models/index-12.md)
- [DeliveryEligibilityExpressionRequest to DeliveryPostalCodeValue](models/index-13.md)
- [DeliveryPostalCodeValuePreviousAttributes to DeliveryQuoteMethodResource](models/index-14.md)
- [DeliveryQuoteResponse to DeliveryTieredPricingStrategyInputQuantityOrMoneyInput](models/index-15.md)
- [DeliveryTieredPricingStrategyInputWeightInput to ErrorDetail](models/index-16.md)
- [ErrorDetailCode to GetReturnLineItemResponse](models/index-17.md)
- [GetReturnPolicyResponse to GiftCardPurchaseRestorationPreviousAttributes](models/index-18.md)
- [GiftCardPurchaseSnapshot to InventoryCountAppliedMerchantEvent](models/index-19.md)
- [InventoryCountLine to InventoryTransferDepartedInstalledMerchantsEvent](models/index-20.md)
- [InventoryTransferDepartedMerchantEvent to InvoicePaidMerchantEvent](models/index-21.md)
- [InvoicePartiallyPaidInstalledMerchantsEvent to InvoiceScheduleDueWriteDateInput](models/index-22.md)
- [InvoiceScheduleDueWriteInvoiceDueDate to ListReturnDispositionsResponse](models/index-23.md)
- [ListReturnInspectionsResponse to LoyaltyRewardRefRequestInput](models/index-24.md)
- [LoyaltyRewardResponse to ModifierGroupPreviousAttributes](models/index-25.md)
- [ModifierGroupResponse to OrderDeliveryDestinationRecipientPreviousAttributes](models/index-26.md)
- [OrderDeliveryDestinationRecipientRequest to OrderPartiallyPaidMerchantEvent](models/index-27.md)
- [OrderPartiallyRefundedInstalledMerchantsEvent to PartnerAppCredentialResponse](models/index-28.md)
- [PartnerAppCredentialWorkloadIdentity to PaymentIntentOvercapturePreviousAttributes](models/index-29.md)
- [PaymentIntentPaymentFailedInstalledMerchantsEvent to PaymentMethodDomainResponse](models/index-30.md)
- [PaymentMethodFailedInstalledMerchantsEvent to PayoutReversedMerchantEvent](models/index-31.md)
- [PayoutSettings to ProductResponse](models/index-32.md)
- [ProductSales to PromotionSchedulePreviousAttributes](models/index-33.md)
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

