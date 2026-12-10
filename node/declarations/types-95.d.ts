import type { InputValue, Model } from '../runtime.js';
import type {
    InvoicePaymentDueInputNoneInput,
    InvoicePaymentDueInputPaymentTermsInput,
    InvoicePaymentDueRequestInput,
    InvoicePaymentOptionLimitRequestInput,
    InvoicePaymentPolicyRequestInput,
    InvoicePaymentTermCalculationDayOfMonthRequestInput,
    InvoicePaymentTermCalculationDayOfNextMonthRequestInput,
    InvoicePaymentTermCalculationDaysAfterMonthEndRequestInput,
    InvoicePaymentTermCalculationNetDaysRequestInput,
    InvoicePaymentTermCalculationOnReceiptRequestInput,
    InvoicePaymentTermCalculationRequestInput,
    InvoiceReminderPolicyInput,
    InvoiceReminderRuleInput
} from './types-39.js';
import type {
    InvoiceScheduleAmountSpecificationFixedRequestInput,
    InvoiceScheduleAmountSpecificationPercentageRequestInput,
    InvoiceScheduleAmountSpecificationRemainingBalanceRequestInput,
    InvoiceScheduleAmountSpecificationRequestInput,
    InvoiceScheduleDueWriteInput,
    InvoiceScheduleDueWriteAtIssueInput,
    InvoiceScheduleDueWriteDateInput,
    InvoiceScheduleDueWriteInvoiceDueDateInput,
    InvoiceScheduleEntryWriteInput,
    InvoiceScheduleEntryWriteBalanceInput,
    InvoiceScheduleEntryWriteDepositInput,
    InvoiceScheduleEntryWriteInstallmentInput,
    InvoiceSettingsPatchInput
} from './types-40.js';
import type {
    IssueCreditNoteRequestInput,
    IssueInvoiceRequestInput,
    LegalSettingsRequestInput,
    LicenseKeyConfigurationRequestInput
} from './types-41.js';
import type {
    LicenseKeyVersionRequestInput,
    LineItemFulfillmentOriginRequestModelInput,
    LineItemFulfillmentRequestModelInput,
    LinkCustomerGuestPurchasesRequestInput
} from './types-42.js';
import type {
    LocationCoordinateRequestInput,
    LookupEmailPreferencesRequestInput,
    LookupGiftCardRequestInput,
    LookupLicenseKeyRequestInput,
    LookupTicketRequestInput,
    LoyaltyEarningRuleCreateRequestInput,
    LoyaltyEarningRuleUpdateRequestInput,
    LoyaltyEarningScheduleRequestInput,
    LoyaltyEnrollmentEarningRuleCreateRequestInput,
    LoyaltyEnrollmentEarningRuleUpdateRequestInput,
    LoyaltyItemEarningRuleCreateRequestInput,
    LoyaltyItemEarningRuleUpdateRequestInput,
    LoyaltyOrderEarningRuleCreateRequestInput,
    LoyaltyOrderEarningRuleUpdateRequestInput,
    LoyaltyPointsNameRequestInput
} from './types-43.js';
import type {
    LoyaltyRewardAmountOffMethodRequestInput,
    LoyaltyRewardApplicationMethodRequestInput,
    LoyaltyRewardBuyXGetYMethodRequestInput,
    LoyaltyRewardDiscountRequestInput,
    LoyaltyRewardPercentOffMethodRequestInput,
    LoyaltyRewardPreviewRequestInput,
    LoyaltyRewardRefRequestInput,
    LoyaltySpendEarningRuleCreateRequestInput
} from './types-44.js';
import type {
    LoyaltySpendEarningRuleUpdateRequestInput,
    ManualDiscountRequestInput,
    MarkFulfillmentNoShowRequestInput,
    MarkFulfillmentPackedRequestInput,
    MarkFulfillmentPickedRequestInput,
    MarkFulfillmentPreparingRequestInput,
    MarkFulfillmentReadyRequestInput
} from './types-45.js';
export declare function makeInvoicePaymentDueInputNone(value: InputValue<InvoicePaymentDueInputNoneInput>): Model<InvoicePaymentDueInputNoneInput>;
export declare function makeInvoicePaymentDueInputPaymentTerms(value: InputValue<InvoicePaymentDueInputPaymentTermsInput>): Model<InvoicePaymentDueInputPaymentTermsInput>;
export declare function makeInvoicePaymentDueRequest(value: InputValue<InvoicePaymentDueRequestInput>): Model<InvoicePaymentDueRequestInput>;
export declare function makeInvoicePaymentOptionLimitRequest(value: InputValue<InvoicePaymentOptionLimitRequestInput>): Model<InvoicePaymentOptionLimitRequestInput>;
export declare function makeInvoicePaymentPolicyRequest(value: InputValue<InvoicePaymentPolicyRequestInput>): Model<InvoicePaymentPolicyRequestInput>;
export declare function makeInvoicePaymentTermCalculationDayOfMonthRequest(value: InputValue<InvoicePaymentTermCalculationDayOfMonthRequestInput>): Model<InvoicePaymentTermCalculationDayOfMonthRequestInput>;
export declare function makeInvoicePaymentTermCalculationDayOfNextMonthRequest(value: InputValue<InvoicePaymentTermCalculationDayOfNextMonthRequestInput>): Model<InvoicePaymentTermCalculationDayOfNextMonthRequestInput>;
export declare function makeInvoicePaymentTermCalculationDaysAfterMonthEndRequest(value: InputValue<InvoicePaymentTermCalculationDaysAfterMonthEndRequestInput>): Model<InvoicePaymentTermCalculationDaysAfterMonthEndRequestInput>;
export declare function makeInvoicePaymentTermCalculationNetDaysRequest(value: InputValue<InvoicePaymentTermCalculationNetDaysRequestInput>): Model<InvoicePaymentTermCalculationNetDaysRequestInput>;
export declare function makeInvoicePaymentTermCalculationOnReceiptRequest(value: InputValue<InvoicePaymentTermCalculationOnReceiptRequestInput>): Model<InvoicePaymentTermCalculationOnReceiptRequestInput>;
export declare function makeInvoicePaymentTermCalculationRequest(value: InputValue<InvoicePaymentTermCalculationRequestInput>): Model<InvoicePaymentTermCalculationRequestInput>;
export declare function makeInvoiceReminderPolicy(value: InputValue<InvoiceReminderPolicyInput>): Model<InvoiceReminderPolicyInput>;
export declare function makeInvoiceReminderRule(value: InputValue<InvoiceReminderRuleInput>): Model<InvoiceReminderRuleInput>;
export declare function makeInvoiceScheduleAmountSpecificationFixedRequest(value: InputValue<InvoiceScheduleAmountSpecificationFixedRequestInput>): Model<InvoiceScheduleAmountSpecificationFixedRequestInput>;
export declare function makeInvoiceScheduleAmountSpecificationPercentageRequest(value: InputValue<InvoiceScheduleAmountSpecificationPercentageRequestInput>): Model<InvoiceScheduleAmountSpecificationPercentageRequestInput>;
export declare function makeInvoiceScheduleAmountSpecificationRemainingBalanceRequest(value: InputValue<InvoiceScheduleAmountSpecificationRemainingBalanceRequestInput>): Model<InvoiceScheduleAmountSpecificationRemainingBalanceRequestInput>;
export declare function makeInvoiceScheduleAmountSpecificationRequest(value: InputValue<InvoiceScheduleAmountSpecificationRequestInput>): Model<InvoiceScheduleAmountSpecificationRequestInput>;
export declare function makeInvoiceScheduleDueWrite(value: InputValue<InvoiceScheduleDueWriteInput>): Model<InvoiceScheduleDueWriteInput>;
export declare function makeInvoiceScheduleDueWriteAtIssue(value: InputValue<InvoiceScheduleDueWriteAtIssueInput>): Model<InvoiceScheduleDueWriteAtIssueInput>;
export declare function makeInvoiceScheduleDueWriteDate(value: InputValue<InvoiceScheduleDueWriteDateInput>): Model<InvoiceScheduleDueWriteDateInput>;
export declare function makeInvoiceScheduleDueWriteInvoiceDueDate(value: InputValue<InvoiceScheduleDueWriteInvoiceDueDateInput>): Model<InvoiceScheduleDueWriteInvoiceDueDateInput>;
export declare function makeInvoiceScheduleEntryWrite(value: InputValue<InvoiceScheduleEntryWriteInput>): Model<InvoiceScheduleEntryWriteInput>;
export declare function makeInvoiceScheduleEntryWriteBalance(value: InputValue<InvoiceScheduleEntryWriteBalanceInput>): Model<InvoiceScheduleEntryWriteBalanceInput>;
export declare function makeInvoiceScheduleEntryWriteDeposit(value: InputValue<InvoiceScheduleEntryWriteDepositInput>): Model<InvoiceScheduleEntryWriteDepositInput>;
export declare function makeInvoiceScheduleEntryWriteInstallment(value: InputValue<InvoiceScheduleEntryWriteInstallmentInput>): Model<InvoiceScheduleEntryWriteInstallmentInput>;
export declare function makeInvoiceSettingsPatch(value: InputValue<InvoiceSettingsPatchInput>): Model<InvoiceSettingsPatchInput>;
export declare function makeIssueCreditNoteRequest(value: InputValue<IssueCreditNoteRequestInput>): Model<IssueCreditNoteRequestInput>;
export declare function makeIssueInvoiceRequest(value: InputValue<IssueInvoiceRequestInput>): Model<IssueInvoiceRequestInput>;
export declare function makeLegalSettingsRequest(value: InputValue<LegalSettingsRequestInput>): Model<LegalSettingsRequestInput>;
export declare function makeLicenseKeyConfigurationRequest(value: InputValue<LicenseKeyConfigurationRequestInput>): Model<LicenseKeyConfigurationRequestInput>;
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
