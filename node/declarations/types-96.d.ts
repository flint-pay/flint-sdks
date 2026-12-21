import type { InputValue, Model } from '../runtime.js';
import type {
    LicenseKeyVersionRequestInput,
    LineItemFulfillmentOriginRequestModelInput,
    LineItemFulfillmentRequestModelInput
} from './types-42.js';
import type {
    LinkCustomerGuestPurchasesRequestInput,
    LocationCoordinateRequestInput,
    LookupEmailPreferencesRequestInput,
    LookupGiftCardRequestInput,
    LookupLicenseKeyRequestInput,
    LookupTicketRequestInput,
    LoyaltyEarningRuleCreateRequestInput,
    LoyaltyEarningRuleUpdateRequestInput,
    LoyaltyEarningScheduleRequestInput,
    LoyaltyEnrollmentEarningRuleCreateRequestInput,
    LoyaltyEnrollmentEarningRuleUpdateRequestInput
} from './types-43.js';
import type {
    LoyaltyItemEarningRuleCreateRequestInput,
    LoyaltyItemEarningRuleUpdateRequestInput,
    LoyaltyOrderEarningRuleCreateRequestInput,
    LoyaltyOrderEarningRuleUpdateRequestInput,
    LoyaltyPointsNameRequestInput,
    LoyaltyRewardAmountOffMethodRequestInput,
    LoyaltyRewardApplicationMethodRequestInput,
    LoyaltyRewardBuyXGetYMethodRequestInput,
    LoyaltyRewardDiscountRequestInput,
    LoyaltyRewardPercentOffMethodRequestInput,
    LoyaltyRewardPreviewRequestInput
} from './types-44.js';
import type {
    LoyaltyRewardRefRequestInput,
    LoyaltySpendEarningRuleCreateRequestInput,
    LoyaltySpendEarningRuleUpdateRequestInput,
    ManualDiscountRequestInput,
    MarkFulfillmentNoShowRequestInput,
    MarkFulfillmentPackedRequestInput,
    MarkFulfillmentPickedRequestInput,
    MarkFulfillmentPreparingRequestInput,
    MarkFulfillmentReadyRequestInput,
    MarkPackageDeliveredRequestInput,
    MarkPackageDeliveryAttemptedRequestInput,
    MarkPackageExceptionRequestInput,
    MarkPackageInTransitRequestInput,
    MarkPackageOutForDeliveryRequestInput,
    MarkPackagePackedRequestInput,
    MarkPackageReturnedRequestInput,
    MarkPackageShippedRequestInput,
    MarketingConsentGrantRequestInput,
    MarketingConsentRequestInput,
    MarketingConsentWithdrawalRequestInput
} from './types-45.js';
import type {
    MerchantAccountSessionCreateRequestInput,
    MerchantAccountSessionRefreshRequestInput,
    MerchantSignupOwnerRequestInput
} from './types-47.js';
import type {
    MerchantSignupTermsAcceptanceRequestInput,
    MerchantSignupVersionRequestInput,
    MetadataPatchRequestInput,
    MetadataRequestInput,
    ModifierOverrideRequestInput,
    ModifierRequestInput,
    ModifierSetGroupInputExistingInput,
    ModifierSetGroupInputInlineInput,
    ModifierSetGroupRequestInput
} from './types-48.js';
import type {
    MoneyValueInput,
    OAuthRevokeRequestInput,
    OAuthTokenRequestInput,
    OAuthTokenRequestAuthorizationCodeInput,
    OAuthTokenRequestClientCredentialsInput,
    OAuthTokenRequestDeviceCodeInput,
    OAuthTokenRequestRefreshTokenInput
} from './types-49.js';
export declare function makeLicenseKeyVersionRequest(value: InputValue<LicenseKeyVersionRequestInput>): Model<LicenseKeyVersionRequestInput>;
export declare function makeLineItemFulfillmentOriginRequestModel(value: InputValue<LineItemFulfillmentOriginRequestModelInput>): Model<LineItemFulfillmentOriginRequestModelInput>;
export declare function makeLineItemFulfillmentRequestModel(value: InputValue<LineItemFulfillmentRequestModelInput>): Model<LineItemFulfillmentRequestModelInput>;
export declare function makeLinkCustomerGuestPurchasesRequest(value: InputValue<LinkCustomerGuestPurchasesRequestInput>): Model<LinkCustomerGuestPurchasesRequestInput>;
export declare function makeLocationCoordinateRequest(value: InputValue<LocationCoordinateRequestInput>): Model<LocationCoordinateRequestInput>;
export declare function makeLookupEmailPreferencesRequest(value: InputValue<LookupEmailPreferencesRequestInput>): Model<LookupEmailPreferencesRequestInput>;
export declare function makeLookupGiftCardRequest(value: InputValue<LookupGiftCardRequestInput>): Model<LookupGiftCardRequestInput>;
export declare function makeLookupLicenseKeyRequest(value: InputValue<LookupLicenseKeyRequestInput>): Model<LookupLicenseKeyRequestInput>;
export declare function makeLookupTicketRequest(value: InputValue<LookupTicketRequestInput>): Model<LookupTicketRequestInput>;
export declare function makeLoyaltyEarningRuleCreateRequest(value: InputValue<Exclude<LoyaltyEarningRuleCreateRequestInput & object, readonly unknown[]>>): Model<Exclude<LoyaltyEarningRuleCreateRequestInput & object, readonly unknown[]>>;
export declare function makeLoyaltyEarningRuleCreateRequest(value: InputValue<LoyaltyEarningRuleCreateRequestInput>): Model<LoyaltyEarningRuleCreateRequestInput>;
export declare function makeLoyaltyEarningRuleUpdateRequest(value: InputValue<Exclude<LoyaltyEarningRuleUpdateRequestInput & object, readonly unknown[]>>): Model<Exclude<LoyaltyEarningRuleUpdateRequestInput & object, readonly unknown[]>>;
export declare function makeLoyaltyEarningRuleUpdateRequest(value: InputValue<LoyaltyEarningRuleUpdateRequestInput>): Model<LoyaltyEarningRuleUpdateRequestInput>;
export declare function makeLoyaltyEarningScheduleRequest(value: InputValue<LoyaltyEarningScheduleRequestInput>): Model<LoyaltyEarningScheduleRequestInput>;
export declare function makeLoyaltyEnrollmentEarningRuleCreateRequest(value: InputValue<LoyaltyEnrollmentEarningRuleCreateRequestInput>): Model<LoyaltyEnrollmentEarningRuleCreateRequestInput>;
export declare function makeLoyaltyEnrollmentEarningRuleUpdateRequest(value: InputValue<LoyaltyEnrollmentEarningRuleUpdateRequestInput>): Model<LoyaltyEnrollmentEarningRuleUpdateRequestInput>;
export declare function makeLoyaltyItemEarningRuleCreateRequest(value: InputValue<LoyaltyItemEarningRuleCreateRequestInput>): Model<LoyaltyItemEarningRuleCreateRequestInput>;
export declare function makeLoyaltyItemEarningRuleUpdateRequest(value: InputValue<LoyaltyItemEarningRuleUpdateRequestInput>): Model<LoyaltyItemEarningRuleUpdateRequestInput>;
export declare function makeLoyaltyOrderEarningRuleCreateRequest(value: InputValue<LoyaltyOrderEarningRuleCreateRequestInput>): Model<LoyaltyOrderEarningRuleCreateRequestInput>;
export declare function makeLoyaltyOrderEarningRuleUpdateRequest(value: InputValue<LoyaltyOrderEarningRuleUpdateRequestInput>): Model<LoyaltyOrderEarningRuleUpdateRequestInput>;
export declare function makeLoyaltyPointsNameRequest(value: InputValue<LoyaltyPointsNameRequestInput>): Model<LoyaltyPointsNameRequestInput>;
export declare function makeLoyaltyRewardAmountOffMethodRequest(value: InputValue<LoyaltyRewardAmountOffMethodRequestInput>): Model<LoyaltyRewardAmountOffMethodRequestInput>;
export declare function makeLoyaltyRewardApplicationMethodRequest(value: InputValue<Exclude<LoyaltyRewardApplicationMethodRequestInput & object, readonly unknown[]>>): Model<Exclude<LoyaltyRewardApplicationMethodRequestInput & object, readonly unknown[]>>;
export declare function makeLoyaltyRewardApplicationMethodRequest(value: InputValue<LoyaltyRewardApplicationMethodRequestInput>): Model<LoyaltyRewardApplicationMethodRequestInput>;
export declare function makeLoyaltyRewardBuyXGetYMethodRequest(value: InputValue<LoyaltyRewardBuyXGetYMethodRequestInput>): Model<LoyaltyRewardBuyXGetYMethodRequestInput>;
export declare function makeLoyaltyRewardDiscountRequest(value: InputValue<LoyaltyRewardDiscountRequestInput>): Model<LoyaltyRewardDiscountRequestInput>;
export declare function makeLoyaltyRewardPercentOffMethodRequest(value: InputValue<LoyaltyRewardPercentOffMethodRequestInput>): Model<LoyaltyRewardPercentOffMethodRequestInput>;
export declare function makeLoyaltyRewardPreviewRequest(value: InputValue<LoyaltyRewardPreviewRequestInput>): Model<LoyaltyRewardPreviewRequestInput>;
export declare function makeLoyaltyRewardRefRequest(value: InputValue<LoyaltyRewardRefRequestInput>): Model<LoyaltyRewardRefRequestInput>;
export declare function makeLoyaltySpendEarningRuleCreateRequest(value: InputValue<LoyaltySpendEarningRuleCreateRequestInput>): Model<LoyaltySpendEarningRuleCreateRequestInput>;
export declare function makeLoyaltySpendEarningRuleUpdateRequest(value: InputValue<LoyaltySpendEarningRuleUpdateRequestInput>): Model<LoyaltySpendEarningRuleUpdateRequestInput>;
export declare function makeManualDiscountRequest(value: InputValue<ManualDiscountRequestInput>): Model<ManualDiscountRequestInput>;
export declare function makeMarkFulfillmentNoShowRequest(value: InputValue<MarkFulfillmentNoShowRequestInput>): Model<MarkFulfillmentNoShowRequestInput>;
export declare function makeMarkFulfillmentPackedRequest(value: InputValue<MarkFulfillmentPackedRequestInput>): Model<MarkFulfillmentPackedRequestInput>;
export declare function makeMarkFulfillmentPickedRequest(value: InputValue<MarkFulfillmentPickedRequestInput>): Model<MarkFulfillmentPickedRequestInput>;
export declare function makeMarkFulfillmentPreparingRequest(value: InputValue<MarkFulfillmentPreparingRequestInput>): Model<MarkFulfillmentPreparingRequestInput>;
export declare function makeMarkFulfillmentReadyRequest(value: InputValue<MarkFulfillmentReadyRequestInput>): Model<MarkFulfillmentReadyRequestInput>;
export declare function makeMarkPackageDeliveredRequest(value: InputValue<MarkPackageDeliveredRequestInput>): Model<MarkPackageDeliveredRequestInput>;
export declare function makeMarkPackageDeliveryAttemptedRequest(value: InputValue<MarkPackageDeliveryAttemptedRequestInput>): Model<MarkPackageDeliveryAttemptedRequestInput>;
export declare function makeMarkPackageExceptionRequest(value: InputValue<MarkPackageExceptionRequestInput>): Model<MarkPackageExceptionRequestInput>;
export declare function makeMarkPackageInTransitRequest(value: InputValue<MarkPackageInTransitRequestInput>): Model<MarkPackageInTransitRequestInput>;
export declare function makeMarkPackageOutForDeliveryRequest(value: InputValue<MarkPackageOutForDeliveryRequestInput>): Model<MarkPackageOutForDeliveryRequestInput>;
export declare function makeMarkPackagePackedRequest(value: InputValue<MarkPackagePackedRequestInput>): Model<MarkPackagePackedRequestInput>;
export declare function makeMarkPackageReturnedRequest(value: InputValue<MarkPackageReturnedRequestInput>): Model<MarkPackageReturnedRequestInput>;
export declare function makeMarkPackageShippedRequest(value: InputValue<MarkPackageShippedRequestInput>): Model<MarkPackageShippedRequestInput>;
export declare function makeMarketingConsentGrantRequest(value: InputValue<MarketingConsentGrantRequestInput>): Model<MarketingConsentGrantRequestInput>;
export declare function makeMarketingConsentRequest(value: InputValue<MarketingConsentRequestInput>): Model<MarketingConsentRequestInput>;
export declare function makeMarketingConsentWithdrawalRequest(value: InputValue<MarketingConsentWithdrawalRequestInput>): Model<MarketingConsentWithdrawalRequestInput>;
export declare function makeMerchantAccountSessionCreateRequest(value: InputValue<MerchantAccountSessionCreateRequestInput>): Model<MerchantAccountSessionCreateRequestInput>;
export declare function makeMerchantAccountSessionRefreshRequest(value: InputValue<MerchantAccountSessionRefreshRequestInput>): Model<MerchantAccountSessionRefreshRequestInput>;
export declare function makeMerchantSignupOwnerRequest(value: InputValue<MerchantSignupOwnerRequestInput>): Model<MerchantSignupOwnerRequestInput>;
export declare function makeMerchantSignupTermsAcceptanceRequest(value: InputValue<MerchantSignupTermsAcceptanceRequestInput>): Model<MerchantSignupTermsAcceptanceRequestInput>;
export declare function makeMerchantSignupVersionRequest(value: InputValue<MerchantSignupVersionRequestInput>): Model<MerchantSignupVersionRequestInput>;
export declare function makeMetadataPatchRequest(value: InputValue<MetadataPatchRequestInput>): Model<MetadataPatchRequestInput>;
export declare function makeMetadataRequest(value: InputValue<MetadataRequestInput>): Model<MetadataRequestInput>;
export declare function makeModifierOverrideRequest(value: InputValue<ModifierOverrideRequestInput>): Model<ModifierOverrideRequestInput>;
export declare function makeModifierRequest(value: InputValue<ModifierRequestInput>): Model<ModifierRequestInput>;
export declare function makeModifierSetGroupInputExisting(value: InputValue<ModifierSetGroupInputExistingInput>): Model<ModifierSetGroupInputExistingInput>;
export declare function makeModifierSetGroupInputInline(value: InputValue<ModifierSetGroupInputInlineInput>): Model<ModifierSetGroupInputInlineInput>;
export declare function makeModifierSetGroupRequest(value: InputValue<ModifierSetGroupRequestInput>): Model<ModifierSetGroupRequestInput>;
export declare function makeMoneyValue(value: InputValue<MoneyValueInput>): Model<MoneyValueInput>;
export declare function makeOAuthRevokeRequest(value: InputValue<OAuthRevokeRequestInput>): Model<OAuthRevokeRequestInput>;
export declare function makeOAuthTokenRequest(value: InputValue<OAuthTokenRequestInput>): Model<OAuthTokenRequestInput>;
export declare function makeOAuthTokenRequestAuthorizationCode(value: InputValue<OAuthTokenRequestAuthorizationCodeInput>): Model<OAuthTokenRequestAuthorizationCodeInput>;
export declare function makeOAuthTokenRequestClientCredentials(value: InputValue<OAuthTokenRequestClientCredentialsInput>): Model<OAuthTokenRequestClientCredentialsInput>;
export declare function makeOAuthTokenRequestDeviceCode(value: InputValue<OAuthTokenRequestDeviceCodeInput>): Model<OAuthTokenRequestDeviceCodeInput>;
export declare function makeOAuthTokenRequestRefreshToken(value: InputValue<OAuthTokenRequestRefreshTokenInput>): Model<OAuthTokenRequestRefreshTokenInput>;
