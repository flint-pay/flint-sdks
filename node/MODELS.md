# Flint Public API models

[API reference](REFERENCE.md) · [Runtime guide](RUNTIME.md)

Fields describe the API's declared shape. Inputs omit read-only fields; responses omit write-only fields and preserve unknown fields and enum values. Request enums are closed unions; response enums accept unknown strings. Input types use the Input suffix.

Integer counters such as version use number with a safe range of ±(2^53 − 1); values outside that range fail without rounding. Integers inside exact components (Money) remain exact strings (TypeScript `${bigint}`; inputs also accept bigint). Money amounts stay exact strings when their component is listed. Sum money amounts with `BigInt(a.amount) + BigInt(b.amount)`. Decimal fields use exact numeric strings. Use each field's declared units.

Schema defaults are metadata; clients do not apply them. Field definitions apply to all variants. Rules under each condition specify presence and additional constraints. Composed alternative groups apply together: satisfy a variant from each numbered group.

## Index

- [AcceptFulfillmentRequestInput to BuyerCheckoutProblemResource](models/index-1.md)
- [BuyerCheckoutSession to BuyerPaymentRefundPreviousAttributes](models/index-2.md)
- [BuyerPricePreview to CancelPaymentIntentRequest](models/index-3.md)
- [CancelPaymentIntentRequestInput to CheckoutSessionBuyerContactRequestInput](models/index-4.md)
- [CheckoutSessionClosedInstalledMerchantsEvent to CreateBundleRequestInput](models/index-5.md)
- [CreateCategoryRequest to CreateEmailChangeRequest](models/index-6.md)
- [CreateEmailChangeRequestInput to CreateMerchantSignupRequest](models/index-7.md)
- [CreateMerchantSignupRequestInput to CreateProductRequestInput](models/index-8.md)
- [CreateProductRequestOptioned to CreateSubscriptionOfferRequest](models/index-9.md)
- [CreateSubscriptionOfferRequestInput to CustomerAccountSettingsRequestInput](models/index-10.md)
- [CustomerAddress to DeliveryBuyerLocationResourceAddressPreviousAttributes](models/index-11.md)
- [DeliveryBuyerLocationResourceCoordinate to DeliveryMethodOriginSelectorFixedLocation](models/index-12.md)
- [DeliveryMethodOriginSelectorFixedLocationPreviousAttributes to DeliveryProfileArchivedMerchantEvent](models/index-13.md)
- [DeliveryProfileAssignment to DeliveryRecipientRequirementPreviousAttributes](models/index-14.md)
- [DeliveryRecipientRequirementRequestInput to DiscountPreviewRequestInput](models/index-15.md)
- [DiscountPreviewResponse to FulfillmentEventCreatedInstalledMerchantsEvent](models/index-16.md)
- [FulfillmentEventCreatedMerchantEvent to GiftCardLoadResponse](models/index-17.md)
- [GiftCardLoadUpdatedInstalledMerchantsEvent to ImportProductRequest](models/index-18.md)
- [ImportProductRequestInput to InventoryReservationOwner](models/index-19.md)
- [InventoryReservationOwnerMerchant to InvoiceIssueFailedInstalledMerchantsEvent](models/index-20.md)
- [InvoiceIssueFailedMerchantEvent to InvoicePaymentTermsSnapshot](models/index-21.md)
- [InvoicePaymentTermsSnapshotPreviousAttributes to LicenseKeyPoolCreatedInstalledMerchantsEvent](models/index-22.md)
- [LicenseKeyPoolCreatedMerchantEvent to MerchantBillingBalanceResponse](models/index-23.md)
- [MerchantBillingBalanceUpdatedEvent to OnboardingProfile](models/index-24.md)
- [OnboardingProfileRequest to OrderInventoryExceptionResolvedInstalledMerchantsEvent](models/index-25.md)
- [OrderInventoryExceptionResolvedMerchantEvent to OrderTaxRequest](models/index-26.md)
- [OrderTaxRequestInput to PaymentClientActionPreviousAttributes](models/index-27.md)
- [PaymentClientActionStripe to PaymentLinkLineItemVariant](models/index-28.md)
- [PaymentLinkLineItemVariantPreviousAttributes to PayOrderRequestPayInput](models/index-29.md)
- [PayOrderRequestResume to PricePreviewResponse](models/index-30.md)
- [PricePreviewSchedule to PromotionRecurrenceRepeating](models/index-31.md)
- [PromotionRecurrenceRepeatingPreviousAttributes to RefundAdjustmentAuditInput](models/index-32.md)
- [RefundAdjustmentReason to ResolvePaymentLinkLineItemModifiers](models/index-33.md)
- [ResolvePaymentLinkLineItemModifiersInput to ReturnPolicyAdjustmentProposalPreviousAttributes](models/index-34.md)
- [ReturnPolicyEvaluation to ReturnWindow](models/index-35.md)
- [ReturnWindowRequestInput to Shop](models/index-36.md)
- [ShopArchivedInstalledMerchantsEvent to SubscriptionCreatePreview](models/index-37.md)
- [SubscriptionCreatePreviewRequest to SubscriptionPlanChangeScheduledMerchantEvent](models/index-38.md)
- [SubscriptionPlanLineItem to TaxCalculationCallbackTestDelivery](models/index-39.md)
- [TaxCalculationCallbackTestDeliveryResponse to UpdateCreditNoteRequestInput](models/index-40.md)
- [UpdateCustomerAddressRequest to UpdateProductRequestInput](models/index-41.md)
- [UpdateProductVariantRequest to WebhookEndpointWithSecretResponse](models/index-42.md)
- [WebhookEvent to WorkloadIdentityResponse](models/index-43.md)

