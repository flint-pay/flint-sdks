# Flint Public API models

[API reference](REFERENCE.md) · [Runtime guide](RUNTIME.md)

Fields describe the API's declared shape. Inputs omit read-only fields; responses omit write-only fields and preserve unknown fields and enum values. Request enums are closed unions; response enums accept unknown strings. Input types use the Input suffix.

Integer counters such as version use number with a safe range of ±(2^53 − 1); values outside that range fail without rounding. Integers inside exact components (Money) remain exact strings (TypeScript `${bigint}`; inputs also accept bigint). Money amounts stay exact strings when their component is listed. Sum money amounts with `BigInt(a.amount) + BigInt(b.amount)`. Decimal fields use exact numeric strings. Use each field's declared units.

Schema defaults are metadata; clients do not apply them. Field definitions apply to all variants. Rules under each condition specify presence and additional constraints. Composed alternative groups apply together: satisfy a variant from each numbered group.

## Index

- [AcceptFulfillmentRequestInput to BuyerCheckoutProblemResource](models/index-1.md)
- [BuyerCheckoutSession to BuyerPaymentRefundPreviousAttributes](models/index-2.md)
- [BuyerPricePreview to CancelPaymentIntentRequest](models/index-3.md)
- [CancelPaymentIntentRequestInput to CheckoutSessionBuyerContactRequest](models/index-4.md)
- [CheckoutSessionBuyerContactRequestInput to CreateBundleRequest](models/index-5.md)
- [CreateBundleRequestInput to CreateDigitalFulfillmentDetailsInput](models/index-6.md)
- [CreateEmailChangeRequest to CreateMePricePreviewRequestInput](models/index-7.md)
- [CreateMerchantSignupRequest to CreateProductRequest](models/index-8.md)
- [CreateProductRequestInput to CreateSubscriptionLineItemRequestVariantInput](models/index-9.md)
- [CreateSubscriptionOfferRequest to CustomerAccountSettings](models/index-10.md)
- [CustomerAccountSettingsRequestInput to DeliveryBuyerLocationInputCoordinateInput](models/index-11.md)
- [DeliveryBuyerLocationRequest to DeliveryMethodDeactivatedMerchantEvent](models/index-12.md)
- [DeliveryMethodListResponse to DeliveryPricingTierBand](models/index-13.md)
- [DeliveryPricingTierBandPreviousAttributes to DeliveryRateTablePricingStrategyCreateRequestInput](models/index-14.md)
- [DeliveryRateTablePricingStrategyPreviousAttributes to DisconnectTaxConnectionRequest](models/index-15.md)
- [DisconnectTaxConnectionRequestInput to FulfillmentChargeLinkPreviousAttributes](models/index-16.md)
- [FulfillmentCompletedInstalledMerchantsEvent to GiftCardImportEntryRequestInput](models/index-17.md)
- [GiftCardListResponse to ImportOpeningStockRequest](models/index-18.md)
- [ImportOpeningStockRequestInput to InventoryReservationCreatedMerchantEvent](models/index-19.md)
- [InventoryReservationHoldExpiredInstalledMerchantsEvent to InvoiceDeliveryAttemptSuppressedMerchantEvent](models/index-20.md)
- [InvoiceDiscount to InvoicePaymentTermCalculationOnReceiptPreviousAttributes](models/index-21.md)
- [InvoicePaymentTermCalculationOnReceiptRequestInput to LicenseKeyListResponse](models/index-22.md)
- [LicenseKeyPool to MerchantAccountSessionStripe](models/index-23.md)
- [MerchantAccountSessionStripeCollectionOptions to OAuthTokenRequestRefreshTokenInput](models/index-24.md)
- [OAuthTokenRequestTokenExchange to OrderGiftCardSettlementPreviousAttributes](models/index-25.md)
- [OrderHandover to OrderTaxLocationPostalAddressRequest](models/index-26.md)
- [OrderTaxLocationPostalAddressRequestInput to PaymentAddOnFee](models/index-27.md)
- [PaymentAttemptGiftCardRedemption to PaymentLinkLineItemPatchInputVariantInput](models/index-28.md)
- [PaymentLinkLineItemPatchRequest to PaymentVolumeTimeseriesResponse](models/index-29.md)
- [PayOrderRequest to PriceListUpdatedInstalledMerchantsEvent](models/index-30.md)
- [PriceListUpdatedMerchantEvent to PromotionRecurrenceForeverPreviousAttributes](models/index-31.md)
- [PromotionRecurrenceForeverRequestInput to ReceiveInventoryTransferRequest](models/index-32.md)
- [ReceiveInventoryTransferRequestInput to ResetDemoSessionRequestInput](models/index-33.md)
- [ResolveCustomerDeletionRequest to ReturnLineItemRequest](models/index-34.md)
- [ReturnLineItemRequestInput to ReturnSourceSystemRequestInput](models/index-35.md)
- [ReturnUnverifiedItem to ShipmentFulfillmentDetails](models/index-36.md)
- [ShipmentFulfillmentDetailsPreviousAttributes to SubscriptionBillingStartRequestInput](models/index-37.md)
- [SubscriptionCanceledInstalledMerchantsEvent to SubscriptionPlanChangeCanceledInstalledMerchantsEvent](models/index-38.md)
- [SubscriptionPlanChangeCanceledMerchantEvent to TaxCalculationCallbackConfigurationPatchRequest](models/index-39.md)
- [TaxCalculationCallbackConfigurationPatchRequestInput to UnfreezeGiftCardRequestInput](models/index-40.md)
- [UpdateAPIKeyRequest to UpdatePayoutSettingsRequestInput](models/index-41.md)
- [UpdatePickupFulfillmentDetails to WebhookDelivery](models/index-42.md)
- [WebhookDeliveryAction to WorkloadIdentityResponse](models/index-43.md)

