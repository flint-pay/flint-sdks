# Flint Public API models

[API reference](REFERENCE.md) · [Runtime guide](RUNTIME.md)

Fields describe the API's declared shape. Inputs omit read-only fields; responses omit write-only fields and preserve unknown fields and enum values. Request enums are closed unions; response enums accept unknown strings. Input types use the Input suffix.

Integer counters such as version use number with a safe range of ±(2^53 − 1); values outside that range fail without rounding. Integers inside exact components (Money) remain exact strings (TypeScript `${bigint}`; inputs also accept bigint). Money amounts stay exact strings when their component is listed. Sum money amounts with `BigInt(a.amount) + BigInt(b.amount)`. Decimal fields use exact numeric strings. Use each field's declared units.

Schema defaults are metadata; clients do not apply them. Field definitions apply to all variants. Rules under each condition specify presence and additional constraints. Composed alternative groups apply together: satisfy a variant from each numbered group.

## Index

- [AcceptFulfillmentRequestInput to BundleComponentVariantSummaryPreviousAttributes](models/index-1.md)
- [BundleCreatedInstalledMerchantsEvent to BuyerOrderListResponse](models/index-2.md)
- [BuyerOrderPaymentAttempt to BuyerSubscriptionServiceLocation](models/index-3.md)
- [BuyerTicket to CheckoutLicenseKey](models/index-4.md)
- [CheckoutMarketingOptIn to CommitInventoryReservationRequestInput](models/index-5.md)
- [CompleteFulfillmentRequestInput to CreateDeliveryMethodRequestLocalDelivery](models/index-6.md)
- [CreateDeliveryMethodRequestLocalDeliveryInput to CreateInventoryReceiptRequestInput](models/index-7.md)
- [CreateInventoryReservationRequest to CreateOrderTipAmount](models/index-8.md)
- [CreateOrderTipAmountInput to CreateReturnRequestInput](models/index-9.md)
- [CreateReturnResolutionPreviewRequest to CreditNoteCorrectionRequestAmountRequestInput](models/index-10.md)
- [CreditNoteCorrectionRequestModelInput to CustomerTaxExemptionResponse](models/index-11.md)
- [CustomerTaxID to DeliveryEstimateRulePreviousAttributes](models/index-12.md)
- [DeliveryEstimateRuleRequestInput to DeliveryPricingRate](models/index-13.md)
- [DeliveryPricingRateCreateRequest to DeliveryRadiusOriginInput](models/index-14.md)
- [DeliveryRadiusOriginPreviousAttributes to DeliveryTieredPricingStrategyWeight](models/index-15.md)
- [DeliveryTieredPricingStrategyWeightPreviousAttributes to ErrorResourceReference](models/index-16.md)
- [ErrorResourceReferencePreviousAttributes to GiftCard](models/index-17.md)
- [GiftCardCreatedInstalledMerchantsEvent to GiftCardRedemptionResponse](models/index-18.md)
- [GiftCardRedemptionResult to InventoryCountObservationRequestInput](models/index-19.md)
- [InventoryCountResponse to InventoryTransferLostInstalledMerchantsEvent](models/index-20.md)
- [InventoryTransferLostMerchantEvent to InvoicePaymentAttemptCanceledMerchantEvent](models/index-21.md)
- [InvoicePaymentAttemptExpiredInstalledMerchantsEvent to InvoiceScheduleEntryWriteBalance](models/index-22.md)
- [InvoiceScheduleEntryWriteBalanceInput to Location](models/index-23.md)
- [LocationCoordinate to LoyaltySpendEarningRuleUpdateRequestInput](models/index-24.md)
- [LoyaltyTransaction to ModifierRequestInput](models/index-25.md)
- [ModifierSet to OrderDiscount](models/index-26.md)
- [OrderDiscountPreviousAttributes to OrderPaymentIntentSelection](models/index-27.md)
- [OrderPaymentIntentSelectionInput to PartnerAppInstallResponse](models/index-28.md)
- [PartnerAppInstallRevokedEvent to PaymentIntentReadResponse](models/index-29.md)
- [PaymentIntentRequiresActionInstalledMerchantsEvent to PaymentProcessingFeeDetail](models/index-30.md)
- [PaymentRefund to PayoutTraceID](models/index-31.md)
- [PayoutTraceIDPreviousAttributes to ProductVariantCreatedMerchantEvent](models/index-32.md)
- [ProductVariantListResponse to PublicCatalogModifierInputText](models/index-33.md)
- [PublicCatalogModifierInputTextInput to RefundLineItemModifierAllocationPreviousAttributes](models/index-34.md)
- [RefundListResponse to RetryOrderEditRefundRequestInput](models/index-35.md)
- [RetryOrderEditRefundResponse to ReturnProcessReceiptRequestInput](models/index-36.md)
- [ReturnProcessResolutionRequest to RiskPredicateNodeIsMissing](models/index-37.md)
- [RiskPredicateNodeIsMissingRequestInput to SignWebhookEndpointDeliveryRequest](models/index-38.md)
- [SignWebhookEndpointDeliveryRequestInput to SubscriptionDeliveryMigrationFailureListResponse](models/index-39.md)
- [SubscriptionDeliveryMigrationFailureReasonCount to SubscriptionPlanTermsRequestInput](models/index-40.md)
- [SubscriptionPreview to TaxDefaultCalculation](models/index-41.md)
- [TaxDefaultCalculationRequestInput to UpdateDeliveryZoneRequest](models/index-42.md)
- [UpdateDeliveryZoneRequestInput to UpdateReturnPolicyRequest](models/index-43.md)
- [UpdateReturnPolicyRequestInput to WebhookPaymentIntent](models/index-44.md)
- [WebhookPayoutSettings to WorkloadIdentityResponse](models/index-45.md)

