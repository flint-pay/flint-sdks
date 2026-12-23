import type { Result, WithResponseInfo, InputValue } from '../runtime.js';
import type {
    BuyerCheckoutSessionLaunch,
    BuyerCheckoutSessionLaunchResponse,
    BuyerCreditNote,
    BuyerCreditNoteListResponse,
    BuyerCreditNoteResponse,
    BuyerCustomer,
    BuyerCustomerDeletionRequest,
    BuyerCustomerDeletionRequestListResponse,
    BuyerCustomerDeletionRequestResponse,
    BuyerCustomerResponse,
    BuyerCustomerSession,
    BuyerCustomerSessionResponse,
    BuyerEmailChangeRequest,
    BuyerEmailChangeRequestListResponse,
    BuyerEmailChangeRequestResponse,
    BuyerFlintWalletCardListResponse,
    BuyerFlintWalletStoreSetup,
    BuyerFlintWalletStoreSetupResponse,
    BuyerFulfillment,
    BuyerFulfillmentEvent,
    BuyerFulfillmentEventListResponse,
    BuyerFulfillmentListResponse,
    BuyerFulfillmentResponse,
    BuyerGiftCard
} from '../declarations/types-2.js';
import type {
    BuyerGiftCardListResponse,
    BuyerGiftCardResponse,
    BuyerGiftCardTransaction,
    BuyerGiftCardTransactionListResponse,
    BuyerInvoice,
    BuyerInvoiceListResponse,
    BuyerInvoiceResponse,
    BuyerLicenseKey,
    BuyerLicenseKeyActivation,
    BuyerLicenseKeyActivationListResponse,
    BuyerLicenseKeyActivationResponse,
    BuyerLicenseKeyListResponse,
    BuyerLicenseKeyResponse,
    BuyerLoyaltyAccount,
    BuyerLoyaltyAccountListResponse,
    BuyerLoyaltyAccountResponse,
    BuyerLoyaltyProgram,
    BuyerLoyaltyProgramListResponse,
    BuyerLoyaltyReward,
    BuyerLoyaltyRewardListResponse,
    BuyerLoyaltyTransaction,
    BuyerLoyaltyTransactionListResponse,
    BuyerOrder,
    BuyerOrderListResponse,
    BuyerOrderResponse,
    BuyerPackage,
    BuyerPackageListResponse,
    BuyerPackageResponse,
    BuyerPaymentIntent,
    BuyerPaymentIntentListResponse,
    BuyerPaymentIntentResponse,
    BuyerPaymentMethod,
    BuyerPaymentMethodListResponse,
    BuyerPaymentMethodResponse,
    BuyerPaymentMethodWithSetup
} from '../declarations/types-3.js';
import type {
    BuyerPricePreview,
    BuyerPricePreviewResponse,
    BuyerRefund,
    BuyerRefundListResponse,
    BuyerRefundResponse,
    BuyerRememberedBuyer,
    BuyerRememberedBuyerListResponse,
    BuyerRememberedBuyerResponse,
    BuyerReturn,
    BuyerReturnListResponse,
    BuyerReturnPreview,
    BuyerReturnPreviewResponse,
    BuyerReturnResolution,
    BuyerReturnResolutionResponse,
    BuyerReturnResponse,
    BuyerSavePaymentMethodResponse,
    BuyerShipment,
    BuyerShipmentListResponse,
    BuyerShipmentResponse,
    BuyerSubscription,
    BuyerSubscriptionListResponse,
    BuyerSubscriptionPaymentRetry,
    BuyerSubscriptionPaymentRetryListResponse,
    BuyerSubscriptionPaymentRetryResponse,
    BuyerSubscriptionPlanChangeResult,
    BuyerSubscriptionPlanChangeResultResponse
} from '../declarations/types-4.js';
import type {
    BuyerSubscriptionPreviewResponse,
    BuyerSubscriptionQuantityChangeResult,
    BuyerSubscriptionQuantityChangeResultResponse,
    BuyerSubscriptionRenewalResult,
    BuyerSubscriptionRenewalResultResponse,
    BuyerSubscriptionResponse,
    BuyerTicket,
    BuyerTicketListResponse
} from '../declarations/types-5.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    CustomerAddress,
    CustomerAddressListResponse,
    CustomerAddressResponse,
    CustomerEmailPreferences,
    CustomerEmailPreferencesResponse
} from '../declarations/types-18.js';
import type {
    MeCancelReturnParams,
    MeCancelSubscriptionParams,
    MeChangeSubscriptionPlanParams,
    MeChangeSubscriptionQuantityParams,
    MeConfirmEmailChangeRequestParams,
    MeCreateAddressParams,
    MeCreateCheckoutSessionParams,
    MeCreateDeletionRequestParams,
    MeCreateEmailChangeRequestParams,
    MeCreateFlintWalletStoreSetupParams,
    MeCreateLoyaltyAccountParams,
    MeCreatePaymentMethodParams,
    MeCreatePricePreviewParams,
    MeCreateReturnParams,
    MeCreateReturnPreviewParams,
    MeCreateSubscriptionPaymentRetryParams,
    MeCreateSubscriptionPreviewParams,
    MeDeleteAddressParams
} from '../declarations/types-45.js';
import type {
    MeDeleteLoyaltyAccountParams,
    MeDeletePaymentMethodParams,
    MeGetAddressParams,
    MeGetCreditNotePDFParams,
    MeGetCreditNotePDFResponse,
    MeGetCreditNoteParams,
    MeGetDeletionRequestParams,
    MeGetEmailChangeRequestParams,
    MeGetEmailPreferencesParams,
    MeGetFulfillmentParams,
    MeGetGiftCardParams,
    MeGetInvoicePDFParams,
    MeGetInvoicePDFResponse,
    MeGetInvoiceParams,
    MeGetOrderParams,
    MeGetOrderReceiptPDFParams,
    MeGetOrderReceiptPDFResponse,
    MeGetPackageParams,
    MeGetParams,
    MeGetPaymentIntentParams,
    MeGetPaymentMethodParams,
    MeGetRefundParams,
    MeGetReturnParams,
    MeGetReturnResolutionParams,
    MeGetShipmentParams,
    MeGetSubscriptionParams,
    MeGetSubscriptionPaymentRetryParams,
    MeListAddressesParams,
    MeListCreditNotesParams,
    MeListDeletionRequestsParams,
    MeListEmailChangeRequestsParams,
    MeListFlintWalletCardsParams,
    MeListFulfillmentEventsParams,
    MeListFulfillmentsParams,
    MeListGiftCardTransactionsParams,
    MeListGiftCardsParams,
    MeListInvoicesParams,
    MeListLicenseKeyActivationsParams,
    MeListLicenseKeysParams,
    MeListLoyaltyAccountsParams,
    MeListLoyaltyProgramsParams,
    MeListLoyaltyRewardsParams,
    MeListLoyaltyTransactionsParams,
    MeListOrderActivitiesParams,
    MeListOrdersParams,
    MeListPackagesParams,
    MeListPaymentIntentsParams,
    MeListPaymentMethodsParams,
    MeListRefundsParams,
    MeListRememberedBuyersParams,
    MeListReturnsParams,
    MeListShipmentsParams,
    MeListSubscriptionPaymentRetriesParams,
    MeListSubscriptionsParams,
    MeListTicketsParams,
    MePauseSubscriptionParams,
    MeReleaseLicenseKeyActivationParams,
    MeRemoveGiftCardParams,
    MeRenewSubscriptionParams,
    MeResendLicenseKeyParams,
    MeResumeSubscriptionParams,
    MeRevokeRememberedBuyerParams,
    MeRevokeSessionParams,
    MeSaveGiftCardParams
} from '../declarations/types-46.js';
import type {
    MeSendOrderReceiptParams,
    MeSkipSubscriptionCycleParams,
    MeUpdateAddressParams,
    MeUpdateEmailPreferencesParams,
    MeUpdateParams,
    MeUpdateSubscriptionLineItemParams,
    MeUpdateSubscriptionParams,
    Merchant,
    MerchantAccountSession,
    MerchantAccountSessionClientSession,
    MerchantAccountSessionCreateRequest,
    MerchantAccountSessionCreateRequestInput,
    MerchantAccountSessionEffectivePolicy,
    MerchantAccountSessionRefreshRequest,
    MerchantAccountSessionRefreshRequestInput,
    MerchantAccountSessionResponse,
    MerchantAccountSessionStripe,
    MerchantAccountSessionStripeCollectionOptions,
    MerchantAccountSessionStripeComponent,
    MerchantAccountSessionStripeRequirements,
    MerchantAccountSessionsCreateParams,
    MerchantAccountSessionsRefreshParams,
    MerchantBillingBalance,
    MerchantBillingBalanceListResponse,
    MerchantBillingBalanceResponse,
    MerchantBillingBalancesGetParams,
    MerchantBillingBalancesListParams,
    MerchantBillingEntriesListParams,
    MerchantBillingEntry,
    MerchantBillingEntryListResponse,
    MerchantBillingInvoice,
    MerchantBillingInvoiceLineItem,
    MerchantBillingInvoiceLineItemPreviousAttributes,
    MerchantBillingInvoiceListResponse,
    MerchantBillingInvoiceResponse,
    MerchantBillingInvoicesGetParams,
    MerchantBillingInvoicesListParams,
    MerchantGetParams,
    MerchantReadiness,
    MerchantReadinessPreviousAttributes,
    MerchantReadinessUpdatedInstalledMerchantsEvent,
    MerchantReadinessUpdatedMerchantEvent,
    MerchantResponse,
    MerchantSignup,
    MerchantSignupListResponse,
    MerchantSignupOwner,
    MerchantSignupOwnerRequestInput,
    MerchantSignupPermission,
    MerchantSignupResponse,
    MerchantSignupTerms,
    MerchantSignupTermsAcceptance,
    MerchantSignupTermsAcceptanceRequest,
    MerchantSignupTermsAcceptanceRequestInput,
    MerchantSignupVersionRequestInput,
    MerchantSignupWithAuthorizationCodes,
    MerchantSignupWithAuthorizationCodesResponse,
    MerchantSignupsCancelParams,
    MerchantSignupsCreateParams,
    MerchantSignupsGetParams,
    MerchantSignupsListParams
} from '../declarations/types-47.js';
import type {
    MerchantSignupsResendCodeParams,
    MerchantSignupsRotateAuthorizationCodesParams,
    MerchantSignupsVerifyParams,
    MerchantSimulateParams,
    MerchantUpdateParams,
    MerchantUpdatedInstalledMerchantsEvent,
    MerchantUpdatedMerchantEvent,
    MerchantWebhookEnvelope,
    MetadataMap,
    MetadataPatchRequest,
    MetadataPatchRequestInput,
    MetadataRequestInput
} from '../declarations/types-48.js';
import type { OrderActivity, OrderActivityListResponse } from '../declarations/types-50.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type {
    SubscriptionPlanChangePreview,
    SubscriptionPreview,
    SubscriptionQuantityChangePreview,
    SubscriptionRenewalPreview
} from '../declarations/types-78.js';
import type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-87.js';
export { SdkError, errors, Model, EventStream, ExactNumber, serialize, parseExact, redact } from '../runtime.js';
export type {
    Result,
    ResponseInfo,
    WithResponseInfo,
    DiagnosticEvent,
    InputValue,
    CredentialProvider,
    ServerSentEvent,
    SdkErrorCode,
    SdkErrorDetails,
    WorkloadIdentityOptions,
    WorkloadIdentitySource
} from '../runtime.js';
export type {
    MeCancelReturnParams,
    MeCancelSubscriptionParams,
    MeChangeSubscriptionPlanParams,
    MeChangeSubscriptionQuantityParams,
    MeConfirmEmailChangeRequestParams,
    MeCreateAddressParams,
    MeCreateCheckoutSessionParams,
    MeCreateDeletionRequestParams,
    MeCreateEmailChangeRequestParams,
    MeCreateFlintWalletStoreSetupParams,
    MeCreateLoyaltyAccountParams,
    MeCreatePaymentMethodParams,
    MeCreatePricePreviewParams,
    MeCreateReturnParams,
    MeCreateReturnPreviewParams,
    MeCreateSubscriptionPaymentRetryParams,
    MeCreateSubscriptionPreviewParams,
    MeDeleteAddressParams,
    MarketingConsent,
    LoyaltyTransactionEarning,
    MarketingConsentWithdrawalRequestInput
} from '../declarations/types-45.js';
export type { RequestOptions, RenewSubscriptionRequestInput } from '../declarations/types-67.js';
export type {
    BuyerReturn,
    BuyerReturnResponse,
    BuyerSubscription,
    BuyerSubscriptionPlanChangeResult,
    BuyerSubscriptionPlanChangeResultResponse,
    BuyerSavePaymentMethodResponse,
    BuyerPricePreview,
    BuyerPricePreviewResponse,
    BuyerReturnPreview,
    BuyerReturnPreviewResponse,
    BuyerSubscriptionPaymentRetry,
    BuyerSubscriptionPaymentRetryResponse,
    BuyerRefund,
    BuyerRefundResponse,
    BuyerReturnResolution,
    BuyerReturnResolutionResponse,
    BuyerShipment,
    BuyerShipmentResponse,
    BuyerRefundListResponse,
    BuyerRememberedBuyerListResponse,
    BuyerReturnListResponse,
    BuyerShipmentListResponse,
    BuyerSubscriptionPaymentRetryListResponse,
    BuyerSubscriptionListResponse,
    BuyerRememberedBuyer,
    BuyerRememberedBuyerResponse,
    BuyerRetryPaymentActionOptions,
    BuyerReturnCompletionBlocker,
    BuyerReturnHandoffRequirement,
    BuyerReturnHandoffDestination,
    BuyerReturnLineItem,
    BuyerReturnLineItemEligibility,
    BuyerReturnLineItemModifier,
    BuyerSubscriptionCancellationDetails,
    BuyerSubscriptionInventoryWait,
    BuyerSubscriptionLineItem,
    BuyerSubscriptionPlanChangeOption,
    BuyerSubscriptionPlanLineItem,
    BuyerSubscriptionPlanLineItemBundle,
    BuyerSubscriptionPlanLineItemCustom,
    BuyerSelectableOrderPaymentIntent,
    BuyerSetupCollection,
    BuyerSetupCollectionStripe,
    BuyerPricePreviewLine,
    BuyerReturnReplacementLineItemRequestInput,
    BuyerReturnReplacementLineItemInputVariantInput,
    BuyerReturnReplacementLineItemInputBundleInput,
    BuyerReturnEligibilityPreview,
    BuyerReturnEligibilityPreviewLineItem,
    BuyerReturnPolicyEvaluation,
    BuyerReturnPolicyEvaluationLineItem,
    BuyerReturnRefundEstimate,
    BuyerReturnResolutionPreview,
    BuyerReturnResolutionAdjustment,
    BuyerReturnPreviewEligibility,
    BuyerReturnPreviewResolution,
    BuyerReturnResolutionExecutionBlocker
} from '../declarations/types-4.js';
export type {
    BuyerSubscriptionResponse,
    BuyerSubscriptionQuantityChangeResult,
    BuyerSubscriptionQuantityChangeResultResponse,
    BuyerSubscriptionPreviewResponse,
    BuyerTicketListResponse,
    BuyerTicket,
    BuyerSubscriptionRenewalResult,
    BuyerSubscriptionRenewalResultResponse,
    CancelMeSubscriptionRequestInput,
    BuyerSubscriptionPlanLineItemVariant,
    BuyerSubscriptionScheduledPlanChange,
    BuyerSubscriptionServiceLocation,
    BuyerTip,
    BuyerTicketEvent,
    CapabilityReadiness,
    CapabilityReadinessPreviousAttributes
} from '../declarations/types-5.js';
export type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type {
    BuyerEmailChangeRequest,
    BuyerEmailChangeRequestResponse,
    BuyerCheckoutSessionLaunch,
    BuyerCheckoutSessionLaunchResponse,
    BuyerCustomerDeletionRequest,
    BuyerCustomerDeletionRequestResponse,
    BuyerFlintWalletStoreSetup,
    BuyerFlintWalletStoreSetupResponse,
    BuyerCustomer,
    BuyerCustomerResponse,
    BuyerCreditNote,
    BuyerCreditNoteResponse,
    BuyerFulfillment,
    BuyerFulfillmentResponse,
    BuyerGiftCard,
    BuyerCreditNoteListResponse,
    BuyerCustomerDeletionRequestListResponse,
    BuyerEmailChangeRequestListResponse,
    BuyerFlintWalletCardListResponse,
    BuyerFulfillmentEventListResponse,
    BuyerFulfillmentEvent,
    BuyerFulfillmentListResponse,
    BuyerCustomerSession,
    BuyerCustomerSessionResponse,
    BuyerCancelReturnRequestInput,
    BuyerAction,
    BuyerCancelActionOptions,
    BuyerCancelRetentionOffer,
    BuyerExpandedSubscriptionPlanSummary,
    BuyerErrorRemediation,
    BuyerCheckoutProblemResource,
    BuyerCreateReturnRequestInput,
    BuyerCreateReturnPreviewRequestInput,
    BuyerCreateReturnResolutionPreviewRequestInput,
    BuyerCreateReturnPreviewRequestEligibilityInput,
    BuyerCreateReturnPreviewRequestResolutionInput,
    BuyerDigitalFulfillmentDetails,
    BuyerFulfillmentLineItem,
    BuyerDeliveryFulfillmentDetails,
    BuyerFulfillmentOutcome,
    BuyerExpandedPackageSummary,
    BuyerExpandedShipmentSummary,
    BuyerExpandedOrderSummary,
    BuyerExpandedPaymentIntentSummary,
    BuyerFlintWalletCard
} from '../declarations/types-2.js';
export type {
    CustomerAddress,
    CustomerAddressResponse,
    CustomerEmailPreferences,
    CustomerEmailPreferencesResponse,
    CustomerAddressListResponse,
    CustomerTaxExemptionCoverage,
    CustomerTaxExemptionCoverageAllStates,
    CustomerTaxExemptionCoverageStates
} from '../declarations/types-18.js';
export type {
    BuyerLoyaltyAccount,
    BuyerLoyaltyAccountResponse,
    BuyerPaymentMethodWithSetup,
    BuyerPaymentMethod,
    BuyerPaymentMethodResponse,
    BuyerGiftCardResponse,
    BuyerInvoice,
    BuyerInvoiceResponse,
    BuyerOrder,
    BuyerOrderResponse,
    BuyerPackage,
    BuyerPackageResponse,
    BuyerPaymentIntent,
    BuyerPaymentIntentResponse,
    BuyerGiftCardListResponse,
    BuyerGiftCardTransactionListResponse,
    BuyerGiftCardTransaction,
    BuyerInvoiceListResponse,
    BuyerLicenseKeyActivationListResponse,
    BuyerLicenseKeyActivation,
    BuyerLicenseKeyListResponse,
    BuyerLicenseKey,
    BuyerLoyaltyAccountListResponse,
    BuyerLoyaltyProgramListResponse,
    BuyerLoyaltyProgram,
    BuyerLoyaltyRewardListResponse,
    BuyerLoyaltyReward,
    BuyerLoyaltyTransactionListResponse,
    BuyerLoyaltyTransaction,
    BuyerOrderListResponse,
    BuyerPackageListResponse,
    BuyerPaymentIntentListResponse,
    BuyerPaymentMethodListResponse,
    BuyerLicenseKeyActivationResponse,
    BuyerLicenseKeyResponse,
    BuyerPauseActionOptions,
    BuyerPayBalanceActionOptions,
    BuyerOrderLineItemModifier,
    BuyerOrderPaymentAttempt,
    BuyerPaymentErrorSummary,
    BuyerPaymentAttemptPaymentIntent,
    BuyerInstructionsConfig,
    BuyerPaymentCollection,
    BuyerPaymentCollectionStripe,
    BuyerPaymentCollectionStripeElements,
    BuyerInvoicePaymentAttempt,
    BuyerInvoiceLateFee,
    BuyerInvoiceSnapshot,
    BuyerOrderTaxExemption,
    BuyerOrderCharge,
    BuyerOrderLineItem,
    BuyerOrderTax,
    BuyerOrderTaxLocation,
    BuyerPackageItem,
    BuyerPaymentRefund,
    BuyerLoyaltyEarningRule,
    BuyerLoyaltySpendEarningRule,
    BuyerLoyaltyOrderEarningRule,
    BuyerLoyaltyItemEarningRule
} from '../declarations/types-3.js';
export type {
    SubscriptionPreview,
    SubscriptionRenewalPreview,
    SubscriptionPlanChangePreview,
    SubscriptionQuantityChangePreview,
    SubscriptionPlanSwapVariant,
    SubscriptionPromotion,
    SubscriptionQuantityChangeLineItemRequestInput,
    SubscriptionRenewalEstimateDiscount,
    SubscriptionRenewalEstimateLineItem,
    SubscriptionQuantityChangeLineItemRequest
} from '../declarations/types-78.js';
export type {
    MeDeleteLoyaltyAccountParams,
    MeDeletePaymentMethodParams,
    MeGetParams,
    MeGetAddressParams,
    MeGetCreditNoteParams,
    MeGetCreditNotePDFParams,
    MeGetCreditNotePDFResponse,
    MeGetDeletionRequestParams,
    MeGetEmailChangeRequestParams,
    MeGetEmailPreferencesParams,
    MeGetFulfillmentParams,
    MeGetGiftCardParams,
    MeGetInvoiceParams,
    MeGetInvoicePDFParams,
    MeGetInvoicePDFResponse,
    MeGetOrderParams,
    MeGetOrderReceiptPDFParams,
    MeGetOrderReceiptPDFResponse,
    MeGetPackageParams,
    MeGetPaymentIntentParams,
    MeGetPaymentMethodParams,
    MeGetRefundParams,
    MeGetReturnParams,
    MeGetReturnResolutionParams,
    MeGetShipmentParams,
    MeGetSubscriptionParams,
    MeGetSubscriptionPaymentRetryParams,
    MeListAddressesParams,
    MeListCreditNotesParams,
    MeListDeletionRequestsParams,
    MeListEmailChangeRequestsParams,
    MeListFlintWalletCardsParams,
    MeListFulfillmentEventsParams,
    MeListFulfillmentsParams,
    MeListGiftCardsParams,
    MeListGiftCardTransactionsParams,
    MeListInvoicesParams,
    MeListLicenseKeyActivationsParams,
    MeListLicenseKeysParams,
    MeListLoyaltyAccountsParams,
    MeListLoyaltyProgramsParams,
    MeListLoyaltyRewardsParams,
    MeListLoyaltyTransactionsParams,
    MeListOrderActivitiesParams,
    MeListOrdersParams,
    MeListPackagesParams,
    MeListPaymentIntentsParams,
    MeListPaymentMethodsParams,
    MeListRefundsParams,
    MeListRememberedBuyersParams,
    MeListReturnsParams,
    MeListShipmentsParams,
    MeListSubscriptionPaymentRetriesParams,
    MeListSubscriptionsParams,
    MeListTicketsParams,
    MePauseSubscriptionParams,
    MeReleaseLicenseKeyActivationParams,
    MeRemoveGiftCardParams,
    MeRenewSubscriptionParams,
    MeResendLicenseKeyParams,
    MeResumeSubscriptionParams,
    MeRevokeRememberedBuyerParams,
    MeRevokeSessionParams,
    MeSaveGiftCardParams
} from '../declarations/types-46.js';
export type {
    OrderActivityListResponse,
    OrderActivity,
    OrderCharge,
    OrderCalculatedChargeTax,
    OrderAuthorizationAmounts,
    OrderDeliverySummary,
    OrderDeliveryDestination,
    OrderDeliveryDestinationRecipient,
    OrderDiscount,
    OrderCalculatedLineItemTax
} from '../declarations/types-50.js';
export type {
    MeSendOrderReceiptParams,
    MeSkipSubscriptionCycleParams,
    MeUpdateParams,
    MeUpdateAddressParams,
    MeUpdateEmailPreferencesParams,
    MeUpdateSubscriptionParams,
    MeUpdateSubscriptionLineItemParams,
    Merchant,
    MerchantAccountSession,
    MerchantAccountSessionClientSession,
    MerchantAccountSessionCreateRequest,
    MerchantAccountSessionCreateRequestInput,
    MerchantAccountSessionEffectivePolicy,
    MerchantAccountSessionRefreshRequest,
    MerchantAccountSessionRefreshRequestInput,
    MerchantAccountSessionResponse,
    MerchantAccountSessionStripe,
    MerchantAccountSessionStripeCollectionOptions,
    MerchantAccountSessionStripeComponent,
    MerchantAccountSessionStripeRequirements,
    MerchantBillingBalance,
    MerchantBillingBalanceListResponse,
    MerchantBillingBalanceResponse,
    MerchantBillingEntry,
    MerchantBillingEntryListResponse,
    MerchantBillingInvoice,
    MerchantBillingInvoiceLineItem,
    MerchantBillingInvoiceLineItemPreviousAttributes,
    MerchantBillingInvoiceListResponse,
    MerchantBillingInvoiceResponse,
    MerchantReadiness,
    MerchantReadinessPreviousAttributes,
    MerchantReadinessUpdatedInstalledMerchantsEvent,
    MerchantReadinessUpdatedMerchantEvent,
    MerchantResponse,
    MerchantSignup,
    MerchantSignupListResponse,
    MerchantSignupOwner,
    MerchantSignupOwnerRequestInput,
    MerchantSignupPermission,
    MerchantSignupResponse,
    MerchantSignupTerms,
    MerchantSignupTermsAcceptance,
    MerchantSignupTermsAcceptanceRequest,
    MerchantSignupTermsAcceptanceRequestInput,
    MerchantSignupVersionRequestInput,
    MerchantSignupWithAuthorizationCodes,
    MerchantSignupWithAuthorizationCodesResponse,
    MerchantSignupsCancelParams,
    MerchantAccountSessionsCreateParams,
    MerchantSignupsCreateParams,
    MerchantGetParams,
    MerchantBillingBalancesGetParams,
    MerchantBillingInvoicesGetParams,
    MerchantSignupsGetParams,
    MerchantBillingBalancesListParams,
    MerchantBillingEntriesListParams,
    MerchantBillingInvoicesListParams,
    MerchantSignupsListParams,
    MerchantAccountSessionsRefreshParams
} from '../declarations/types-47.js';
export type {
    MerchantUpdatedInstalledMerchantsEvent,
    MerchantUpdatedMerchantEvent,
    MerchantWebhookEnvelope,
    MetadataMap,
    MetadataPatchRequest,
    MetadataPatchRequestInput,
    MetadataRequestInput,
    MerchantSignupsResendCodeParams,
    MerchantSignupsRotateAuthorizationCodesParams,
    MerchantSimulateParams,
    MerchantUpdateParams,
    MerchantSignupsVerifyParams
} from '../declarations/types-48.js';
export type {
    ClientOptions,
    ConfirmEmailChangeRequestInput,
    CheckoutSubscriptionTerms,
    CheckoutSubscriptionPricePhase,
    CheckoutSubscriptionRecurringShipping,
    CheckoutTaxCalculation,
    CheckoutTheme,
    CheckoutTipConfig,
    CheckoutSessionsListCustomerVerificationsParams,
    ConfirmEmailChangeRequest,
    ConfigurationVersionRequestInput,
    ConfirmReturnResolutionRequestInput
} from '../declarations/types-8.js';
export type { AuthMode, BundleComponent, BundleComponentVariantSummary } from '../declarations/types-1.js';
export type {
    Credentials,
    CreditNoteLineItem,
    CreditNoteCorrectionRequest,
    CreditNoteCorrectionRequestQuantity,
    CreditNoteCorrectionRequestAmount
} from '../declarations/types-16.js';
export type {
    ReturnFinancialSummary,
    ReturnHandoffRequirementLineItem,
    ReturnLineItemDecisionProposal,
    ReturnLineItemValue,
    ReturnLineItemRequestInput,
    ReturnEligibilitySelectionRequestInput,
    ReturnEligibilityLineItemRequestModelInput,
    ReturnEligibilitySelectionAllRemainingFulfilledRequestInput,
    ReturnEligibilitySelectionLineItemsRequestInput,
    ReturnExchangeVariant,
    ReturnEligibilitySelection,
    ReturnEligibilityLineItemRequest,
    ReturnEligibilitySelectionAllRemainingFulfilled,
    ReturnEligibilitySelectionLineItems
} from '../declarations/types-69.js';
export type { MoneyValue, NextAction, MoneyValuePreviousAttributes } from '../declarations/types-49.js';
export type { Address, AddressRequestInput, AddressPreviousAttributes, AddressRequest } from '../declarations/types-0.js';
export type {
    SelectedProductOption,
    SaveMePaymentMethodRequestInput,
    ServiceFulfillmentDetails,
    SettlementAmounts,
    SaveMeGiftCardRequestInput,
    SaveMeGiftCardRequestCodeInput,
    SaveMeGiftCardRequestRecipientAccessInput
} from '../declarations/types-73.js';
export type { ReturnPolicyAdjustmentProposal, ReturnReasonSummary } from '../declarations/types-70.js';
export type {
    Image,
    ImageAttachment,
    ImageAttachmentPreviousAttributes,
    ImageRequestInput,
    ImageInputSourceURLInput,
    ImageInputFileInput
} from '../declarations/types-33.js';
export type { ResponseMeta, ResponseWarning, ResourceReference, ResourceVersionRequestInput, ReturnActor } from '../declarations/types-68.js';
export type {
    ReadinessMerchantAccountSession,
    QuantityPriceBreak,
    PurchasedGiftCard,
    ReadinessAction,
    ReadinessRequirements,
    ReadinessRequirementError,
    ReadinessAxis,
    ReadinessRecommendation,
    ReadinessActionPreviousAttributes,
    ReadinessMerchantAccountSessionPreviousAttributes,
    ReadinessRequirementsPreviousAttributes,
    ReadinessRequirementErrorPreviousAttributes,
    ReadinessAxisPreviousAttributes,
    ReadinessRecommendationPreviousAttributes
} from '../declarations/types-65.js';
export type {
    SubscriptionIntervalOption,
    SubscriptionEndAfterDate,
    SubscriptionGiftRecipient,
    SubscriptionPausedDeliveryHold,
    SubscriptionPaymentRetry
} from '../declarations/types-77.js';
export type {
    SubscriptionDelivery,
    SubscriptionDeliveryMethodSummary,
    SubscriptionDeliveryDestination,
    SubscriptionDeliveryHold,
    SubscriptionEndAfter,
    SubscriptionEndAfterCycles,
    SubscriptionDeliveryDestinationRequestInput,
    SubscriptionDeliveryDestinationInputCustomerAddressInput,
    SubscriptionDeliveryDestinationInputAddressInput,
    SubscriptionDeliveryRequestInput,
    SubscriptionDeliveryOption,
    SubscriptionChargeEstimate
} from '../declarations/types-76.js';
export type {
    SubscriptionAddressVerification,
    StripePaymentClientAction,
    StripeSetupIntentClientAction,
    StripeTerminalPaymentIntentClientAction,
    StripeClientSetup,
    StripeClientSetupStripe,
    StripeClientAuthority,
    SubscribedLine,
    SkipMeSubscriptionCycleRequestInput,
    SimulateMerchantRequestInput
} from '../declarations/types-75.js';
export type { DeliveryRecipientResource, DeliveryRecipientRequirement } from '../declarations/types-25.js';
export type {
    CategoryReference,
    ChangeMeSubscriptionPlanRequestInput,
    ChangeMeSubscriptionQuantityRequestInput,
    CheckoutBuyerContact,
    CheckoutBuyerFields,
    CheckoutCustomTextConfig,
    CheckoutCustomerPrefill,
    CheckoutDerivedDeliveryResource,
    CheckoutGiftCardChallenge,
    CardDetails
} from '../declarations/types-6.js';
export type { TextModifierRequest, TaxReverseCharge, TicketedEvent } from '../declarations/types-81.js';
export type {
    OrderLineItemTax,
    OrderLineItemModifier,
    OrderGiftCardSelection,
    OrderGiftCardEstimate,
    OrderGiftCardAllocation,
    OrderGiftCardSettlement,
    OrderLineItemFulfillmentQuantities,
    OrderLineItemFulfillmentRequirements,
    OrderLineItemFulfillmentComponent,
    OrderLineItemFulfillmentProfile
} from '../declarations/types-51.js';
export type {
    PromotionRecurrence,
    PromotionRecurrenceOnce,
    PromotionRecurrenceRepeating,
    PromotionRecurrenceForever,
    PromotionRuleGroup,
    PromotionRule,
    PromotionRuleValue,
    PromotionSchedule
} from '../declarations/types-64.js';
export type {
    SubscriptionUpcomingDeliveryHold,
    SubscriptionSwapPreviewRequestInput,
    TaxBreakdown,
    TaxBreakdownPercentage,
    TaxBreakdownFlatAmount,
    SubscriptionSwapPreviewRequest
} from '../declarations/types-79.js';
export type {
    PaymentAttemptGiftCardRedemption,
    PaymentClientAction,
    PaymentClientActionURL,
    PaymentClientActionStripe,
    PaymentErrorSummary,
    PaymentDisputeOutcome,
    PaymentFulfillmentHold,
    PaymentActivityActor
} from '../declarations/types-56.js';
export type {
    OrderPaymentAttemptPaymentMethodSave,
    OrderLineSubscriptionOfferSummary,
    OrderLineSubscriptionOfferDiscount,
    OrderLoyalty,
    OrderReturnCreditSettlement,
    OrderSettlementDetails,
    OrderSettlementAmounts
} from '../declarations/types-52.js';
export type {
    PendingPaymentAction,
    PendingPaymentActionSubject,
    PendingPaymentActionPaymentIntentSubject,
    PendingPaymentActionSetupPaymentSourceSubject,
    PaymentsAccount,
    PaymentsAccountPreviousAttributes
} from '../declarations/types-60.js';
export type { CreateCustomerAddressRequestInput, CreateEmailChangeRequestInput, CreateEmailChangeRequest } from '../declarations/types-10.js';
export type {
    CreateMeCheckoutSessionRequestInput,
    CreateMeCheckoutSessionReturnResolutionInput,
    CreateMeCheckoutSessionInvoiceInput,
    CreateMeLoyaltyAccountRequestInput,
    CreateMePricePreviewRequestInput,
    CreateMeSubscriptionPreviewRequestInput,
    CreateMeSubscriptionPreviewRequestDeliveryOptionsInput,
    CreateMeSubscriptionPreviewRequestNextRenewalInput,
    CreateMeSubscriptionPreviewRequestPlanChangeInput,
    CreateMeSubscriptionPreviewRequestQuantityChangeInput,
    CreateMerchantSignupRequestInput,
    CreateMeLoyaltyAccountRequest
} from '../declarations/types-12.js';
export type {
    CheckoutRedirectsRequestInput,
    CheckoutMarketingOptIn,
    CheckoutMerchantSupport,
    CheckoutOnAccountTerms,
    CheckoutPaymentMethodSave,
    CheckoutPaymentConfig,
    CheckoutPrefill,
    CheckoutPromotionConfig,
    CheckoutRedirects,
    CheckoutSessionTax
} from '../declarations/types-7.js';
export type {
    CustomField,
    CreditNoteTaxBreakdown,
    CreditNoteTaxBreakdownPercentage,
    CreditNoteTaxBreakdownFlatAmount
} from '../declarations/types-17.js';
export type {
    DeliveryQuoteChoiceGroupResource,
    DeliveryQuoteExecutionLegResource,
    DeliveryQuoteLineItemResource
} from '../declarations/types-24.js';
export type { DeliveryAddressAdvisoryResource, DeliveryArrivalEstimate, CustomerTaxID, DeferredPromotion } from '../declarations/types-19.js';
export type {
    DeliveryCandidateOutcomeResource,
    DeliveryCandidateOutcomeResourceAvailable,
    DeliveryCandidateOutcomeResourceUnavailable,
    DeliveryCandidateOutcomeResourceInputRequired,
    DeliveryCandidateOutcomeResourceCannotCalculate,
    DeliveryCandidateOutcomeResourceRequiresCheckoutContext,
    DeliveryEligibilityMismatch,
    DeliveryChargeTaxCalculationRequest
} from '../declarations/types-20.js';
export type {
    DeliveryInputRequirement,
    DeliveryInputConstraint,
    DeliveryLocationSummaryResource,
    DeliveryMerchantDiagnostic
} from '../declarations/types-21.js';
export type {
    DeliveryWindowRequest,
    DeliveryShipmentDetails,
    DeliverySelectionRecipientRequestInput,
    DeliverySelectionRecipientRequest
} from '../declarations/types-26.js';
export type { DeliveryOptionProjection, DeliveryPlan, DeliveryPickupDetails } from '../declarations/types-22.js';
export type { LegalSettings } from '../declarations/types-41.js';
export type {
    ErrorResourceReference,
    ErrorRemediation,
    DocumentTaxID,
    ExpandedCustomerSummary,
    DisputesAcceptParams
} from '../declarations/types-28.js';
export type {
    PaymentSourceCredentialStripePaymentMethodInput,
    PaymentSourceSummary,
    PaymentSourceAchDebitSummary,
    PaymentSourceCardSummary,
    PaymentSourceCardPresentDetails
} from '../declarations/types-59.js';
export type { PricePreviewLineRequestInput, PricePreviewSchedule, PricingAmounts, PricePreviewLineRequest } from '../declarations/types-62.js';
export type { CreateReturnEligibilityPreviewRequestInput } from '../declarations/types-14.js';
export type {
    ReturnResolutionLineItemRequestInput,
    ReturnResolutionLineItem,
    ReturnReplacementLineItem,
    ReturnResolutionLineItemRequest
} from '../declarations/types-71.js';
export type {
    RefundTenderEstimate,
    RefundTenderEstimatePaymentIntent,
    RefundTenderEstimateGiftCardRedemption,
    RefundLineItemAllocation,
    RefundLineItemAdjustmentRefund,
    RefundLineItemAdjustment,
    RefundAdjustmentReason,
    RefundLineItemAutomaticRefund,
    RefundLineItemModifierAllocation,
    RefundTaxBreakdownRefund,
    RefundTenderAllocation
} from '../declarations/types-66.js';
export type { PaymentMethodConsent } from '../declarations/types-58.js';
export type { TaxIdentity, TaxJurisdiction, TaxCurrencyConversion, TaxCalculationRequest, TaxComponentRequest } from '../declarations/types-80.js';
export type { FulfillmentChargeLink, FulfillmentRecipient } from '../declarations/types-29.js';
export type { PickupFulfillmentDetails, PlatformFeeCap } from '../declarations/types-61.js';
export type { ShipmentFulfillmentDetails } from '../declarations/types-74.js';
export type { InvoiceDocumentRow, InvoiceDiscount } from '../declarations/types-37.js';
export type { InvoiceLateFeePolicy, InvoiceLateFeePolicyFixed, InvoiceLateFeePolicyPercentage, InvoiceLineItem } from '../declarations/types-38.js';
export type {
    InvoicePaymentOptionCostComparison,
    InvoicePaymentTermsSnapshot,
    InvoicePaymentTermCalculation,
    InvoicePaymentTermCalculationOnReceipt,
    InvoicePaymentTermCalculationNetDays,
    InvoicePaymentTermCalculationDaysAfterMonthEnd,
    InvoicePaymentTermCalculationDayOfMonth,
    InvoicePaymentTermCalculationDayOfNextMonth
} from '../declarations/types-39.js';
export type {
    InvoiceScheduleEntry,
    InvoiceScheduleAmountSpecification,
    InvoiceScheduleAmountSpecificationFixed,
    InvoiceScheduleAmountSpecificationPercentage,
    InvoiceScheduleAmountSpecificationRemainingBalance,
    InvoiceScheduleDue,
    InvoiceScheduleDueAtIssue,
    InvoiceScheduleDueDate,
    InvoiceScheduleDueInvoiceDueDate,
    InvoiceSettlementAmounts,
    InvoiceTip
} from '../declarations/types-40.js';
export type { GiftCardPurchaseSnapshot, GiftCardPurchaseRecipient } from '../declarations/types-32.js';
export type { GiftCardProductConfiguration } from '../declarations/types-31.js';
export type { GiftCardCustomAmountBounds } from '../declarations/types-30.js';
export type { LineItemInventorySnapshot, LineItemInventoryDemand, LicenseKeyVersionRequestInput } from '../declarations/types-42.js';
export type { Dimensions, DisputeResponseSessionStripeAccountSession } from '../declarations/types-27.js';
export type { Weight, WebhookMerchant } from '../declarations/types-86.js';
export type {
    LoyaltyPointsName,
    LoyaltyRewardDiscount,
    LoyaltyRewardApplicationMethod,
    LoyaltyRewardPercentOffMethod,
    LoyaltyRewardAmountOffMethod,
    LoyaltyRewardBuyXGetYMethod
} from '../declarations/types-44.js';
export type {
    TipPaymentIntentAllocation,
    TipValueSettlementAllocation,
    UpdateCustomerAddressRequestInput,
    UpdateCustomerEmailPreferencesRequestInput,
    UpdateCustomerEmailPreferencesRequest
} from '../declarations/types-82.js';
export type { LoyaltyEnrollmentEarningRule } from '../declarations/types-43.js';
export type { PauseSubscriptionRequestInput, PartnerWebhookEnvelope, PauseSubscriptionRequest } from '../declarations/types-55.js';
export type {
    UpdateMeRequestInput,
    UpdateMeSubscriptionRequestInput,
    UpdateMeSubscriptionLineItemRequestInput,
    UpdateMerchantRequestInput,
    UpdateMeSubscriptionLineItemRequest
} from '../declarations/types-83.js';
export type { WebhookEventSource, VerifyMerchantSignupRequestInput } from '../declarations/types-85.js';
export {
    makeAddressRequest,
    makeBuyerCancelReturnRequest,
    makeBuyerCreateReturnPreviewRequest,
    makeBuyerCreateReturnPreviewRequestEligibility,
    makeBuyerCreateReturnPreviewRequestResolution,
    makeBuyerCreateReturnRequest,
    makeBuyerCreateReturnResolutionPreviewRequest,
    makeBuyerReturnReplacementLineItemInputBundle,
    makeBuyerReturnReplacementLineItemInputVariant,
    makeBuyerReturnReplacementLineItemRequest,
    makeCancelMeSubscriptionRequest
} from '../declarations/types-87.js';
export {
    makeChangeMeSubscriptionPlanRequest,
    makeChangeMeSubscriptionQuantityRequest,
    makeCheckoutMarketingOptIn,
    makeCheckoutRedirectsRequest,
    makeConfigurationVersionRequest,
    makeConfirmEmailChangeRequest,
    makeConfirmReturnResolutionRequest
} from '../declarations/types-88.js';
export { makeCreateCustomerAddressRequest, makeCreateEmailChangeRequest } from '../declarations/types-89.js';
export {
    makeCreateMeCheckoutSessionInvoice,
    makeCreateMeCheckoutSessionRequest,
    makeCreateMeCheckoutSessionReturnResolution,
    makeCreateMeLoyaltyAccountRequest,
    makeCreateMePricePreviewRequest,
    makeCreateMerchantSignupRequest,
    makeCreateMeSubscriptionPreviewRequest,
    makeCreateMeSubscriptionPreviewRequestDeliveryOptions,
    makeCreateMeSubscriptionPreviewRequestNextRenewal,
    makeCreateMeSubscriptionPreviewRequestPlanChange,
    makeCreateMeSubscriptionPreviewRequestQuantityChange
} from '../declarations/types-90.js';
export { makeCreateReturnEligibilityPreviewRequest } from '../declarations/types-91.js';
export { makeDeliverySelectionRecipientRequest, makeDeliveryWindowRequest } from '../declarations/types-93.js';
export { makeImageInputFile, makeImageInputSourceURL, makeImageRequest } from '../declarations/types-94.js';
export { makeLicenseKeyVersionRequest } from '../declarations/types-95.js';
export {
    makeMarketingConsentWithdrawalRequest,
    makeMerchantAccountSessionCreateRequest,
    makeMerchantAccountSessionRefreshRequest,
    makeMerchantSignupOwnerRequest,
    makeMerchantSignupTermsAcceptanceRequest,
    makeMerchantSignupVersionRequest,
    makeMetadataPatchRequest,
    makeMetadataRequest,
    makeMoneyValue
} from '../declarations/types-96.js';
export { makePauseSubscriptionRequest } from '../declarations/types-97.js';
export { makePaymentSourceCredentialStripePaymentMethod, makePricePreviewLineRequest } from '../declarations/types-98.js';
export {
    makeRenewSubscriptionRequest,
    makeResourceVersionRequest,
    makeReturnEligibilityLineItemRequestModel,
    makeReturnEligibilitySelectionAllRemainingFulfilledRequest,
    makeReturnEligibilitySelectionLineItemsRequest,
    makeReturnEligibilitySelectionRequest,
    makeReturnLineItemRequest,
    makeReturnResolutionLineItemRequest
} from '../declarations/types-99.js';
export {
    makeSaveMeGiftCardRequest,
    makeSaveMeGiftCardRequestCode,
    makeSaveMeGiftCardRequestRecipientAccess,
    makeSaveMePaymentMethodRequest,
    makeSimulateMerchantRequest,
    makeSkipMeSubscriptionCycleRequest,
    makeSubscriptionDeliveryDestinationInputAddress,
    makeSubscriptionDeliveryDestinationInputCustomerAddress,
    makeSubscriptionDeliveryDestinationRequest
} from '../declarations/types-100.js';
export {
    makeSubscriptionDeliveryRequest,
    makeSubscriptionQuantityChangeLineItemRequest,
    makeSubscriptionSwapPreviewRequest,
    makeTextModifierRequest,
    makeUpdateCustomerAddressRequest,
    makeUpdateCustomerEmailPreferencesRequest
} from '../declarations/types-101.js';
export {
    makeUpdateMerchantRequest,
    makeUpdateMeRequest,
    makeUpdateMeSubscriptionLineItemRequest,
    makeUpdateMeSubscriptionRequest
} from '../declarations/types-102.js';
export { makeVerifyMerchantSignupRequest } from '../declarations/types-103.js';
export interface MeResource {
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Cancel a Return before any merchandise or value work commits. Cancellation is
 * refused once a receipt, inspection, disposition, or resolution exists. A closed store is
 * read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason terminal_status.
 * Receipts and order history remain readable.
 *
 * `POST /v1/me/returns/{return_id}/cancel`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#cancelMeReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.cancelReturn("ret_01KEZF7C00PG93650ZKVQNGF7X", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    cancelReturn(return_id: InputValue<string>, params?: MeCancelReturnParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerReturn, BuyerReturnResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Cancels a subscription and records who asked, why, and when in
 * cancellation_details. With cancel_immediately: true it ends now. Otherwise, trialing ends at
 * trial_end_at, active at current_period_end_at (or now when a renewal delivery hold has expired),
 * and past_due at next_retry_at instead of that retry. Scheduled, incomplete, paused, and past_due
 * without next_retry_at require cancel_immediately: true or fail with `ACTION_NOT_ALLOWED` and
 * reason `period_end_unavailable`. Paid deliveries extend a scheduled cancellation to the last
 * paid delivery when it is later. A merchant can cancel immediately without an automatic refund. A
 * buyer cannot cancel immediately while prepaid deliveries remain and period-end cancellation is
 * available; the refusal reason is `prepaid_deliveries_remaining`. Read scheduled_cancel_at for
 * the scheduled end time. A buyer's cancellation follows the store's
 * customer_account.buyer_capabilities. Send expected_version to reject a concurrent change. A
 * closed store is read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason
 * terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/subscriptions/{subscription_id}/cancel`
 * @param subscription_id Flint subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#cancelMeSubscription
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.cancelSubscription("sub_01KEZF7C00BVRE8YDBXQB74BBM", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    cancelSubscription(subscription_id: InputValue<string>, params?: MeCancelSubscriptionParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerSubscription, BuyerSubscriptionResponse>>;
    /**
 * Changes to a plan in the subscription's plan_change_options. Flint uses that option's
 * billing_starts: now charges a new period with credit for unused paid item time and changes the
 * plan only when payment succeeds; prorated_now charges the difference for the rest of the current
 * period, keeps the period and anchor, and requires an unchanged interval; next_renewal changes
 * the plan immediately without charging and keeps the current period and next billing date. Omit
 * the interval pair to keep the current interval when the target plan offers it, otherwise use the
 * target default. Requires a full buyer session and Idempotency-Key. Send expected_version to
 * reject a concurrent change. Retry with the same key to recover the same result. Returns 200
 * including on decline, with the unchanged subscription, a closed unpaid order, and a failed
 * order_payment_attempt. Inspect order_payment_attempt.last_payment_error before trying again. The
 * order and order_payment_attempt are null when billing starts at the next renewal. If card
 * payment protection stops the charge and the order closes unpaid, Flint records 409
 * ACTION_NOT_ALLOWED with reason payment_not_started. Wait until details[0].resets_at when present
 * before sending a new request. When the store cannot accept payments, a new payment fails with
 * 409 MERCHANT_NOT_READY and reason processing_restricted for a restricted store or
 * payment_account_disconnected for a disconnected payments account. Changes billed at a future
 * renewal remain available. A closed store is read-only: commerce changes fail with 409
 * ACTION_NOT_ALLOWED and reason terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/subscriptions/{subscription_id}/change-plan`
 * @param subscription_id Subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#changeMeSubscriptionPlan
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.changeSubscriptionPlan("sub_01KEZF7C00BVRE8YDBXQB74BBM", {billing_interval: "monthly",
 * billing_interval_count: 1, expected_version: 1, subscription_plan_id:
 * "plan_01KEZF7C00H4XP3KVYSYYWA181"}, { idempotencyKey: idempotencyKey })
 */
    changeSubscriptionPlan(subscription_id: InputValue<string>, params: MeChangeSubscriptionPlanParams, options: _SdkRequiredIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerSubscriptionPlanChangeResult, BuyerSubscriptionPlanChangeResultResponse>>;
    /**
 * Changes the frozen adjustable subscription line within its min_quantity and max_quantity.
 * Requires a full buyer session and Idempotency-Key. period_end schedules quantities for the next
 * billing boundary using scheduled_plan_change; PATCH scheduled_plan_change to null to cancel.
 * prorated_now charges the difference now for an eligible digital line and keeps the period and
 * billing anchor. Physical quantities require period_end. Refuses with plan_change_scheduled while
 * another change is pending. Retry with the same key to recover the original result. Returns 200
 * on decline with unchanged subscription; inspect order_payment_attempt.last_payment_error. The
 * order and order_payment_attempt are null for period_end or zero net charge. Send
 * expected_version to reject concurrent changes. If card payment protection stops the charge and
 * the order closes unpaid, Flint records 409 ACTION_NOT_ALLOWED with reason payment_not_started.
 * Wait until details[0].resets_at when present before sending a new request. When the store cannot
 * accept payments, a new payment fails with 409 MERCHANT_NOT_READY and reason
 * processing_restricted for a restricted store or payment_account_disconnected for a disconnected
 * payments account. Changes billed at a future renewal remain available. A closed store is
 * read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason terminal_status.
 * Receipts and order history remain readable.
 *
 * `POST /v1/me/subscriptions/{subscription_id}/change-quantity`
 * @param subscription_id Subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#changeMeSubscriptionQuantity
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.changeSubscriptionQuantity("sub_01KEZF7C00BVRE8YDBXQB74BBM", {billing_starts:
 * "period_end", expected_version: 1, line_items: [{quantity: 2, subscription_line_item_id:
 * "sli_01KEZF7C00VQ081BX7W2T96R71"}]}, { idempotencyKey: idempotencyKey })
 */
    changeSubscriptionQuantity(subscription_id: InputValue<string>, params: MeChangeSubscriptionQuantityParams, options: _SdkRequiredIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerSubscriptionQuantityChangeResult, BuyerSubscriptionQuantityChangeResultResponse>>;
    /**
 * Confirms possession of the current and new email addresses, then atomically updates the customer
 * account in the selected merchant environment. Omit current_email_code only when
 * current_email_confirmation_required is false. A successful confirmation ends the buyer's access
 * to this store on all devices. It revokes the customer's sessions and buyer access grants at this
 * store, including the session that made this request. The buyer stays signed in to Flint and
 * their other stores. Cards saved with Flint stay at the previous email unless a customer session
 * that can access them sends move_flint_wallet: true. Those sessions receive flint_wallet_outcome
 * when the previous email had saved cards. Sign the buyer in again with the new email.
 *
 * `POST /v1/me/email-change-requests/{email_change_request_id}/confirm`
 * @param email_change_request_id Flint email change request ID. Must be a valid ID with prefix
 * cecr_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#confirmMeEmailChangeRequest
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.confirmEmailChangeRequest("cecr_01ARZ3NDEKTSV4RRFFQ69G5FAV", {new_email_code:
 * "123456"}, { idempotencyKey: idempotencyKey })
 */
    confirmEmailChangeRequest(email_change_request_id: InputValue<string>, params: MeConfirmEmailChangeRequestParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerEmailChangeRequest, BuyerEmailChangeRequestResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Saves an address for the buyer. The address becomes a default only when the request
 * sets is_default_billing or is_default_shipping, or later by setting those flags with PATCH,
 * including the buyer's first address. A default address is also the billing or shipping address
 * on the buyer's customer profile. A closed store is read-only: commerce changes fail with 409
 * ACTION_NOT_ALLOWED and reason terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/addresses`
 * @see https://developers.withflintpay.com/docs/api/customer-account#createMeAddress
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.createAddress({address: {city: "Springfield", country: "US", line1: "100 Example
 * Street", postal_code: "62701", state: "IL"}, recipient_name: "Jordan Example"}, {
 * idempotencyKey: idempotencyKey })
 */
    createAddress(params: MeCreateAddressParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<CustomerAddress, CustomerAddressResponse>>;
    /**
 * Accepts a customer session, which limits the request to that customer's invoices, or the access
 * token from this invoice's public link, which limits it to this invoice. The request cannot
 * select a customer_id. Creates or reuses a hosted or headless checkout session for something the
 * buyer owes. With type return_resolution, it collects the buyer's balance on one of their return
 * resolutions' replacement order. A sandbox return email link can open checkout for the balance on
 * its own return. With type invoice, it collects what is due now on one of the buyer's invoices;
 * an invoice access token works for its own invoice only. The response is 200 when it reuses the
 * open session with the same surface and 201 when it creates one. Omit surface to use hosted;
 * changing surface replaces an idle session and is refused while a payment is in progress. Use
 * redirects to set where the buyer goes after paying or canceling. The return_url field is an
 * alias for redirects.success_url on hosted checkout or payment_return_url on headless checkout
 * and must be an address of the merchant's customer account. A reused session takes a new success
 * destination only until a payment starts, then keeps its existing destination. When the store
 * cannot accept payments, a new payment fails with 409 MERCHANT_NOT_READY and reason
 * processing_restricted for a restricted store or payment_account_disconnected for a disconnected
 * payments account. Changes billed at a future renewal remain available. A closed store is
 * read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason terminal_status.
 * Receipts and order history remain readable.
 *
 * `POST /v1/me/checkout-sessions`
 * @see https://developers.withflintpay.com/docs/api/customer-account#createMeCheckoutSession
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.createCheckoutSession({return_resolution_id: "retres_01KEZF7C00VBZRA9H0NN82A4S9",
 * surface: "hosted", type: "return_resolution"}, { idempotencyKey: idempotencyKey })
 */
    createCheckoutSession(params: MeCreateCheckoutSessionParams, options?: RequestOptions<"customer" | "invoice">): Promise<WithResponseInfo<BuyerCheckoutSessionLaunch, BuyerCheckoutSessionLaunchResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Asks the store to delete the buyer's account, or returns the request already
 * pending. The store approves or rejects it. Deletion anonymizes the customer: orders, payments,
 * and refunds stay without the buyer's identity.
 *
 * `POST /v1/me/deletion-requests`
 * @see https://developers.withflintpay.com/docs/api/customer-account#createMeDeletionRequest
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.createDeletionRequest({}, { idempotencyKey: idempotencyKey })
 */
    createDeletionRequest(params?: MeCreateDeletionRequestParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerCustomerDeletionRequest, BuyerCustomerDeletionRequestResponse>>;
    /**
 * Sends short-lived confirmation codes to the current and new email addresses. If the account has
 * no current email, only the new address must be confirmed. The customer email does not change
 * until confirmation succeeds. Limited to three attempts per 15 minutes, including attempts
 * rejected because the email is already used. A rejected attempt keeps any pending email change
 * request. Over the limit, the request fails with `RATE_LIMIT_EXCEEDED`; wait the whole seconds
 * until the oldest counted attempt leaves the window, at least 1, before trying again.
 *
 * `POST /v1/me/email-change-requests`
 * @see https://developers.withflintpay.com/docs/api/customer-account#createMeEmailChangeRequest
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.createEmailChangeRequest({new_email: "alex.new@example.com"}, { idempotencyKey:
 * idempotencyKey })
 */
    createEmailChangeRequest(params: MeCreateEmailChangeRequestParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerEmailChangeRequest, BuyerEmailChangeRequestResponse>>;
    /**
 * Records the buyer's consent to save an independent store copy for off-session payments,
 * including subscriptions. Call only after the buyer agrees. Requires a live email-code buyer
 * login and an enabled Flint wallet at a Flint-hosted store account. Supply a flint_wallet_card_id
 * from listMeFlintWalletCards. If client_setup contains a handle_next_action action, complete
 * issuer authentication with Stripe.js. A declined card returns 201 with `status: failed`. Ask the
 * buyer to choose another card, or retry without the original Idempotency-Key. Poll
 * `client.me.getPaymentMethod` until active before changing a subscription through
 * `client.me.updateSubscription` with payment_method_id. Setup may request authentication.
 * Removing the platform card or revoking store consent blocks the copy immediately. An idempotency
 * key is optional and scoped to the store, customer, card handle, and key. Responses are retained
 * for 24 hours. After a copy is revoked, retries with any key bound to that copy are refused. Get
 * new consent and use a new key to create another copy. Retry a lost response with the same key.
 * Concurrent requests for the same card at this store share one copy and setup. A failed
 * off-session charge can still require the buyer to return through the existing card-update link.
 * Accept an empty body or {}. A closed store is read-only: commerce changes fail with 409
 * ACTION_NOT_ALLOWED and reason terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/flint-wallet/cards/{flint_wallet_card_id}/store-setups`
 * @param flint_wallet_card_id The card's handle at this store. Must be a valid ID with prefix
 * fwc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#createMeFlintWalletStoreSetup
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.createFlintWalletStoreSetup("fwc_EKAB7CMBXELKYMJUU2LYLJP5J25FESR6YR5WENVFIUZHTTG3BZWA",
 * {}, { idempotencyKey: idempotencyKey })
 */
    createFlintWalletStoreSetup(flint_wallet_card_id: InputValue<string>, params?: MeCreateFlintWalletStoreSetupParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerFlintWalletStoreSetup, BuyerFlintWalletStoreSetupResponse>>;
    /**
 * Enrolls the buyer in an active program. A buyer who left can rejoin. When the merchant closed
 * the buyer's last account, only the merchant can enroll them again.
 *
 * `POST /v1/me/loyalty-accounts`
 * @see https://developers.withflintpay.com/docs/api/customer-account-loyalty#createMeLoyaltyAccount
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.createLoyaltyAccount({loyalty_program_id: "lyp_01KEZF7C0083JRQXG1X4BTTXX3"}, {
 * idempotencyKey: idempotencyKey })
 */
    createLoyaltyAccount(params: MeCreateLoyaltyAccountParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerLoyaltyAccount, BuyerLoyaltyAccountResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns Stripe.js collection configuration or confirms setup for a collected card
 * in payment_source. Complete the handle_next_action action if Flint returns one. A declined card
 * returns status failed with the failure in last_payment_error. To attach the card after setup,
 * send subscription_id for the buyer's past-due subscription. A subscription that is not past due
 * at submission returns 409 ACTION_NOT_ALLOWED with reason status_not_reached, or terminal_status
 * for a canceled subscription. A closed store is read-only: commerce changes fail with 409
 * ACTION_NOT_ALLOWED and reason terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/payment-methods`
 * @see https://developers.withflintpay.com/docs/api/customer-account#createMePaymentMethod
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.createPaymentMethod(undefined, { idempotencyKey: idempotencyKey })
 */
    createPaymentMethod(params?: MeCreatePaymentMethodParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerPaymentMethodWithSetup, BuyerSavePaymentMethodResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Prices each variant and quantity independently for a catalog or cart page. Requires
 * a full customer session with account.read. Prices exclude modifiers, promotions, tax, and
 * delivery. Previewing a price does not reserve inventory or create an order.
 *
 * `POST /v1/me/price-previews`
 * @see https://developers.withflintpay.com/docs/api/customer-account#createMePricePreview
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.createPricePreview({line_items: [{quantity: 12, variant_id:
 * "var_01KF6WM5S9T0Y2B4PV3D1X8ZQC"}]})
 */
    createPricePreview(params: MeCreatePricePreviewParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerPricePreview, BuyerPricePreviewResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Requests a Return for one of the buyer's orders. An active return policy must cover
 * each line and leave the requested quantity eligible, or the request fails with
 * `ACTION_NOT_ALLOWED` and reason `not_offered`. Check can_buyer_request with
 * `client.me.createReturnPreview` first. The buyer's reason must be active and apply to the line,
 * and a policy that sends the request to review leaves the Return waiting for the store's
 * decision. A closed store is read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and
 * reason terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/returns`
 * @see https://developers.withflintpay.com/docs/api/customer-account#createMeReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.createReturn({line_items: [{buyer_note: "I changed my mind.", order_line_item_id:
 * "li_01KEZF7C00XM6VK5KNWVC3T907", requested_quantity: 1, requested_resolution_type: "refund",
 * return_reason_id: "rrsn_01KEZF7C005274REWXTZRJ4BM0"}], order_id:
 * "ord_01KEZF7C00RWKW7JDYTZ5A6ET0"}, { idempotencyKey: idempotencyKey })
 */
    createReturn(params: MeCreateReturnParams, options: _SdkRequiredIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerReturn, BuyerReturnResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Preview return eligibility or resolution amounts without creating a Return or
 * reserving quantity. Set mode to eligibility or resolution and send the matching input object.
 *
 * `POST /v1/me/return-previews`
 * @see https://developers.withflintpay.com/docs/api/customer-account#createMeReturnPreview
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.createReturnPreview({eligibility: {order_id: "ord_01KEZF7C00RWKW7JDYTZ5A6ET0",
 * selection: {line_items: [{order_line_item_id: "li_01KEZF7C00XM6VK5KNWVC3T907",
 * requested_quantity: 1, return_reason_id: "rrsn_01KEZF7C005274REWXTZRJ4BM0"}], selection_type:
 * "line_items"}}, mode: "eligibility"})
 */
    createReturnPreview(params: MeCreateReturnPreviewParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerReturnPreview, BuyerReturnPreviewResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. Starts one manual collection attempt
 * on a past-due subscription. Send no body, or an empty object. Poll the returned retry for the
 * outcome. While cancellation is scheduled, a new buyer retry fails with `ACTION_NOT_ALLOWED` and
 * reason `cancellation_scheduled`, with `current_status` `past_due`. First use
 * `client.me.updateSubscription` with cancel_at_period_end false to keep the subscription;
 * retry_payment becomes available again if the other retry conditions allow it. Only one retry may
 * be in progress at a time. Buyers have a quota of 3 retries per billing period, including retries
 * the store starts. A failed retry without a payment intent, payment attempt, or recorded payment
 * error does not count. subscription_card_update email-link sessions can start retries. When the
 * store cannot accept payments, a new payment fails with 409 MERCHANT_NOT_READY and reason
 * processing_restricted for a restricted store or payment_account_disconnected for a disconnected
 * payments account. Changes billed at a future renewal remain available. A closed store is
 * read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason terminal_status.
 * Receipts and order history remain readable.
 *
 * `POST /v1/me/subscriptions/{subscription_id}/payment-retries`
 * @param subscription_id Flint subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#createMeSubscriptionPaymentRetry
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.createSubscriptionPaymentRetry("sub_01KEZF7C00BVRE8YDBXQB74BBM", undefined, {
 * idempotencyKey: idempotencyKey })
 */
    createSubscriptionPaymentRetry(subscription_id: InputValue<string>, params: MeCreateSubscriptionPaymentRetryParams | undefined, options: _SdkRequiredIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerSubscriptionPaymentRetry, BuyerSubscriptionPaymentRetryResponse>>;
    /**
 * Estimates a buyer's next subscription renewal, an offered plan change, or a quantity change, or
 * lists delivery methods and rates for a proposed destination, without changing the subscription.
 * plan_change uses the selected plan_change_options entry's billing_starts and includes unused
 * paid item credit when billing starts now or prorated_now. quantity_change accepts the
 * change-quantity inputs with billing_starts prorated_now and estimates the charge for eligible
 * digital lines with adjustable quantities within min_quantity and max_quantity. Flint checks the
 * card minimum for the next renewal when you submit a plan or quantity change. next_renewal
 * includes recurring promotions, shipping, and tax for the next charged cycle. Its optional swap
 * applies a proposed subscription_line_item_id and variant_id with the same eligibility and
 * current pricing as the buyer line-item update, without saving it. The optional
 * swap.expected_version fences the version. Omit delivery when proposing a swap. Tax is null when
 * tax can't be calculated yet; a tax service failure returns 502 EXTERNAL_SERVICE_ERROR. Requires
 * a full buyer session. In delivery_options, shipping_countries lists countries potentially served
 * by the subscription shipping and local delivery methods; omit destination on the buyer preview
 * to read coverage before entering an address. Other address, cart, customer and rate checks still
 * apply. A preview does not reserve inventory or guarantee a future shipping rate.
 *
 * `POST /v1/me/subscription-previews`
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#createMeSubscriptionPreview
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.createSubscriptionPreview({mode: "next_renewal", subscription_id:
 * "sub_00000000000000000000000000"})
 */
    createSubscriptionPreview(params: MeCreateSubscriptionPreviewParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<((SubscriptionPreview)
        | (SubscriptionRenewalPreview)
        | (SubscriptionPlanChangePreview)
        | (SubscriptionQuantityChangePreview)
        | (Record<string, unknown>)), BuyerSubscriptionPreviewResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Deletes one of the buyer's saved addresses. Deleting the billing or shipping
 * default leaves the customer with none; Flint doesn't pick another address. A closed store is
 * read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason terminal_status.
 * Receipts and order history remain readable.
 *
 * `DELETE /v1/me/addresses/{customer_address_id}`
 * @param customer_address_id Flint customer address ID. Must be a valid ID with prefix caddr_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#deleteMeAddress
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.deleteAddress("caddr_01KEZF7C00K2Q127FBJAXWB0FP", {}, { idempotencyKey: idempotencyKey
 * })
 */
    deleteAddress(customer_address_id: InputValue<string>, params?: MeDeleteAddressParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<CustomerAddress, CustomerAddressResponse>>;
    /**
 * Permanently closes the buyer's account and forfeits its available points. Points reserved for
 * payments in progress stay held until those payments resolve.
 *
 * `DELETE /v1/me/loyalty-accounts/{loyalty_account_id}`
 * @param loyalty_account_id Flint loyalty resource ID. Must be a valid ID with prefix lya_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account-loyalty#deleteMeLoyaltyAccount
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.deleteLoyaltyAccount("lya_01KEZF7C00RBTT7GJAWBT2GDH2", {}, { idempotencyKey:
 * idempotencyKey })
 */
    deleteLoyaltyAccount(loyalty_account_id: InputValue<string>, params?: MeDeleteLoyaltyAccountParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerLoyaltyAccount, BuyerLoyaltyAccountResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Deletes a saved payment method so it can no longer be used for future payments.
 * Returns the payment method with status archived, including when it was already archived.
 * Subscriptions block deletion until they have a scheduled cancellation and no remaining payment
 * or retry. Paid prepaid deliveries can finish without the card. A closed store is read-only:
 * commerce changes fail with 409 ACTION_NOT_ALLOWED and reason terminal_status. Receipts and order
 * history remain readable.
 *
 * `DELETE /v1/me/payment-methods/{payment_method_id}`
 * @param payment_method_id Flint payment method ID. Must be a valid ID with prefix pm_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#deleteMePaymentMethod
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.deletePaymentMethod("pm_01KEZF7C0034B248TXXE4NXYFZ", {}, { idempotencyKey:
 * idempotencyKey })
 */
    deletePaymentMethod(payment_method_id: InputValue<string>, params?: MeDeletePaymentMethodParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerPaymentMethod, BuyerPaymentMethodResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns the buyer's customer profile.
 *
 * `GET /v1/me`
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMe
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.get()
 */
    get(params?: MeGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerCustomer, BuyerCustomerResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's saved addresses.
 *
 * `GET /v1/me/addresses/{customer_address_id}`
 * @param customer_address_id Flint customer address ID. Must be a valid ID with prefix caddr_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeAddress
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getAddress("caddr_01KEZF7C00K2Q127FBJAXWB0FP")
 */
    getAddress(customer_address_id: InputValue<string>, params?: MeGetAddressParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<CustomerAddress, CustomerAddressResponse>>;
    /**
 * Accepts a customer session, which limits the request to that customer's invoices, or the access
 * token from this invoice's public link, which limits it to this invoice. The request cannot
 * select a customer_id. Returns one credit note with its lines, total, and the credit still
 * available to allocate.
 *
 * `GET /v1/me/credit-notes/{credit_note_id}`
 * @param credit_note_id Flint credit note ID. Must be a valid ID with prefix cn_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeCreditNote
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getCreditNote("cn_01KEZF7C00N1TRRCVDNY8S471H")
 */
    getCreditNote(credit_note_id: InputValue<string>, params?: MeGetCreditNoteParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer" | "invoice">>): Promise<WithResponseInfo<BuyerCreditNote, BuyerCreditNoteResponse>>;
    /**
 * Accepts a customer session, which limits the request to that customer's invoices, or the access
 * token from this invoice's public link, which limits it to this invoice. The request cannot
 * select a customer_id. Returns the credit note document as application/pdf rather than a JSON
 * envelope. The PDF exists from issue onward and shows the credited lines, totals, and the invoice
 * it corrects. It uses your current branding, so a later download can differ in logo or colors,
 * but not in content.
 *
 * `GET /v1/me/credit-notes/{credit_note_id}/pdf`
 * @param credit_note_id Flint credit note ID. Must be a valid ID with prefix cn_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeCreditNotePDF
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getCreditNotePDF("cn_01KEZF7C00N1TRRCVDNY8S471H")
 */
    getCreditNotePDF(credit_note_id: InputValue<string>, params?: MeGetCreditNotePDFParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer" | "invoice">>): Promise<Result<MeGetCreditNotePDFResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns the status of one of the buyer's deletion requests.
 *
 * `GET /v1/me/deletion-requests/{customer_deletion_request_id}`
 * @param customer_deletion_request_id Flint customer deletion request ID. Must be a valid ID with
 * prefix cdel_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed
 * IDs that do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeDeletionRequest
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getDeletionRequest("cdel_01KEZF7C009P94WEXW5RMRFXAY")
 */
    getDeletionRequest(customer_deletion_request_id: InputValue<string>, params?: MeGetDeletionRequestParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerCustomerDeletionRequest, BuyerCustomerDeletionRequestResponse>>;
    /**
 * Reads a delivered email change request for the current buyer in this store, including confirmed
 * after a lost confirmation response. Confirmation and expiry scrub the request's personal data,
 * so new_email is null on those reads; `client.me.get` reports the account's current email.
 * Confirmation revokes all old sessions: sign in with the new email before reading a confirmed
 * request. Superseded requests are not found.
 *
 * `GET /v1/me/email-change-requests/{email_change_request_id}`
 * @param email_change_request_id The email change request ID. Must be a valid ID with prefix
 * cecr_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeEmailChangeRequest
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getEmailChangeRequest("cecr_01KEZF7C00B8VJX4M828K0430H")
 */
    getEmailChangeRequest(email_change_request_id: InputValue<string>, params?: MeGetEmailChangeRequestParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerEmailChangeRequest, BuyerEmailChangeRequestResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. Returns which of the merchant's
 * optional email categories the customer's current email receives in the selected merchant
 * environment. A category the buyer never changed is on. Email preferences exist only for a
 * customer with an email: without one, the read fails with `RESOURCE_NOT_FOUND`. Receipts and
 * other transactional email always send.
 *
 * `GET /v1/me/email-preferences`
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeEmailPreferences
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getEmailPreferences()
 */
    getEmailPreferences(params?: MeGetEmailPreferencesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<CustomerEmailPreferences, CustomerEmailPreferencesResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's fulfillments.
 *
 * `GET /v1/me/fulfillments/{fulfillment_id}`
 * @param fulfillment_id Flint fulfillment ID. Must be a valid ID with prefix ful_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeFulfillment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getFulfillment("ful_01KEZF7C00F24WVSTTWR1FQX5T")
 */
    getFulfillment(fulfillment_id: InputValue<string>, params?: MeGetFulfillmentParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerFulfillment, BuyerFulfillmentResponse>>;
    /**
 * Requires a full customer session. Cards assigned to the buyer by `customer_id`, including refund
 * or Return store credit, appear automatically. Saving any other card requires its current code or
 * private recipient link. Purchase and delivery alone do not grant access. Replacing a code
 * invalidates saved access. Account access reveals only a masked code and grants no spending
 * authority.
 *
 * `GET /v1/me/gift-cards/{gift_card_id}`
 * @param gift_card_id Flint gift card ID. Must be a valid ID with prefix gc_. Malformed IDs return
 * 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeGiftCard
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getGiftCard("gc_01KEZF7C00RT1618WYBM1Y94CG")
 */
    getGiftCard(gift_card_id: InputValue<string>, params?: MeGetGiftCardParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerGiftCard, BuyerGiftCardResponse>>;
    /**
 * Accepts a customer session, which limits the request to that customer's invoices, or the access
 * token from this invoice's public link, which limits it to this invoice. The request cannot
 * select a customer_id. Returns one of the buyer's invoices. Draft invoices and invoices voided
 * before issue return `RESOURCE_NOT_FOUND`.
 *
 * `GET /v1/me/invoices/{invoice_id}`
 * @param invoice_id Flint invoice ID. Must be a valid ID with prefix inv_. Malformed IDs return
 * 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeInvoice
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getInvoice("inv_01KEZF7C00A5GEBMWHEAJFSAR4")
 */
    getInvoice(invoice_id: InputValue<string>, params?: MeGetInvoiceParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer" | "invoice">>): Promise<WithResponseInfo<BuyerInvoice, BuyerInvoiceResponse>>;
    /**
 * Accepts a customer session, which limits the request to that customer's invoices, or the access
 * token from this invoice's public link, which limits it to this invoice. The request cannot
 * select a customer_id. Returns the invoice document as application/pdf rather than a JSON
 * envelope.
 *
 * `GET /v1/me/invoices/{invoice_id}/pdf`
 * @param invoice_id Flint invoice ID. Must be a valid ID with prefix inv_. Malformed IDs return
 * 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeInvoicePDF
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getInvoicePDF("inv_01KEZF7C00A5GEBMWHEAJFSAR4")
 */
    getInvoicePDF(invoice_id: InputValue<string>, params?: MeGetInvoicePDFParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer" | "invoice">>): Promise<Result<MeGetInvoicePDFResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's orders. The total in pricing_amounts.total_money
 * includes any invoice late fees, itemized in pricing_amounts.late_fee_money.
 *
 * `GET /v1/me/orders/{order_id}`
 * @param order_id Flint order ID. Must be a valid ID with prefix ord_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeOrder
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getOrder("ord_01KEZF7C0054GQKJ142A8X367A")
 */
    getOrder(order_id: InputValue<string>, params?: MeGetOrderParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerOrder, BuyerOrderResponse>>;
    /**
 * Downloads a numbered receipt for an order with collected money, covering successful payment
 * intents and gift card redemptions, including payments and refunds. Orders paid only by manual
 * cash, check, or wire invoice payments return 409 ACTION_NOT_ALLOWED with reason
 * unsupported_state; download the invoice PDF instead. When an invoice was paid online and
 * offline, the PDF itemizes its recorded payments and shows applied credit notes separately.
 * Available under either order_receipts email delivery mode. Buyer and seller identity is frozen
 * on the first snapshot write; payments, refunds, and branding are current.
 *
 * `GET /v1/me/orders/{order_id}/receipt-pdf`
 * @param order_id Flint order ID. Must be a valid ID with prefix ord_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeOrderReceiptPDF
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getOrderReceiptPDF("ord_01KEZF7C0054GQKJ142A8X367A")
 */
    getOrderReceiptPDF(order_id: InputValue<string>, params?: MeGetOrderReceiptPDFParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<Result<MeGetOrderReceiptPDFResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's packages.
 *
 * `GET /v1/me/packages/{package_id}`
 * @param package_id Flint package ID. Must be a valid ID with prefix pkg_. Malformed IDs return
 * 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMePackage
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getPackage("pkg_01KEZF7C00ZZA16BJCEJBWKJ5R")
 */
    getPackage(package_id: InputValue<string>, params?: MeGetPackageParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerPackage, BuyerPackageResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's payments.
 *
 * `GET /v1/me/payment-intents/{payment_intent_id}`
 * @param payment_intent_id Flint payment intent ID. Must be a valid ID with prefix pi_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMePaymentIntent
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getPaymentIntent("pi_01KEZF7C00G8H9D509YEV22P7R")
 */
    getPaymentIntent(payment_intent_id: InputValue<string>, params?: MeGetPaymentIntentParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerPaymentIntent, BuyerPaymentIntentResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's saved payment methods.
 *
 * `GET /v1/me/payment-methods/{payment_method_id}`
 * @param payment_method_id Flint payment method ID. Must be a valid ID with prefix pm_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMePaymentMethod
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getPaymentMethod("pm_01KEZF7C0034B248TXXE4NXYFZ")
 */
    getPaymentMethod(payment_method_id: InputValue<string>, params?: MeGetPaymentMethodParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerPaymentMethod, BuyerPaymentMethodResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's refunds.
 *
 * `GET /v1/me/refunds/{refund_id}`
 * @param refund_id Flint refund ID. Must be a valid ID with prefix ref_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeRefund
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getRefund("ref_01KEZF7C003DTD59WKYHEXYQ1K")
 */
    getRefund(refund_id: InputValue<string>, params?: MeGetRefundParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerRefund, BuyerRefundResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's Returns.
 *
 * `GET /v1/me/returns/{return_id}`
 * @param return_id Flint return id. Must be a valid ID with prefix ret_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeReturn
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getReturn("ret_01KEZF7C00PG93650ZKVQNGF7X")
 */
    getReturn(return_id: InputValue<string>, params?: MeGetReturnParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerReturn, BuyerReturnResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns a buyer-visible Return resolution, including the amount the buyer needs to
 * pay. Use the checkout_session action to pay its balance.
 *
 * `GET /v1/me/return-resolutions/{return_resolution_id}`
 * @param return_resolution_id Flint return resolution id. Must be a valid ID with prefix retres_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeReturnResolution
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getReturnResolution("retres_01KEZF7C00C7RZJN31W9SGMEQ3")
 */
    getReturnResolution(return_resolution_id: InputValue<string>, params?: MeGetReturnResolutionParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerReturnResolution, BuyerReturnResolutionResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's shipments.
 *
 * `GET /v1/me/shipments/{shipment_id}`
 * @param shipment_id Flint shipment ID. Must be a valid ID with prefix shp_. Malformed IDs return
 * 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#getMeShipment
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getShipment("shp_01KEZF7C00Q2AFXWXHMCDR3F68")
 */
    getShipment(shipment_id: InputValue<string>, params?: MeGetShipmentParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerShipment, BuyerShipmentResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns one of the buyer's subscriptions. subscription_plan is always included
 * without expand: the plan's current summary, or null when the subscription has no plan.
 *
 * `GET /v1/me/subscriptions/{subscription_id}`
 * @param subscription_id Flint subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#getMeSubscription
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getSubscription("sub_01KEZF7C00BVRE8YDBXQB74BBM")
 */
    getSubscription(subscription_id: InputValue<string>, params?: MeGetSubscriptionParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerSubscription, BuyerSubscriptionResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. Returns one durable manual
 * subscription payment retry.
 *
 * `GET /v1/me/subscriptions/{subscription_id}/payment-retries/{subscription_payment_retry_id}`
 * @param subscription_id Flint subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @param subscription_payment_retry_id Flint subscription payment retry ID. Must be a valid ID
 * with prefix spr_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE;
 * well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#getMeSubscriptionPaymentRetry
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.getSubscriptionPaymentRetry("sub_01KEZF7C00BVRE8YDBXQB74BBM",
 * "spr_01KEZF7C00YXMSBXGYEMYDD0AA")
 */
    getSubscriptionPaymentRetry(subscription_id: InputValue<string>, subscription_payment_retry_id: InputValue<string>, params?: MeGetSubscriptionPaymentRetryParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerSubscriptionPaymentRetry, BuyerSubscriptionPaymentRetryResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists the buyer's saved addresses with their billing and shipping default flags.
 * Default order: created_at descending, then customer_address_id descending.
 *
 * `GET /v1/me/addresses`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeAddresses
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listAddresses()
 */
    listAddresses(params?: MeListAddressesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<CustomerAddressListResponse, CustomerAddressListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeAddresses
     */
    listAddressesPages(params?: MeListAddressesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<CustomerAddressListResponse, CustomerAddressListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeAddresses
     */
    listAddressesItems(params?: MeListAddressesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<CustomerAddress>;
    /**
 * Accepts a customer session, which limits the request to that customer's invoices, or the access
 * token from this invoice's public link, which limits it to this invoice. The request cannot
 * select a customer_id. Lists issued and voided credit notes on your invoices, newest first.
 * Filter by invoice_id to select one invoice. Default order: issued_at descending, then
 * credit_note_id descending.
 *
 * `GET /v1/me/credit-notes`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeCreditNotes
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listCreditNotes()
 */
    listCreditNotes(params?: MeListCreditNotesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer" | "invoice">>): Promise<WithResponseInfo<BuyerCreditNoteListResponse, BuyerCreditNoteListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeCreditNotes
     */
    listCreditNotesPages(params?: MeListCreditNotesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer" | "invoice">>): AsyncGenerator<WithResponseInfo<BuyerCreditNoteListResponse, BuyerCreditNoteListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeCreditNotes
     */
    listCreditNotesItems(params?: MeListCreditNotesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer" | "invoice">>): AsyncGenerator<BuyerCreditNote>;
    /**
 * Uses the customer identity fixed by the customer session. Lists the current buyer's deletion
 * requests in the selected merchant environment, newest first by requested_at. Default order:
 * requested_at descending, then customer_deletion_request_id descending.
 *
 * `GET /v1/me/deletion-requests`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeDeletionRequests
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listDeletionRequests()
 */
    listDeletionRequests(params?: MeListDeletionRequestsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerCustomerDeletionRequestListResponse, BuyerCustomerDeletionRequestListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeDeletionRequests
     */
    listDeletionRequestsPages(params?: MeListDeletionRequestsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerCustomerDeletionRequestListResponse, BuyerCustomerDeletionRequestListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeDeletionRequests
     */
    listDeletionRequestsItems(params?: MeListDeletionRequestsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerCustomerDeletionRequest>;
    /**
 * Returns the current buyer's delivered, unexpired, unconfirmed email change request in this
 * store. There is at most one pending request, so the response is bounded and has no pagination
 * parameters. Use it to resume entering codes after reloading the account page. After confirmation
 * the request leaves this list and all old sessions are revoked. Sign in with the new email and
 * read `client.me.get` to verify the account's current email if the confirmation response was
 * lost. Default order: created_at descending, then email_change_request_id descending.
 *
 * `GET /v1/me/email-change-requests`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeEmailChangeRequests
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listEmailChangeRequests()
 */
    listEmailChangeRequests(params?: MeListEmailChangeRequestsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerEmailChangeRequestListResponse, BuyerEmailChangeRequestListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeEmailChangeRequests
     */
    listEmailChangeRequestsPages(params?: MeListEmailChangeRequestsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerEmailChangeRequestListResponse, BuyerEmailChangeRequestListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeEmailChangeRequests
     */
    listEmailChangeRequestsItems(params?: MeListEmailChangeRequestsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerEmailChangeRequest>;
    /**
 * Returns the current buyer's usable wallet cards in newest-first order. Each flint_wallet_card_id
 * is an opaque per-store handle. store_payment_method_id is null until this store holds a copy.
 * Requires a customer session minted from a live email-code buyer login at a Flint-hosted store
 * account, including a login narrowed to a custom domain. Email links, checkout sessions, grants,
 * merchant-created sessions, and API keys can't see the wallet and get a not-found response. Live
 * and sandbox wallets are isolated. The full card collection is returned in one page. Flint wallet
 * support must be enabled. Default order: most recently added card first.
 *
 * `GET /v1/me/flint-wallet/cards`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeFlintWalletCards
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listFlintWalletCards()
 */
    listFlintWalletCards(params?: MeListFlintWalletCardsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerFlintWalletCardListResponse, BuyerFlintWalletCardListResponse>>;
    /**
 * Lists fulfillment events for an order owned by the current buyer, ordered by occurred_at
 * descending. Internal merchant fields are omitted. order_id is required. Default order:
 * occurred_at descending, then fulfillment_event_id descending.
 *
 * `GET /v1/me/fulfillment-events`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeFulfillmentEvents
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listFulfillmentEvents({order_id: "ord_01KEZF7C0054GQKJ142A8X367A"})
 */
    listFulfillmentEvents(params: MeListFulfillmentEventsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerFulfillmentEventListResponse, BuyerFulfillmentEventListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeFulfillmentEvents
     */
    listFulfillmentEventsPages(params: MeListFulfillmentEventsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerFulfillmentEventListResponse, BuyerFulfillmentEventListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeFulfillmentEvents
     */
    listFulfillmentEventsItems(params: MeListFulfillmentEventsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerFulfillmentEvent>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists fulfillments for the buyer's orders, newest created first. Default order:
 * created_at descending, then fulfillment_id descending.
 *
 * `GET /v1/me/fulfillments`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeFulfillments
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listFulfillments()
 */
    listFulfillments(params?: MeListFulfillmentsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerFulfillmentListResponse, BuyerFulfillmentListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeFulfillments
     */
    listFulfillmentsPages(params?: MeListFulfillmentsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerFulfillmentListResponse, BuyerFulfillmentListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeFulfillments
     */
    listFulfillmentsItems(params?: MeListFulfillmentsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerFulfillment>;
    /**
 * Requires a full customer session. Cards assigned to the buyer by `customer_id`, including refund
 * or Return store credit, appear automatically. Saving any other card requires its current code or
 * private recipient link. Purchase and delivery alone do not grant access. Replacing a code
 * invalidates saved access. Account access reveals only a masked code and grants no spending
 * authority. Lists owned and currently saved cards once each. Default order: saved time or
 * creation time for owned cards without current saved access (descending), then gift_card_id
 * descending.
 *
 * `GET /v1/me/gift-cards`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeGiftCards
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listGiftCards()
 */
    listGiftCards(params?: MeListGiftCardsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerGiftCardListResponse, BuyerGiftCardListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeGiftCards
     */
    listGiftCardsPages(params?: MeListGiftCardsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerGiftCardListResponse, BuyerGiftCardListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeGiftCards
     */
    listGiftCardsItems(params?: MeListGiftCardsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerGiftCard>;
    /**
 * Requires a full customer session. Cards assigned to the buyer by `customer_id`, including refund
 * or Return store credit, appear automatically. Saving any other card requires its current code or
 * private recipient link. Purchase and delivery alone do not grant access. Replacing a code
 * invalidates saved access. Account access reveals only a masked code and grants no spending
 * authority. Lists the full anonymous balance-change history by per-card sequence, descending.
 * Other holders' identities and order references are omitted. Default order: sequence descending;
 * this key uniquely orders the results.
 *
 * `GET /v1/me/gift-card-transactions`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeGiftCardTransactions
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listGiftCardTransactions({gift_card_id: "gc_01KEZF7C00RT1618WYBM1Y94CG"})
 */
    listGiftCardTransactions(params: MeListGiftCardTransactionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerGiftCardTransactionListResponse, BuyerGiftCardTransactionListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeGiftCardTransactions
     */
    listGiftCardTransactionsPages(params: MeListGiftCardTransactionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerGiftCardTransactionListResponse, BuyerGiftCardTransactionListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeGiftCardTransactions
     */
    listGiftCardTransactionsItems(params: MeListGiftCardTransactionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerGiftCardTransaction>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists the buyer's invoices. Draft invoices and invoices voided before issue are
 * omitted. Default order: created_at descending, then invoice_id descending.
 *
 * `GET /v1/me/invoices`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeInvoices
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listInvoices()
 */
    listInvoices(params?: MeListInvoicesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerInvoiceListResponse, BuyerInvoiceListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeInvoices
     */
    listInvoicesPages(params?: MeListInvoicesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerInvoiceListResponse, BuyerInvoiceListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeInvoices
     */
    listInvoicesItems(params?: MeListInvoicesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerInvoice>;
    /**
 * Lists devices for one accessible license key, newest first. Supply license_key_id. Order and
 * subscription links can list devices for keys on the resource they open. Released activations
 * remain in the list. Default order: created_at descending, then license_key_activation_id
 * descending.
 *
 * `GET /v1/me/license-key-activations`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeLicenseKeyActivations
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listLicenseKeyActivations({license_key_id: "lk_01KEZF7C000QD7VJ83G43V0NSN"})
 */
    listLicenseKeyActivations(params: MeListLicenseKeyActivationsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerLicenseKeyActivationListResponse, BuyerLicenseKeyActivationListResponse>>;
    /** Iterate pages lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account#listMeLicenseKeyActivations
     */
    listLicenseKeyActivationsPages(params: MeListLicenseKeyActivationsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerLicenseKeyActivationListResponse, BuyerLicenseKeyActivationListResponse>>;
    /** Iterate items lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account#listMeLicenseKeyActivations
     */
    listLicenseKeyActivationsItems(params: MeListLicenseKeyActivationsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerLicenseKeyActivation>;
    /**
 * Lists the current buyer's issued license keys, newest first, including disabled keys. An order
 * filter includes keys from the subscription that order started. An order or subscription link
 * limits results to that resource. The full assigned key is present for verified Flint sign-ins
 * when the verified email matches the order's buyer email, or the subscription customer's email
 * for a subscription with no starting order. A paying checkout's order link or an uncopied link
 * emailed to the order's buyer can show full keys for that order. Merchant-created sessions and
 * links show only the key suffix. Default order: created_at descending, then license_key_id
 * descending.
 *
 * `GET /v1/me/license-keys`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeLicenseKeys
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listLicenseKeys()
 */
    listLicenseKeys(params?: MeListLicenseKeysParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerLicenseKeyListResponse, BuyerLicenseKeyListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeLicenseKeys
     */
    listLicenseKeysPages(params?: MeListLicenseKeysParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerLicenseKeyListResponse, BuyerLicenseKeyListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeLicenseKeys
     */
    listLicenseKeysItems(params?: MeListLicenseKeysParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerLicenseKey>;
    /**
 * Lists the buyer's active or inactive accounts in programs that are still open. Default order:
 * created_at descending, then loyalty_account_id descending.
 *
 * `GET /v1/me/loyalty-accounts`
 * @see https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyAccounts
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listLoyaltyAccounts()
 */
    listLoyaltyAccounts(params?: MeListLoyaltyAccountsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerLoyaltyAccountListResponse, BuyerLoyaltyAccountListResponse>>;
    /** Iterate pages lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyAccounts
     */
    listLoyaltyAccountsPages(params?: MeListLoyaltyAccountsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerLoyaltyAccountListResponse, BuyerLoyaltyAccountListResponse>>;
    /** Iterate items lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyAccounts
     */
    listLoyaltyAccountsItems(params?: MeListLoyaltyAccountsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerLoyaltyAccount>;
    /**
 * Lists the store's active programs and any paused program where the buyer has an active or
 * inactive loyalty account. Archived programs are excluded. Default order: created_at descending,
 * then loyalty_program_id descending.
 *
 * `GET /v1/me/loyalty-programs`
 * @see https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyPrograms
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listLoyaltyPrograms()
 */
    listLoyaltyPrograms(params?: MeListLoyaltyProgramsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerLoyaltyProgramListResponse, BuyerLoyaltyProgramListResponse>>;
    /** Iterate pages lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyPrograms
     */
    listLoyaltyProgramsPages(params?: MeListLoyaltyProgramsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerLoyaltyProgramListResponse, BuyerLoyaltyProgramListResponse>>;
    /** Iterate items lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyPrograms
     */
    listLoyaltyProgramsItems(params?: MeListLoyaltyProgramsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerLoyaltyProgram>;
    /**
 * Lists the active rewards in the store's active programs. Default order: created_at descending,
 * then loyalty_reward_id descending.
 *
 * `GET /v1/me/loyalty-rewards`
 * @see https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyRewards
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listLoyaltyRewards()
 */
    listLoyaltyRewards(params?: MeListLoyaltyRewardsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerLoyaltyRewardListResponse, BuyerLoyaltyRewardListResponse>>;
    /** Iterate pages lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyRewards
     */
    listLoyaltyRewardsPages(params?: MeListLoyaltyRewardsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerLoyaltyRewardListResponse, BuyerLoyaltyRewardListResponse>>;
    /** Iterate items lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyRewards
     */
    listLoyaltyRewardsItems(params?: MeListLoyaltyRewardsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerLoyaltyReward>;
    /**
 * Lists the buyer's points history across programs that are still open, including transactions
 * from accounts the buyer or merchant closed. Default order: created_at descending, then
 * loyalty_transaction_id descending.
 *
 * `GET /v1/me/loyalty-transactions`
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyTransactions
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listLoyaltyTransactions()
 */
    listLoyaltyTransactions(params?: MeListLoyaltyTransactionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerLoyaltyTransactionListResponse, BuyerLoyaltyTransactionListResponse>>;
    /** Iterate pages lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyTransactions
     */
    listLoyaltyTransactionsPages(params?: MeListLoyaltyTransactionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerLoyaltyTransactionListResponse, BuyerLoyaltyTransactionListResponse>>;
    /** Iterate items lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-loyalty#listMeLoyaltyTransactions
     */
    listLoyaltyTransactionsItems(params?: MeListLoyaltyTransactionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerLoyaltyTransaction>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Returns a read-only, human-readable history log for an order. Use it to render
 * timelines and debug what happened, not as a source of truth, ledger, or webhook replacement.
 * Read the owning resource for authoritative state: the order for balances and status, the payment
 * for payment state, the refund for refund outcomes, and the checkout session for checkout state.
 * Do not sum balance_delta_money to compute an order balance. Informational rows such as
 * payment_failed, refund_failed, and checkout_session_expired have a zero balance delta. The
 * default order is newest first. Use sort_direction=asc for chronological timeline rendering. A
 * typical chronological log might show created, payment_failed, payment, refund, then
 * refund_failed; each row gives one reference to click through for the authoritative resource.
 * Default order: created_at descending, then order_activity_id descending.
 *
 * `GET /v1/me/orders/{order_id}/activities`
 * @param order_id Flint order ID. Must be a valid ID with prefix ord_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeOrderActivities
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listOrderActivities("ord_01KEZF7C0054GQKJ142A8X367A")
 */
    listOrderActivities(order_id: InputValue<string>, params?: MeListOrderActivitiesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<OrderActivityListResponse, OrderActivityListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeOrderActivities
     */
    listOrderActivitiesPages(order_id: InputValue<string>, params?: MeListOrderActivitiesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<OrderActivityListResponse, OrderActivityListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeOrderActivities
     */
    listOrderActivitiesItems(order_id: InputValue<string>, params?: MeListOrderActivitiesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<OrderActivity>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists the buyer's orders. Default order: created_at descending, then order_id
 * descending.
 *
 * `GET /v1/me/orders`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeOrders
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listOrders()
 */
    listOrders(params?: MeListOrdersParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerOrderListResponse, BuyerOrderListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeOrders
     */
    listOrdersPages(params?: MeListOrdersParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerOrderListResponse, BuyerOrderListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeOrders
     */
    listOrdersItems(params?: MeListOrdersParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerOrder>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists packages in the buyer's shipments, newest created first. Default order:
 * created_at descending, then package_id descending.
 *
 * `GET /v1/me/packages`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMePackages
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listPackages()
 */
    listPackages(params?: MeListPackagesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerPackageListResponse, BuyerPackageListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMePackages
     */
    listPackagesPages(params?: MeListPackagesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerPackageListResponse, BuyerPackageListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMePackages
     */
    listPackagesItems(params?: MeListPackagesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerPackage>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists the buyer's payments. Default order: created_at descending, then
 * payment_intent_id descending.
 *
 * `GET /v1/me/payment-intents`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMePaymentIntents
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listPaymentIntents()
 */
    listPaymentIntents(params?: MeListPaymentIntentsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerPaymentIntentListResponse, BuyerPaymentIntentListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMePaymentIntents
     */
    listPaymentIntentsPages(params?: MeListPaymentIntentsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerPaymentIntentListResponse, BuyerPaymentIntentListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMePaymentIntents
     */
    listPaymentIntentsItems(params?: MeListPaymentIntentsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerPaymentIntent>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists payment methods in every status except archived, newest first. Filter by
 * status=active for the cards you can charge. Filter by usage off_session to list the payment
 * methods a subscription, automatic invoice, or default payment method can use. Default order:
 * created_at descending, then payment_method_id descending.
 *
 * `GET /v1/me/payment-methods`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMePaymentMethods
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listPaymentMethods()
 */
    listPaymentMethods(params?: MeListPaymentMethodsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerPaymentMethodListResponse, BuyerPaymentMethodListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMePaymentMethods
     */
    listPaymentMethodsPages(params?: MeListPaymentMethodsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerPaymentMethodListResponse, BuyerPaymentMethodListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMePaymentMethods
     */
    listPaymentMethodsItems(params?: MeListPaymentMethodsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerPaymentMethod>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists the buyer's refunds. Default order: created_at descending, then refund_id
 * descending.
 *
 * `GET /v1/me/refunds`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeRefunds
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listRefunds()
 */
    listRefunds(params?: MeListRefundsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerRefundListResponse, BuyerRefundListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeRefunds
     */
    listRefundsPages(params?: MeListRefundsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerRefundListResponse, BuyerRefundListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeRefunds
     */
    listRefundsItems(params?: MeListRefundsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerRefund>;
    /**
 * Lists every working store-reach remembered buyer for the current customer's email at this
 * business, newest last_used_at first, then remembered_buyer_id descending. At most ten working
 * devices exist for the email, so this bounded list returns every result without pagination.
 * Flint-reach identities are never listed. Requires a full customer session. code_channel is
 * omitted. Default order: last_used_at descending, then remembered_buyer_id descending.
 *
 * `GET /v1/me/remembered-buyers`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeRememberedBuyers
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listRememberedBuyers()
 */
    listRememberedBuyers(params?: MeListRememberedBuyersParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerRememberedBuyerListResponse, BuyerRememberedBuyerListResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists the buyer's Returns. Filter by order, return number, reason, status,
 * decision, merchandise, resolution, or creation and update time. Default order: created_at
 * descending, then return_id descending.
 *
 * `GET /v1/me/returns`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeReturns
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listReturns()
 */
    listReturns(params?: MeListReturnsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerReturnListResponse, BuyerReturnListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeReturns
     */
    listReturnsPages(params?: MeListReturnsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerReturnListResponse, BuyerReturnListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeReturns
     */
    listReturnsItems(params?: MeListReturnsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerReturn>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists shipments for the buyer's orders and Returns, newest created first. Default
 * order: created_at descending, then shipment_id descending.
 *
 * `GET /v1/me/shipments`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeShipments
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listShipments()
 */
    listShipments(params?: MeListShipmentsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerShipmentListResponse, BuyerShipmentListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeShipments
     */
    listShipmentsPages(params?: MeListShipmentsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerShipmentListResponse, BuyerShipmentListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeShipments
     */
    listShipmentsItems(params?: MeListShipmentsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerShipment>;
    /**
 * Returns a subscription's manual payment retries, newest first. Default order: created_at
 * descending, then subscription_payment_retry_id descending.
 *
 * `GET /v1/me/subscriptions/{subscription_id}/payment-retries`
 * @param subscription_id Flint subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#listMeSubscriptionPaymentRetries
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listSubscriptionPaymentRetries("sub_01KEZF7C00BVRE8YDBXQB74BBM")
 */
    listSubscriptionPaymentRetries(subscription_id: InputValue<string>, params?: MeListSubscriptionPaymentRetriesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerSubscriptionPaymentRetryListResponse, BuyerSubscriptionPaymentRetryListResponse>>;
    /** Iterate pages lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#listMeSubscriptionPaymentRetries
     */
    listSubscriptionPaymentRetriesPages(subscription_id: InputValue<string>, params?: MeListSubscriptionPaymentRetriesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerSubscriptionPaymentRetryListResponse, BuyerSubscriptionPaymentRetryListResponse>>;
    /** Iterate items lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#listMeSubscriptionPaymentRetries
     */
    listSubscriptionPaymentRetriesItems(subscription_id: InputValue<string>, params?: MeListSubscriptionPaymentRetriesParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerSubscriptionPaymentRetry>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Lists the buyer's subscriptions. Subscriptions without a next_billing_at never
 * match next_billing_after or next_billing_before, and sort last with sort_by=next_billing_at in
 * either direction. subscription_plan is always included without expand: the plan's current
 * summary, or null when the subscription has no plan. Default order: created_at descending, then
 * subscription_id descending.
 *
 * `GET /v1/me/subscriptions`
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#listMeSubscriptions
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listSubscriptions()
 */
    listSubscriptions(params?: MeListSubscriptionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerSubscriptionListResponse, BuyerSubscriptionListResponse>>;
    /** Iterate pages lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#listMeSubscriptions
     */
    listSubscriptionsPages(params?: MeListSubscriptionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerSubscriptionListResponse, BuyerSubscriptionListResponse>>;
    /** Iterate items lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#listMeSubscriptions
     */
    listSubscriptionsItems(params?: MeListSubscriptionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerSubscription>;
    /**
 * Lists the event tickets on the buyer's orders, newest first, with each ticket's admission code
 * for showing its QR code. Tickets are listed without a code after a name change, a code rotation,
 * or voiding. Admission codes go only to buyers Flint verified: a buyer session whose email Flint
 * confirmed (hosted sign-in or the paid checkout's sign-in), on orders whose buyer_email is that
 * email, or an order link from the paying checkout or emailed to the order's buyer_email. Merchant
 * access links, customer sessions created with an API key, and checkout links a merchant reads or
 * requests after payment list the tickets without admission codes; use rotate-code to deliver
 * tickets yourself. Default order: created_at descending, then ticket_id descending.
 *
 * `GET /v1/me/tickets`
 * @see https://developers.withflintpay.com/docs/api/customer-account#listMeTickets
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.me.listTickets()
 */
    listTickets(params?: MeListTicketsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerTicketListResponse, BuyerTicketListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeTickets
     */
    listTicketsPages(params?: MeListTicketsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<WithResponseInfo<BuyerTicketListResponse, BuyerTicketListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/customer-account#listMeTickets
     */
    listTicketsItems(params?: MeListTicketsParams, options?: _SdkWithoutIdempotency<RequestOptions<"customer">>): AsyncGenerator<BuyerTicket>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Pauses a subscription immediately. pause_duration_cycles counts delivery intervals
 * on prepaid subscriptions and billing intervals otherwise; omit it for an indefinite pause. A
 * pause with a duration resumes automatically at scheduled_resume_at. Repeating the stored pause
 * length returns the paused subscription; a different length returns ACTION_NOT_ALLOWED with
 * reason field_locked and param pause_duration_cycles and requires resuming first. A buyer's pause
 * follows the store's customer_account.buyer_capabilities. Send expected_version to reject a
 * concurrent change. A closed store is read-only: commerce changes fail with 409
 * ACTION_NOT_ALLOWED and reason terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/subscriptions/{subscription_id}/pause`
 * @param subscription_id Flint subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#pauseMeSubscription
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.pauseSubscription("sub_01KEZF7C00BVRE8YDBXQB74BBM", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    pauseSubscription(subscription_id: InputValue<string>, params?: MePauseSubscriptionParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerSubscription, BuyerSubscriptionResponse>>;
    /**
 * Deactivates a device and frees its slot. Requires a full customer session. Send an empty body or
 * {}. An activation that has already been released returns 409 ACTION_NOT_ALLOWED with reason
 * already_applied. A closed store is read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED
 * and reason terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/license-key-activations/{license_key_activation_id}/release`
 * @param license_key_activation_id The activation ID. Must be a valid ID with prefix lka_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#releaseMeLicenseKeyActivation
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.releaseLicenseKeyActivation("lka_01KEZF7C00NZEZVCZW3SRDMHTZ", {}, { idempotencyKey:
 * idempotencyKey })
 */
    releaseLicenseKeyActivation(license_key_activation_id: InputValue<string>, params?: MeReleaseLicenseKeyActivationParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerLicenseKeyActivation, BuyerLicenseKeyActivationResponse>>;
    /**
 * Requires a full customer session. Cards assigned to the buyer by `customer_id`, including refund
 * or Return store credit, appear automatically. Saving any other card requires its current code or
 * private recipient link. Purchase and delivery alone do not grant access. Replacing a code
 * invalidates saved access. Account access reveals only a masked code and grants no spending
 * authority. Removes this buyer's saved access without changing funds or other holders' access.
 * Owned cards and cards without current saved access return 404. Reusing the same idempotency key
 * replays the original removal snapshot without restoring saved access. Idempotency keys are
 * scoped to the buyer, merchant, environment, and operation. A replay cannot restore removed or
 * revoked saved access. A closed store is read-only: commerce changes fail with 409
 * ACTION_NOT_ALLOWED and reason terminal_status. Receipts and order history remain readable.
 *
 * `DELETE /v1/me/gift-cards/{gift_card_id}`
 * @param gift_card_id Flint gift card ID. Must be a valid ID with prefix gc_. Malformed IDs return
 * 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#removeMeGiftCard
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.removeGiftCard("gc_01KEZF7C00RT1618WYBM1Y94CG", {}, { idempotencyKey: idempotencyKey })
 */
    removeGiftCard(gift_card_id: InputValue<string>, params?: MeRemoveGiftCardParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerGiftCard, BuyerGiftCardResponse>>;
    /**
 * Starts a new billing period now and schedules the next charge one billing interval later. Ships
 * the renewal when the subscription has delivery. For subscriptions without delivery, Flint
 * credits unused paid item time against the charge. Available while the subscription is active on
 * a Flint-owned billing schedule (billing_schedule_owner is flint), is not set to cancel at the
 * end of its period, is not in a trial, and has no delivery hold or renewal in progress. The
 * subscription's payment method must be active and allow off-session charges. Requires a full
 * buyer session and an idempotency key. Send expected_version to reject concurrent changes. Retry
 * with the same key to recover the same attempt. Returns the subscription, renewal order, and
 * payment attempt, including when the payment is declined. Inspect
 * order_payment_attempt.last_payment_error for a failed payment. If card payment protection stops
 * the charge and the order closes unpaid, Flint records 409 ACTION_NOT_ALLOWED with reason
 * payment_not_started. Wait until details[0].resets_at when present before sending a new request.
 * When the store cannot accept payments, a new payment fails with 409 MERCHANT_NOT_READY and
 * reason processing_restricted for a restricted store or payment_account_disconnected for a
 * disconnected payments account. Changes billed at a future renewal remain available. A closed
 * store is read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason
 * terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/subscriptions/{subscription_id}/renew`
 * @param subscription_id Subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#renewMeSubscription
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.renewSubscription("sub_01KEZF7C00BVRE8YDBXQB74BBM", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    renewSubscription(subscription_id: InputValue<string>, params: MeRenewSubscriptionParams | undefined, options: _SdkRequiredIdempotency<RequestOptions<"customer">>): Promise<WithResponseInfo<BuyerSubscriptionRenewalResult, BuyerSubscriptionRenewalResultResponse>>;
    /**
 * Queues an email to the order's buyer email, or to the subscription customer when there is no
 * starting order. Returns the key's details with its last four characters. Requires a full
 * customer session. Send an empty body or {}. Pending and disabled keys cannot be resent. Email
 * delivery must be enabled and an address must be on file. Flint accepts one resend per key every
 * 60 seconds across buyer and merchant requests. A sooner request returns 429 with Retry-After.
 *
 * `POST /v1/me/license-keys/{license_key_id}/resend`
 * @param license_key_id The license key ID. Must be a valid ID with prefix lk_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#resendMeLicenseKey
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.resendLicenseKey("lk_01KEZF7C000QD7VJ83G43V0NSN", {}, { idempotencyKey: idempotencyKey
 * })
 */
    resendLicenseKey(license_key_id: InputValue<string>, params?: MeResendLicenseKeyParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerLicenseKey, BuyerLicenseKeyResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Asks Flint to resume a paused subscription. The request is accepted while the
 * subscription is still paused, with `resume_requested_at` set. Flint then makes it active, or
 * past_due while an overdue period is collected, and sends subscription.resumed. While prepaid
 * deliveries remain, resuming makes no charge and shifts later deliveries and the next charge by
 * the length of the pause. If Flint can't resume it, it stays paused, resume_requested_at clears,
 * and Flint sends subscription.updated. Any other status fails with `ACTION_NOT_ALLOWED`. To undo
 * a scheduled cancellation, PATCH the subscription with cancel_at_period_end set to false. When
 * the store cannot accept payments, a new payment fails with 409 MERCHANT_NOT_READY and reason
 * processing_restricted for a restricted store or payment_account_disconnected for a disconnected
 * payments account. Changes billed at a future renewal remain available. A closed store is
 * read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason terminal_status.
 * Receipts and order history remain readable.
 *
 * `POST /v1/me/subscriptions/{subscription_id}/resume`
 * @param subscription_id Flint subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#resumeMeSubscription
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.resumeSubscription("sub_01KEZF7C00BVRE8YDBXQB74BBM", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    resumeSubscription(subscription_id: InputValue<string>, params?: MeResumeSubscriptionParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerSubscription, BuyerSubscriptionResponse>>;
    /**
 * Ends one working store-reach remembered buyer for the current customer's email at this business.
 * Returns its final masked resource with no supported actions and without code_channel.
 * Flint-reach identities, another business's identities and ended identities return 404
 * RESOURCE_NOT_FOUND. Saved cards stay saved. Requires a full customer session. Accepts an empty
 * body or {}.
 *
 * `POST /v1/me/remembered-buyers/{remembered_buyer_id}/revoke`
 * @param remembered_buyer_id Remembered buyer to forget. Must be a valid ID with prefix rbuy_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#revokeMeRememberedBuyer
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.revokeRememberedBuyer("rbuy_01KEZF7C006G3NNTKE2C2ZTVM0", {}, { idempotencyKey:
 * idempotencyKey })
 */
    revokeRememberedBuyer(remembered_buyer_id: InputValue<string>, params?: MeRevokeRememberedBuyerParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerRememberedBuyer, BuyerRememberedBuyerResponse>>;
    /**
 * Signs out the current customer session using its current server-held secret, including after
 * expiry, after revocation, or after its parent buyer session or grant ended. Repeating the call
 * preserves revoked_at. A secret rotated away by refresh is invalid. Flint Account buyer sessions
 * remain independent.
 *
 * `POST /v1/me/session/revoke`
 * @see https://developers.withflintpay.com/docs/api/customer-account#revokeMeSession
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.revokeSession({}, { idempotencyKey: idempotencyKey })
 */
    revokeSession(params?: MeRevokeSessionParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerCustomerSession, BuyerCustomerSessionResponse>>;
    /**
 * Requires a full customer session. Cards assigned to the buyer by `customer_id`, including refund
 * or Return store credit, appear automatically. Saving any other card requires its current code or
 * private recipient link. Purchase and delivery alone do not grant access. Replacing a code
 * invalidates saved access. Account access reveals only a masked code and grants no spending
 * authority. Idempotency keys are scoped to the buyer, merchant, environment, and operation. A
 * replay cannot restore removed or revoked saved access. Generated and imported codes are
 * accepted. Repeated incorrect codes share a one-hour failure budget per buyer, IP address, and
 * merchant environment. A cooldown returns 429 RATE_LIMIT_EXCEEDED with Retry-After; starting a
 * new customer session does not reset it. Private recipient links remain usable during a code
 * cooldown. A closed store is read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and
 * reason terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/gift-cards`
 * @see https://developers.withflintpay.com/docs/api/customer-account#saveMeGiftCard
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.saveGiftCard({code: "0123456789AB1234", credential_type: "code"}, { idempotencyKey:
 * idempotencyKey })
 */
    saveGiftCard(params: MeSaveGiftCardParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerGiftCard, BuyerGiftCardResponse>>;
    /**
 * Queues a receipt email for one of your paid orders to the order's email. Requires Flint-managed
 * receipt delivery. Sending is limited to once every five minutes per order and normalized
 * recipient.
 *
 * `POST /v1/me/orders/{order_id}/send-receipt`
 * @param order_id Flint order ID. Must be a valid ID with prefix ord_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#sendMeOrderReceipt
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.sendOrderReceipt("ord_01KEZF7C0054GQKJ142A8X367A", {}, { idempotencyKey:
 * idempotencyKey })
 */
    sendOrderReceipt(order_id: InputValue<string>, params?: MeSendOrderReceiptParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerOrder, BuyerOrderResponse>>;
    /**
 * While prepaid deliveries remain, defers the next delivery and next charge by one delivery
 * interval without consuming a delivery. Otherwise skips the next renewal without charging or
 * shipping and moves the next billing date forward by one billing interval while preserving
 * billing_anchor_day, including in shorter months. Available when buyer skipping is enabled and
 * the subscription is active on a Flint-owned billing schedule (billing_schedule_owner is flint),
 * is not set to cancel at the end of its period, and is under the store's consecutive skip limit.
 * Requires a full buyer session. Send expected_version to reject concurrent changes. A closed
 * store is read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason
 * terminal_status. Receipts and order history remain readable.
 *
 * `POST /v1/me/subscriptions/{subscription_id}/skip-cycle`
 * @param subscription_id Subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#skipMeSubscriptionCycle
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.skipSubscriptionCycle("sub_01KEZF7C00BVRE8YDBXQB74BBM", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    skipSubscriptionCycle(subscription_id: InputValue<string>, params?: MeSkipSubscriptionCycleParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerSubscription, BuyerSubscriptionResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. Updates the current buyer's name or
 * phone, or withdraws their marketing consent. Manage billing and shipping addresses through
 * /v1/me/addresses. A closed store is read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED
 * and reason terminal_status. Receipts and order history remain readable.
 *
 * `PATCH /v1/me`
 * @see https://developers.withflintpay.com/docs/api/customer-account#updateMe
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.update({name: "Jordan Example"}, { idempotencyKey: idempotencyKey })
 */
    update(params: MeUpdateParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerCustomer, BuyerCustomerResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. The request cannot select a
 * customer_id. Changes the fields you send on one of the buyer's saved addresses. The address
 * field replaces the whole postal address. Send null for phone or label to remove it. Set
 * is_default_billing or is_default_shipping to true to make this address the default, or false to
 * clear a default it holds. Changing a default address also changes the matching address on the
 * buyer's customer profile. A closed store is read-only: commerce changes fail with 409
 * ACTION_NOT_ALLOWED and reason terminal_status. Receipts and order history remain readable.
 *
 * `PATCH /v1/me/addresses/{customer_address_id}`
 * @param customer_address_id Flint customer address ID. Must be a valid ID with prefix caddr_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/customer-account#updateMeAddress
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.updateAddress("caddr_01ARZ3NDEKTSV4RRFFQ69G5FAV", {label: "Home"}, { idempotencyKey:
 * idempotencyKey })
 */
    updateAddress(customer_address_id: InputValue<string>, params: MeUpdateAddressParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<CustomerAddress, CustomerAddressResponse>>;
    /**
 * Uses the customer identity fixed by the customer session. Turns the optional email categories in
 * the body on or off for the customer's current email at this merchant in the selected merchant
 * environment, and leaves the others as they are. The setting follows the email address, so it
 * also covers guest checkouts with the same email. A customer without an email has no email
 * preferences, and the change fails with `RESOURCE_NOT_FOUND`.
 *
 * `PATCH /v1/me/email-preferences`
 * @see https://developers.withflintpay.com/docs/api/customer-account#updateMeEmailPreferences
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.updateEmailPreferences({checkout_reminders: false}, { idempotencyKey: idempotencyKey })
 */
    updateEmailPreferences(params: MeUpdateEmailPreferencesParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<CustomerEmailPreferences, CustomerEmailPreferencesResponse>>;
    /**
 * Updates payment_method_id, cancel_at_period_end: false, scheduled_plan_change: null, delivery
 * and billing interval when the matching buyer action is available. If a retained card is
 * unusable, undoing cancellation requires a usable replacement in payment_method_id; otherwise
 * ACTION_NOT_ALLOWED has reason payment_method_required. Send billing_interval and
 * billing_interval_count together. Mixed changes commit atomically. A scoped card-update session
 * may send only payment_method_id and expected_version. Send expected_version to reject concurrent
 * changes. A card whose setup hasn't finished fails with `ACTION_NOT_ALLOWED` and reason
 * `status_not_reached`. Once setup finishes, send a new request with a new idempotency key. A
 * closed store is read-only: commerce changes fail with 409 ACTION_NOT_ALLOWED and reason
 * terminal_status. Receipts and order history remain readable.
 *
 * `PATCH /v1/me/subscriptions/{subscription_id}`
 * @param subscription_id Flint subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#updateMeSubscription
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.updateSubscription("sub_01ARZ3NDEKTSV4RRFFQ69G5FAV", {payment_method_id:
 * "pm_01ARZ3NDEKTSV4RRFFQ69G5FAV"}, { idempotencyKey: idempotencyKey })
 */
    updateSubscription(subscription_id: InputValue<string>, params: MeUpdateSubscriptionParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerSubscription, BuyerSubscriptionResponse>>;
    /**
 * Swaps a subscription line to an offered variant for future renewals. Requires a full buyer
 * session. Send expected_version to reject concurrent changes. The replacement must remain
 * deliverable to the subscription destination. A closed store is read-only: commerce changes fail
 * with 409 ACTION_NOT_ALLOWED and reason terminal_status. Receipts and order history remain
 * readable.
 *
 * `PATCH /v1/me/subscriptions/{subscription_id}/line-items/{subscription_line_item_id}`
 * @param subscription_id Subscription ID. Must be a valid ID with prefix sub_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @param subscription_line_item_id Subscription line item ID. Must be a valid ID with prefix sli_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/customer-account-subscriptions#updateMeSubscriptionLineItem
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.me.updateSubscriptionLineItem("sub_01ARZ3NDEKTSV4RRFFQ69G5FAV",
 * "sli_01ARZ3NDEKTSV4RRFFQ69G5FAV", {variant_id: "var_00000000000000000000000000"}, {
 * idempotencyKey: idempotencyKey })
 */
    updateSubscriptionLineItem(subscription_id: InputValue<string>, subscription_line_item_id: InputValue<string>, params: MeUpdateSubscriptionLineItemParams, options?: RequestOptions<"customer">): Promise<WithResponseInfo<BuyerSubscription, BuyerSubscriptionResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly me: MeResource;
}
