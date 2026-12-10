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
- [ConfirmCustomerVerificationRequest to CreateDeliveryPickupLocationsPreviewRequestInput](models/index-6.md)
- [CreateDeliveryPreviewRequest to CreateInvoicePaymentTermRequest](models/index-7.md)
- [CreateInvoicePaymentTermRequestInput to CreatePackageRequestCreatedInput](models/index-8.md)
- [CreatePackageRequestShipped to CreateReturnResolutionRequestCorrection](models/index-9.md)
- [CreateReturnResolutionRequestCorrectionInput to CreditNoteIssueAllocationRequestInput](models/index-10.md)
- [CreditNoteIssuedInstalledMerchantsEvent to CustomFieldAnswer](models/index-11.md)
- [CustomFieldAnswerCheckbox to DeliveryInputConstraint](models/index-12.md)
- [DeliveryInputConstraintPreviousAttributes to DeliveryPricingStrategyCallback](models/index-13.md)
- [DeliveryPricingStrategyCallbackPreviousAttributes to DeliveryRateCallbackConfigurationPatchRequestInput](models/index-14.md)
- [DeliveryRateCallbackConfigurationPreviousAttributes to DeliveryWeightUnitPricePreviousAttributes](models/index-15.md)
- [DeliveryWeightUnitPriceRequestInput to ExpandedPackageSummaryPreviousAttributes](models/index-16.md)
- [ExpandedPaymentIntentSummary to GiftCardFundingDispositionResponse](models/index-17.md)
- [GiftCardFundingDispute to GiftCardRestriction](models/index-18.md)
- [GiftCardRestrictionPreviousAttributes to InventoryItemCreateRequestInput](models/index-19.md)
- [InventoryItemListResponse to InventoryTransferReturnedMerchantEvent](models/index-20.md)
- [InventoryTransferUpdatedInstalledMerchantsEvent to InvoicePaymentAttemptResponse](models/index-21.md)
- [InvoicePaymentAttemptSucceededInstalledMerchantsEvent to InvoiceSettings](models/index-22.md)
- [InvoiceSettingsPatch to LookupEmailPreferencesRequestInput](models/index-23.md)
- [LookupGiftCardRequest to LoyaltyTransactionResponse](models/index-24.md)
- [ManualDiscountRequest to ModifierSetGroup](models/index-25.md)
- [ModifierSetGroupInputExisting to OrderDraftTaxJurisdictionRequestModelInput](models/index-26.md)
- [OrderEdit to OrderRefundPreview](models/index-27.md)
- [OrderRefundPreviewLine to PartnerAppPaymentSplitsPreviousAttributes](models/index-28.md)
- [PartnerAppPaymentSplitsRequestInput to PaymentLink](models/index-29.md)
- [PaymentLinkCreatedInstalledMerchantsEvent to PaymentReviewRisk](models/index-30.md)
- [PaymentReviewRiskPreviousAttributes to PlatformFee](models/index-31.md)
- [PlatformFeeBalance to PromotionApplicationMethod](models/index-32.md)
- [PromotionApplicationMethodPatch to PublicResolvedModifierOption](models/index-33.md)
- [PublicShop to RefundTenderAllocationInputPaymentIntentInput](models/index-34.md)
- [RefundTenderAllocationPreviousAttributes to ReturnDecisionRecordedMerchantEvent](models/index-35.md)
- [ReturnDisposition to ReturnReceiptSupersededInstalledMerchantsEvent](models/index-36.md)
- [ReturnReceiptSupersededMerchantEvent to RotateGiftCardCodeResultResponse](models/index-37.md)
- [RotatePartnerAppSecretRequestInput to SplitReversalReference](models/index-38.md)
- [SplitReversalReferencePreviousAttributes to SubscriptionEndAfterDate](models/index-39.md)
- [SubscriptionEndAfterDatePreviousAttributes to SubscriptionRenewalResult](models/index-40.md)
- [SubscriptionRenewalResultResponse to TaxSettingsRequest](models/index-41.md)
- [TaxSettingsRequestInput to UpdateInvoicePaymentTermRequest](models/index-42.md)
- [UpdateInvoicePaymentTermRequestInput to UpdateRiskRuleRequestInput](models/index-43.md)
- [UpdateServiceFulfillmentDetails to WebhookSnapshotInventoryTransfer](models/index-44.md)
- [WebhookSnapshotInvoiceManualPayment to WorkloadIdentityResponse](models/index-45.md)

