# Flint Public API models

[API reference](REFERENCE.md) · [Runtime guide](RUNTIME.md)

Fields describe the API's declared shape. Inputs omit read-only fields; responses omit write-only fields and preserve unknown fields and enum values. Request enums are closed unions; response enums accept unknown strings. Input types use the Input suffix.

Integer counters such as version use number with a safe range of ±(2^53 − 1); values outside that range fail without rounding. Integers inside exact components (Money) remain exact strings (TypeScript `${bigint}`; inputs also accept bigint). Money amounts stay exact strings when their component is listed. Sum money amounts with `BigInt(a.amount) + BigInt(b.amount)`. Decimal fields use exact numeric strings. Use each field's declared units.

Schema defaults are metadata; clients do not apply them. Field definitions apply to all variants. Rules under each condition specify presence and additional constraints. Composed alternative groups apply together: satisfy a variant from each numbered group.

## Index

- [AcceptFulfillmentRequestInput to BuyerCancelReturnRequest](models/index-1.md)
- [BuyerCancelReturnRequestInput to BuyerPauseActionOptions](models/index-2.md)
- [BuyerPauseCapability to CallerSuppliedDeliveryOutcomeRequestAvailableInput](models/index-3.md)
- [CallerSuppliedDeliveryOutcomeRequestCannotCalculate to CheckoutPaymentConfig](models/index-4.md)
- [CheckoutPaymentConfigPreviousAttributes to ConfirmCheckoutSessionCustomerVerificationRequestInput](models/index-5.md)
- [ConfirmCustomerVerificationRequest to CreateDeliveryMethodRequestShipmentInput](models/index-6.md)
- [CreateDeliveryOptionsPreviewRequest to CreateInvoiceIssueRequest](models/index-7.md)
- [CreateInvoiceIssueRequestInput to CreatePackageItemRequestInput](models/index-8.md)
- [CreatePackageRequest to CreateReturnResolutionPreviewRequestStandard](models/index-9.md)
- [CreateReturnResolutionPreviewRequestStandardInput to CreditNoteCorrectionRequestQuantityRequestInput](models/index-10.md)
- [CreditNoteCreatedInstalledMerchantsEvent to CustomerVerification](models/index-11.md)
- [CustomerVerificationListResponse to DeliveryFixedPricingStrategyPreviousAttributes](models/index-12.md)
- [DeliveryFixedPricingStrategyRequestInput to DeliveryPricingRateRequestInput](models/index-13.md)
- [DeliveryPricingStrategy to DeliveryRateCallbackArchivedInstalledMerchantsEvent](models/index-14.md)
- [DeliveryRateCallbackArchivedMerchantEvent to DeliveryWeeklyInterval](models/index-15.md)
- [DeliveryWeeklyIntervalPreviousAttributes to ExpandedInvoiceSummaryPreviousAttributes](models/index-16.md)
- [ExpandedOrderSummary to GiftCardCustomAmountBoundsPreviousAttributes](models/index-17.md)
- [GiftCardCustomAmountBoundsRequestInput to GiftCardRedemptionUpdatedMerchantEvent](models/index-18.md)
- [GiftCardRefundProvenance to InventoryCountUpdatedInstalledMerchantsEvent](models/index-19.md)
- [InventoryCountUpdatedMerchantEvent to InventoryTransferResponse](models/index-20.md)
- [InventoryTransferResult to InvoicePaymentAttemptFailedMerchantEvent](models/index-21.md)
- [InvoicePaymentAttemptListResponse to InvoiceScheduleEntryWriteInstallment](models/index-22.md)
- [InvoiceScheduleEntryWriteInstallmentInput to LocationCoordinateRequestInput](models/index-23.md)
- [LocationListResponse to LoyaltyTransactionCreatedInstalledMerchantsEvent](models/index-24.md)
- [LoyaltyTransactionCreatedMerchantEvent to ModifierSetArchivedInstalledMerchantsEvent](models/index-25.md)
- [ModifierSetArchivedMerchantEvent to OrderDraftLineItemInventoryDemandRequestInput](models/index-26.md)
- [OrderDraftLineItemTaxCalculationRequestModelInput to OrderPaymentSourceSelectionInput](models/index-27.md)
- [OrderPlacedOnAccountEvent to PartnerAppListResponse](models/index-28.md)
- [PartnerAppMerchantActionRoutingPreviousAttributes to PaymentIntentSucceededInstalledMerchantsEvent](models/index-29.md)
- [PaymentIntentSucceededMerchantEvent to PaymentReviewListResponse](models/index-30.md)
- [PaymentReviewOpenedInstalledMerchantsEvent to PendingPaymentActionPaymentIntentSubjectPreviousAttributes](models/index-31.md)
- [PendingPaymentActionPreviousAttributes to ProductVariantResponse](models/index-32.md)
- [ProductVariantSelectedOptionRequest to PublicCatalogTextModifierRequestInput](models/index-33.md)
- [PublicCatalogVariant to RefundSucceededInstalledMerchantsEvent](models/index-34.md)
- [RefundSucceededMerchantEvent to ReturnActorPreviousAttributes](models/index-35.md)
- [ReturnBalancePaymentLink to ReturnReceiptCreatedMerchantEvent](models/index-36.md)
- [ReturnReceiptLineItem to RiskPredicateNodeNotRequest](models/index-37.md)
- [RiskPredicateNodeNotRequestInput to SimulateMerchantRequestInput](models/index-38.md)
- [SimulatePaymentMethodRequest to SubscriptionDeliveryOption](models/index-39.md)
- [SubscriptionDeliveryPauseUpcomingInstalledMerchantsEvent to SubscriptionPromotionApplyPreview](models/index-40.md)
- [SubscriptionPromotionPreviousAttributes to TaxIdentityPatch](models/index-41.md)
- [TaxIdentityPatchInput to UpdateDigitalFulfillmentDetailsInput](models/index-42.md)
- [UpdateFulfillmentRequest to UpdateReturnReplacementLineItemInputBundleInput](models/index-43.md)
- [UpdateReturnReplacementLineItemInputCustom to WebhookPromotion](models/index-44.md)
- [WebhookPromotionCode to WorkloadIdentityResponse](models/index-45.md)

