import type { AddressPreviousAttributes, ApiKeyCreatedEvent, ApiKeyRevokedEvent, ApiKeyUpdatedEvent } from './types-0.js';
import type {
    ExpandedCustomerSummaryPreviousAttributes,
    ExpandedOrderSummaryPreviousAttributes,
    DisputesAcceptParams,
    DisputeUpdatedEvent,
    DisputeWonEvent,
    EnvironmentGrantCreatedEvent,
    EnvironmentGrantRevokedEvent,
    EnvironmentGrantUpdatedEvent,
    ExpandedCustomerSummary,
    ExpandedOrderSummary
} from './types-28.js';
import type {
    InvoiceCollectionPreviousAttributes,
    Invoice,
    InventoryTransferReturnedEvent,
    InventoryTransferUpdatedEvent,
    InvoiceCollectionBlockResolvedEvent,
    InvoiceCollectionBlockedEvent,
    InvoiceCreatedEvent,
    InvoiceCreditedEvent,
    InvoiceDeliveryAttemptFailedEvent,
    InvoiceDeliveryAttemptSentEvent,
    InvoiceDeliveryAttemptSuppressedEvent
} from './types-37.js';
import type {
    InvoiceLateFeePreviousAttributes,
    InvoiceIssueFailedEvent,
    InvoiceIssuedEvent,
    InvoiceLateFeeAssessedEvent,
    InvoiceLateFeeDueEvent,
    InvoiceLateFeeWaivedEvent,
    InvoiceManualPaymentCreatedEvent,
    InvoiceManualPaymentReversedEvent,
    InvoiceMarkedUncollectibleEvent,
    InvoiceOverdueEvent,
    InvoicePaidEvent,
    InvoicePartiallyPaidEvent,
    InvoicePartiallyRefundedEvent,
    InvoicePaymentAttemptCanceledEvent,
    InvoicePaymentAttemptExpiredEvent
} from './types-38.js';
import type {
    InvoicePaymentDuePreviousAttributes,
    InvoicePaymentTermsSnapshotPreviousAttributes,
    InvoicePaymentAttemptFailedEvent,
    InvoicePaymentAttemptProcessingEvent,
    InvoicePaymentAttemptSucceededEvent
} from './types-39.js';
import type {
    InvoiceScheduleEntryPreviousAttributes,
    InvoiceSettlementAmountsPreviousAttributes,
    InvoiceSnapshotPreviousAttributes,
    InvoiceRefundedEvent,
    InvoiceReminderDueEvent,
    InvoiceReopenedEvent,
    InvoiceSentEvent,
    InvoiceUpdatedEvent
} from './types-40.js';
import type {
    MetadataMap,
    MerchantWebhookEnvelope,
    MerchantUpdatedEvent,
    ModifierGroupArchivedEvent,
    ModifierGroupCreatedEvent,
    ModifierGroupUpdatedEvent,
    ModifierSetArchivedEvent,
    ModifierSetCreatedEvent
} from './types-48.js';
import type {
    PartnerWebhookEnvelope,
    PartnerAppPlatformApprovedEvent,
    PartnerAppPlatformLimitedEvent,
    PartnerAppPlatformRejectedEvent,
    PartnerAppUpdatedEvent
} from './types-55.js';
import type {
    PlatformFeeRulePreviousAttributes,
    PlatformFeeCanceledEvent,
    PlatformFeeCreatedEvent,
    PlatformFeePayoutCreatedEvent,
    PlatformFeePayoutFailedEvent,
    PlatformFeePayoutSucceededEvent,
    PlatformFeeSucceededEvent,
    PlatformFeeUpdatedEvent,
    PriceListArchivedEvent,
    PriceListCreatedEvent,
    PoolLicenseKeyConfiguration,
    PoolLicenseKeyConfigurationPreviousAttributes,
    PoolLicenseKeyConfigurationRequest,
    PoolLicenseKeyConfigurationRequestInput
} from './types-61.js';
import type {
    PricingAmountsPreviousAttributes,
    PriceListUpdatedEvent,
    ProductArchivedEvent,
    ProductCreatedEvent,
    ProductUpdatedEvent,
    ProductVariantArchivedEvent,
    ProductVariantCreatedEvent
} from './types-62.js';
import type { WebhookInvoice } from './types-86.js';
import type { InputValue } from '../runtime.js';
import type { CollectInvoiceRequestInput, CheckoutSessionUpdatedEvent } from './types-8.js';
import type {
    AssessInvoiceLateFeeRequestInput,
    BalanceTransactionCreatedEvent,
    BalanceTransactionUpdatedEvent,
    BalanceUpdatedEvent,
    BundleArchivedEvent,
    BundleCreatedEvent
} from './types-1.js';
import type {
    CreateInvoiceManualPaymentRequestInput,
    CreateInvoiceRequestInput,
    CreateLicenseKeyActivationRequestInput
} from './types-12.js';
import type { CustomersListAddressesParams, CustomerUpdatedEvent } from './types-19.js';
import type {
    CreditNotesListAllocationsParams,
    CreditNoteIssueAllocationRequest,
    CreditNoteRefundRequest,
    CreditNoteIssueAllocationRequestInput,
    CreditNoteRefundRequestInput,
    CreditNoteIssuedEvent,
    CreditNoteUpdatedEvent,
    CreditNoteVoidedEvent,
    CustomDomainArchivedEvent,
    CustomDomainUpdatedEvent
} from './types-17.js';
import type {
    ResourceVersionRequestInput,
    ResponseMeta,
    ReturnCanceledEvent,
    ReturnCompletedEvent,
    ReturnCreatedEvent,
    ReturnDecisionRecordedEvent
} from './types-68.js';
import type { ReverseInvoiceManualPaymentRequestInput, ReturnUpdatedEvent } from './types-72.js';
import type { UpdateInvoiceRequestInput } from './types-83.js';
import type { WaiveInvoiceLateFeeRequestInput } from './types-85.js';
import type {
    CreditNote,
    CreditNoteAllocation,
    CreditNoteAllocationCreatedEvent,
    CreditNoteAllocationReversedEvent,
    CreditNoteBalanceUpdatedEvent,
    CreditNoteCreatedEvent
} from './types-16.js';
import type {
    Refund,
    RefundCreatedEvent,
    RefundFailedEvent,
    RefundPartiallySucceededEvent,
    RefundSucceededEvent
} from './types-66.js';
import type { BundleUpdatedEvent } from './types-2.js';
import type { CategoryCreatedEvent, CategoryDeletedEvent, CategoryUpdatedEvent } from './types-6.js';
import type {
    CheckoutSessionClosedEvent,
    CheckoutSessionCreatedEvent,
    CheckoutSessionExpiredEvent,
    CheckoutSessionInvalidatedEvent,
    CheckoutSessionPaidEvent,
    CheckoutSessionPartiallyPaidEvent,
    CheckoutSessionPlacedEvent
} from './types-7.js';
import type {
    CustomerCreatedEvent,
    CustomerDeletedEvent,
    CustomerDeletionRequestCompletedEvent,
    CustomerDeletionRequestCreatedEvent,
    CustomerDeletionRequestFailedEvent,
    CustomerDeletionRequestProcessingEvent,
    CustomerDeletionRequestRejectedEvent,
    CustomerEmailPreferencesUpdatedEvent
} from './types-18.js';
import type {
    DeliveryLocationSetArchivedEvent,
    DeliveryLocationSetCreatedEvent,
    DeliveryLocationSetUpdatedEvent,
    DeliveryMethodActivatedEvent,
    DeliveryMethodArchivedEvent,
    DeliveryMethodCreatedEvent,
    DeliveryMethodDeactivatedEvent
} from './types-21.js';
import type { DeliveryMethodUpdatedEvent } from './types-22.js';
import type { DeliveryProfileArchivedEvent, DeliveryProfileCreatedEvent } from './types-23.js';
import type {
    DeliveryProfileUpdatedEvent,
    DeliveryRateCallbackActivatedEvent,
    DeliveryRateCallbackArchivedEvent,
    DeliveryRateCallbackCreatedEvent,
    DeliveryRateCallbackDeactivatedEvent
} from './types-24.js';
import type { DeliveryRateCallbackUpdatedEvent, DeliveryRevocationCreatedEvent } from './types-25.js';
import type { DeliverySelectionCommittedEvent, DeliveryZoneArchivedEvent, DeliveryZoneCreatedEvent } from './types-26.js';
import type {
    DeliveryZoneUpdatedEvent,
    DisputeCreatedEvent,
    DisputeInquiryClosedEvent,
    DisputeLostEvent,
    DisputeNeedsResponseEvent,
    DisputePreventedEvent
} from './types-27.js';
import type {
    FraudWarningCreatedEvent,
    FraudWarningUpdatedEvent,
    FulfillmentCanceledEvent,
    FulfillmentCompletedEvent,
    FulfillmentCreatedEvent,
    FulfillmentEventCreatedEvent,
    FulfillmentFailedEvent
} from './types-29.js';
import type {
    FulfillmentUpdatedEvent,
    GiftCardCreatedEvent,
    GeneratedLicenseKeyConfiguration,
    GeneratedLicenseKeyConfigurationPreviousAttributes,
    GeneratedLicenseKeyConfigurationRequest,
    GeneratedLicenseKeyConfigurationRequestInput
} from './types-30.js';
import type {
    GiftCardImportAllowanceCanceledEvent,
    GiftCardImportAllowanceCreatedEvent,
    GiftCardImportAllowanceExpiredEvent,
    GiftCardImportAllowanceUsedUpEvent,
    GiftCardLoadCreatedEvent,
    GiftCardLoadUpdatedEvent,
    GiftCardNotificationCreatedEvent,
    GiftCardNotificationUpdatedEvent
} from './types-31.js';
import type {
    GiftCardRedemptionCreatedEvent,
    GiftCardRedemptionUpdatedEvent,
    GiftCardTransactionCreatedEvent,
    GiftCardUpdatedEvent
} from './types-32.js';
import type { ImportCanceledEvent, ImportCompletedEvent } from './types-33.js';
import type { InventoryCountAppliedEvent, InventoryCountUpdatedEvent } from './types-34.js';
import type {
    InventoryLevelShortageDetectedEvent,
    InventoryLevelUpdatedEvent,
    InventoryReceiptCreatedEvent,
    InventoryReservationActionRequiredEvent,
    InventoryReservationAtRiskEvent,
    InventoryReservationClosedEvent,
    InventoryReservationCommittedEvent,
    InventoryReservationConsumedEvent,
    InventoryReservationCreatedEvent,
    InventoryReservationHoldExpiredEvent
} from './types-35.js';
import type {
    InventoryReservationReleasedEvent,
    InventoryReservationUpdatedEvent,
    InventoryTransferClosedEvent,
    InventoryTransferDepartedEvent,
    InventoryTransferLostEvent,
    InventoryTransferReceivedEvent
} from './types-36.js';
import type {
    LicenseKeyPoolArchivedEvent,
    LicenseKeyPoolCreatedEvent,
    LicenseKeyPoolLowStockEvent,
    LicenseKeyPoolOutOfStockEvent,
    LicenseKeyPoolUpdatedEvent,
    LicenseKeyUpdatedEvent,
    LicenseKeyRestriction,
    LicenseKeyRestrictionPreviousAttributes
} from './types-42.js';
import type { LoyaltyAccountArchivedEvent, LoyaltyAccountCreatedEvent, LoyaltyAccountUpdatedEvent } from './types-43.js';
import type {
    LoyaltyProgramArchivedEvent,
    LoyaltyProgramCreatedEvent,
    LoyaltyProgramUpdatedEvent,
    LoyaltyRewardArchivedEvent,
    LoyaltyRewardCreatedEvent
} from './types-44.js';
import type { LoyaltyRewardUpdatedEvent, LoyaltyTransactionCreatedEvent } from './types-45.js';
import type {
    MerchantBillingBalanceUpdatedEvent,
    MerchantBillingInvoiceIssuedEvent,
    MerchantBillingInvoiceUpdatedEvent,
    MerchantReadinessUpdatedEvent
} from './types-47.js';
import type { ModifierSetUpdatedEvent } from './types-49.js';
import type { OrderClosedEvent, OrderCreatedEvent, OrderEditCanceledEvent, OrderEditCompletedEvent } from './types-50.js';
import type {
    OrderEditCreatedEvent,
    OrderEditUpdatedEvent,
    OrderInventoryExceptionCreatedEvent,
    OrderInventoryExceptionResolvedEvent
} from './types-51.js';
import type {
    OrderPaidEvent,
    OrderPartiallyPaidEvent,
    OrderPartiallyRefundedEvent,
    OrderPlacedOnAccountEvent,
    OrderRefundedEvent
} from './types-52.js';
import type { OrderUpdatedEvent } from './types-53.js';
import type {
    PackageCreatedEvent,
    PackageUpdatedEvent,
    PartnerAppInstallCreatedEvent,
    PartnerAppInstallPermissionsUpdatedEvent,
    PartnerAppInstallRevokedEvent,
    PartnerAppInstallUpdatedEvent
} from './types-54.js';
import type {
    PaymentIntentAuthorizationExpiringEvent,
    PaymentIntentCanceledEvent,
    PaymentIntentCreatedEvent,
    PaymentIntentExpiredEvent,
    PaymentIntentFulfillmentHoldUpdatedEvent,
    PaymentIntentPaymentFailedEvent,
    PaymentIntentProcessingEvent
} from './types-56.js';
import type {
    PaymentIntentRequiresActionEvent,
    PaymentIntentRequiresCaptureEvent,
    PaymentIntentSucceededEvent,
    PaymentIntentUpdatedEvent,
    PaymentLinkCreatedEvent
} from './types-57.js';
import type {
    PaymentLinkUpdatedEvent,
    PaymentMethodActivatedEvent,
    PaymentMethodArchivedEvent,
    PaymentMethodFailedEvent,
    PaymentMethodUpdatedEvent
} from './types-58.js';
import type {
    PaymentReviewClosedEvent,
    PaymentReviewOpenedEvent,
    PaymentReviewReopenedEvent,
    PaymentSplitCanceledEvent,
    PaymentSplitCreatedEvent,
    PaymentSplitFailedEvent
} from './types-59.js';
import type {
    PaymentSplitSucceededEvent,
    PaymentSplitUpdatedEvent,
    PayoutCanceledEvent,
    PayoutCreatedEvent,
    PayoutDestinationArchivedEvent,
    PayoutDestinationCreatedEvent,
    PayoutDestinationDisabledEvent,
    PayoutDestinationUpdatedEvent,
    PayoutFailedEvent,
    PayoutReversedEvent,
    PayoutSettingsUpdatedEvent,
    PayoutSucceededEvent,
    PayoutUpdatedEvent
} from './types-60.js';
import type {
    ProductVariantUpdatedEvent,
    PromotionArchivedEvent,
    PromotionCodeArchivedEvent,
    PromotionCodeCreatedEvent,
    PromotionCodeUpdatedEvent
} from './types-63.js';
import type { PromotionCreatedEvent, PromotionUpdatedEvent } from './types-64.js';
import type { ReaderArchivedEvent, ReaderCreatedEvent, ReaderUpdatedEvent } from './types-65.js';
import type {
    RefundUpdatedEvent,
    ReportFailedEvent,
    ReportSucceededEvent,
    ReleaseLicenseKeyActivationRequestInput
} from './types-67.js';
import type {
    ReturnDispositionCreatedEvent,
    ReturnDispositionUpdatedEvent,
    ReturnInspectionAcceptanceDecidedEvent,
    ReturnInspectionCreatedEvent,
    ReturnInspectionSupersededEvent
} from './types-69.js';
import type { ReturnReceiptCreatedEvent } from './types-70.js';
import type {
    ReturnReceiptSupersededEvent,
    ReturnReceiptVerifiedEvent,
    ReturnReopenedEvent,
    ReturnResolutionCreatedEvent,
    ReturnResolutionUpdatedEvent
} from './types-71.js';
import type {
    ShipmentCreatedEvent,
    ShipmentUpdatedEvent,
    ShopArchivedEvent,
    ShopCreatedEvent,
    ShopUpdatedEvent
} from './types-74.js';
import type { SubscriptionActivatedEvent } from './types-75.js';
import type {
    SubscriptionCanceledEvent,
    SubscriptionCancellationScheduledEvent,
    SubscriptionCreatedEvent,
    SubscriptionCycleSkippedEvent,
    SubscriptionDeliveryActionRequiredEvent,
    SubscriptionDeliveryMigrationCompletedEvent,
    SubscriptionDeliveryPauseUpcomingEvent
} from './types-76.js';
import type {
    SubscriptionDeliveryUpdatedEvent,
    SubscriptionDunningExhaustedEvent,
    SubscriptionEndUpcomingEvent,
    SubscriptionPastDueEvent,
    SubscriptionPausedEvent,
    SubscriptionPaymentRetryCreatedEvent,
    SubscriptionPaymentRetryFailedEvent
} from './types-77.js';
import type {
    SubscriptionPaymentRetrySucceededEvent,
    SubscriptionPaymentSucceededEvent,
    SubscriptionPlanChangeCanceledEvent,
    SubscriptionPlanChangeScheduledEvent,
    SubscriptionPlanChangedEvent
} from './types-78.js';
import type {
    SubscriptionReactivatedEvent,
    SubscriptionRenewalUpcomingEvent,
    SubscriptionResumedEvent,
    SubscriptionTrialEndingEvent,
    SubscriptionUpdatedEvent
} from './types-79.js';
import type {
    TaxCalculationCallbackActivatedEvent,
    TaxCalculationCallbackArchivedEvent,
    TaxCalculationCallbackCreatedEvent,
    TaxCalculationCallbackDeactivatedEvent,
    TaxCalculationCallbackUpdatedEvent,
    TaxConnectionUpdatedEvent
} from './types-80.js';
import type {
    TestClockAdvancingEvent,
    TestClockArchivedEvent,
    TestClockCreatedEvent,
    TestClockFailedEvent,
    TestClockReadyEvent,
    TicketCheckedInEvent,
    TicketCreatedEvent,
    TicketUpdatedEvent,
    TicketVoidedEvent
} from './types-81.js';
/**
 * The `invoice.updated` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type InvoiceUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookInvoice}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `public_url`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.cc_emails (Optional): Array of string or null.
     * Additional recipients copied on the invoice email and every reminder.
     * previous_attributes.cc_emails.anyOf[1] (Value): Array of string. Additional recipients
     * copied on the invoice email and every reminder. previous_attributes.cc_emails.anyOf[1][]
     * (Value): string. previous_attributes.cc_emails.anyOf[2] (Value): null.
     * previous_attributes.closed_at (Optional): string or null. When the current closed interval
     * began. Cleared when status returns to open or partially_paid. A direct move between closed
     * statuses preserves this timestamp. previous_attributes.closed_at.anyOf[1] (Value): string.
     * When the current closed interval began. Cleared when status returns to open or
     * partially_paid. A direct move between closed statuses preserves this timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value):
     * null. previous_attributes.collection (Optional): {@link InvoiceCollectionPreviousAttributes}
     * or null. How this invoice is collected, resolved when the draft is written. Send this object
     * back when updating its collection policy. previous_attributes.collection.anyOf[1] (Value):
     * {@link InvoiceCollectionPreviousAttributes}. previous_attributes.collection.anyOf[2]
     * (Value): null. previous_attributes.collection_block_status (Optional): string or null.
     * Whether collection is blocked. While it is inventory_blocked, collection attempts return 409
     * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
     * "inventory_blocked", "resolved". previous_attributes.collection_block_status.anyOf[1]
     * (Value): string. Whether collection is blocked. While it is inventory_blocked, collection
     * attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum:
     * "none", "inventory_blocked", "resolved".
     * previous_attributes.collection_block_status.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the invoice was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the invoice was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.currently_due_schedule_entry_id (Optional): string or
     * null. The schedule entry that the next online payment applies to. Omitted when there is no
     * schedule or no eligible entry due now.
     * previous_attributes.currently_due_schedule_entry_id.anyOf[1] (Value): string. The schedule
     * entry that the next online payment applies to. Omitted when there is no schedule or no
     * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     * previous_attributes.currently_due_schedule_entry_id.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Summary of the billed customer. Returned only with expand=customer. Present only
     * when `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer billed by this
     * invoice. Absent when the invoice has no customer. previous_attributes.customer_id.anyOf[1]
     * (Value): string. Customer billed by this invoice. Absent when the invoice has no customer.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value):
     * null. previous_attributes.delivery_mode (Optional): string or null. How issue delivered the
     * invoice. Value enum: "email", "caller_managed". previous_attributes.delivery_mode.anyOf[1]
     * (Value): string. How issue delivered the invoice. Value enum: "email", "caller_managed".
     * previous_attributes.delivery_mode.anyOf[2] (Value): null. previous_attributes.due_date
     * (Optional): string or null. Calendar due date in YYYY-MM-DD format, interpreted in timezone
     * (UTC when absent). The outstanding balance becomes overdue only after this date ends.
     * Automatic collection runs at the later of issue and the start of this date. With payment
     * terms, issue computes this date from issued_at. Absent when there is no due date.
     * previous_attributes.due_date.anyOf[1] (Value): string. Calendar due date in YYYY-MM-DD
     * format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue
     * only after this date ends. Automatic collection runs at the later of issue and the start of
     * this date. With payment terms, issue computes this date from issued_at. Absent when there is
     * no due date. Format: date. Example: "2026-08-02". previous_attributes.due_date.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system. Use it as your sync key: it
     * isn't printed on the invoice. `null` when unset.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. Use it as your sync key: it isn't printed on the
     * invoice. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.footer
     * (Optional): string or null. Fine print at the bottom of the invoice and PDF. It cannot
     * change after issue. `null` when unset. previous_attributes.footer.anyOf[1] (Value): string.
     * Fine print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
     * unset. previous_attributes.footer.anyOf[2] (Value): null.
     * previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null. previous_attributes.invoice_id
     * (Optional): string or null. Flint invoice ID. previous_attributes.invoice_id.anyOf[1]
     * (Value): string. Flint invoice ID. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.invoice_number
     * (Optional): string or null. Sequential document number assigned when the invoice is issued.
     * Numbering is per merchant, with test and live mode numbered independently.
     * previous_attributes.invoice_number.anyOf[1] (Value): string. Sequential document number
     * assigned when the invoice is issued. Numbering is per merchant, with test and live mode
     * numbered independently. previous_attributes.invoice_number.anyOf[2] (Value): null.
     * previous_attributes.is_overdue (Optional): boolean or null. Whether the invoice is open or
     * partially_paid and past due with a balance remaining. Without schedule_entries, the due_date
     * has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at
     * least one entry is overdue. Computed when the invoice is read.
     * previous_attributes.is_overdue.anyOf[1] (Value): boolean. Whether the invoice is open or
     * partially_paid and past due with a balance remaining. Without schedule_entries, the due_date
     * has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at
     * least one entry is overdue. Computed when the invoice is read.
     * previous_attributes.is_overdue.anyOf[2] (Value): null. previous_attributes.issued_at
     * (Optional): string or null. When the invoice was issued. Absent on a draft.
     * previous_attributes.issued_at.anyOf[1] (Value): string. When the invoice was issued. Absent
     * on a draft. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.issued_at.anyOf[2] (Value): null. previous_attributes.late_fees
     * (Optional): Array of {@link InvoiceLateFeePreviousAttributes} or null. Late fees assessed on
     * this invoice, each with its paid, waived, written-off, and outstanding amounts.
     * settlement_amounts.late_fee_money is their assessed total minus waivers.
     * previous_attributes.late_fees.anyOf[1] (Value): Array of {@link
     * InvoiceLateFeePreviousAttributes}. Late fees assessed on this invoice, each with its paid,
     * waived, written-off, and outstanding amounts. settlement_amounts.late_fee_money is their
     * assessed total minus waivers. previous_attributes.late_fees.anyOf[1][] (Value): {@link
     * InvoiceLateFeePreviousAttributes}. previous_attributes.late_fees.anyOf[2] (Value): null.
     * previous_attributes.memo (Optional): string or null. Message to the customer, printed on the
     * invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.memo.anyOf[1] (Value): string. Message to the customer, printed on the
     * invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.memo.anyOf[2] (Value): null. previous_attributes.merchant_id (Optional):
     * string or null. Merchant that owns this invoice. previous_attributes.merchant_id.anyOf[1]
     * (Value): string. Merchant that owns this invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Caller-owned metadata.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. Summary of the backing order.
     * Returned only with expand=order. Present only when `expand` includes `order`; `null` when
     * expanded and there is no related order. previous_attributes.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummaryPreviousAttributes}. previous_attributes.order.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. The order this invoice bills. Every
     * invoice has one; quick pay creates it. previous_attributes.order_id.anyOf[1] (Value):
     * string. The order this invoice bills. Every invoice has one; quick pay creates it. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.paid_at (Optional): string or null. When the invoice most recently
     * became paid. Cleared when status leaves paid and set again on a later paid transition.
     * previous_attributes.paid_at.anyOf[1] (Value): string. When the invoice most recently became
     * paid. Cleared when status leaves paid and set again on a later paid transition. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value):
     * null. previous_attributes.payment_due (Optional): {@link
     * InvoicePaymentDuePreviousAttributes} or null. The resolved due-date policy. Send this object
     * back when updating the draft; payment_terms captures the term's current revision again.
     * previous_attributes.payment_due.anyOf[1] (Value): {@link
     * InvoicePaymentDuePreviousAttributes}. previous_attributes.payment_due.anyOf[2] (Value):
     * null. previous_attributes.payment_terms_snapshot (Optional): {@link
     * InvoicePaymentTermsSnapshotPreviousAttributes} or null. The payment term captured on the
     * draft, with its due date rule and late fee policy. Later changes to the payment term don't
     * affect this invoice. previous_attributes.payment_terms_snapshot.anyOf[1] (Value): {@link
     * InvoicePaymentTermsSnapshotPreviousAttributes}.
     * previous_attributes.payment_terms_snapshot.anyOf[2] (Value): null.
     * previous_attributes.placing_checkout_session_id (Optional): string or null. The checkout
     * session whose buyer placed this invoice's order on account. Null when you created the
     * invoice yourself. previous_attributes.placing_checkout_session_id.anyOf[1] (Value): string.
     * The checkout session whose buyer placed this invoice's order on account. Null when you
     * created the invoice yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     * previous_attributes.placing_checkout_session_id.anyOf[2] (Value): null.
     * previous_attributes.platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes}
     * or null. The active rule for payments Flint collects for this invoice. Omitted when no rule
     * is set. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.po_number (Optional): string or null. The buyer's purchase order
     * number, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.po_number.anyOf[1] (Value): string. The buyer's purchase order number,
     * printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.po_number.anyOf[2] (Value): null. previous_attributes.pricing_amounts
     * (Optional): {@link PricingAmountsPreviousAttributes} or null. The invoice pricing totals,
     * frozen at issue. A draft previews the backing order. total_money excludes late fees, which
     * are in settlement_amounts.late_fee_money. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null.
     * previous_attributes.recipient_email (Optional): string or null. Where Flint emails the
     * invoice and its reminders. Email delivery requires it at issue. `null` when unset.
     * previous_attributes.recipient_email.anyOf[1] (Value): string. Where Flint emails the invoice
     * and its reminders. Email delivery requires it at issue. `null` when unset.
     * previous_attributes.recipient_email.anyOf[2] (Value): null. previous_attributes.reference
     * (Optional): string or null. Your reference for the invoice, printed on the invoice and PDF.
     * The buyer's purchase order number goes in po_number. It cannot change after issue. `null`
     * when unset. previous_attributes.reference.anyOf[1] (Value): string. Your reference for the
     * invoice, printed on the invoice and PDF. The buyer's purchase order number goes in
     * po_number. It cannot change after issue. `null` when unset.
     * previous_attributes.reference.anyOf[2] (Value): null. previous_attributes.refund_status
     * (Optional): string or null. How much of the collected money has been refunded. It doesn't
     * change status. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. How much of the collected money
     * has been refunded. It doesn't change status. Value enum: "none", "partially_refunded",
     * "refunded". previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.reminders_paused (Optional): boolean or null. Whether automatic
     * reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
     * previous_attributes.reminders_paused.anyOf[1] (Value): boolean. Whether automatic reminders
     * are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
     * previous_attributes.reminders_paused.anyOf[2] (Value): null.
     * previous_attributes.reminders_paused_at (Optional): string or null. When automatic reminders
     * were paused. Absent while reminders are active.
     * previous_attributes.reminders_paused_at.anyOf[1] (Value): string. When automatic reminders
     * were paused. Absent while reminders are active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.reminders_paused_at.anyOf[2] (Value): null.
     * previous_attributes.remit_to_address (Optional): {@link AddressPreviousAttributes} or null.
     * Where the buyer sends offline payments, shown on the invoice. Defaults to the invoice
     * settings remit-to address. previous_attributes.remit_to_address.anyOf[1] (Value): {@link
     * AddressPreviousAttributes}. previous_attributes.remit_to_address.anyOf[2] (Value): null.
     * previous_attributes.schedule_entries (Optional): Array of {@link
     * InvoiceScheduleEntryPreviousAttributes} or null. The payment schedule, in schedule order.
     * Always [] when the invoice has no schedule and is collected in one balance.
     * previous_attributes.schedule_entries.anyOf[1] (Value): Array of {@link
     * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order. Always []
     * when the invoice has no schedule and is collected in one balance.
     * previous_attributes.schedule_entries.anyOf[1][] (Value): {@link
     * InvoiceScheduleEntryPreviousAttributes}. previous_attributes.schedule_entries.anyOf[2]
     * (Value): null. previous_attributes.scheduled_issue_at (Optional): string or null. When Flint
     * will issue and deliver this draft. `null` when no issue is scheduled. Cleared when the draft
     * is issued or voided, or when you send null. previous_attributes.scheduled_issue_at.anyOf[1]
     * (Value): string. When Flint will issue and deliver this draft. `null` when no issue is
     * scheduled. Cleared when the draft is issued or voided, or when you send null. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.scheduled_issue_at.anyOf[2]
     * (Value): null. previous_attributes.service_date (Optional): string or null. The calendar
     * date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written,
     * without timezone conversion. `null` when unset. previous_attributes.service_date.anyOf[1]
     * (Value): string. The calendar date of the billed service, in YYYY-MM-DD format. The invoice
     * and PDF print it as written, without timezone conversion. `null` when unset. Format: date.
     * Example: "2026-08-02". previous_attributes.service_date.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * InvoiceSettlementAmountsPreviousAttributes} or null. Payments, refunds, write-offs,
     * allocated credit notes, late fees, and the remaining invoice balance. The remaining balance
     * equals billed_total_money minus paid_money, credited_money, and written_off_money, floored
     * at zero. It is 0 on paid, credited, uncollectible, and voided invoices, and equals the
     * invoice price on a draft. Refunds and card chargebacks don't change it. Lost bank returns
     * reopen the balance. previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * InvoiceSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.snapshot (Optional): {@link
     * InvoiceSnapshotPreviousAttributes} or null. The billing content of the invoice: line items,
     * discounts, charges, tip, and tax. A draft previews the backing order; issue freezes it, and
     * later order changes don't reach an issued invoice. previous_attributes.snapshot.anyOf[1]
     * (Value): {@link InvoiceSnapshotPreviousAttributes}. previous_attributes.snapshot.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Current invoice
     * status. paid and credited close the current balance and can reopen to open or partially_paid
     * after a payment or credit allocation reversal; invoice.reopened reports that change. An
     * uncollectible invoice accepts manual recovery payments and becomes paid when fully
     * recovered; reversals restore the write-off. voided is final. Refunds change refund_status
     * without reopening the balance. An ACH bank return reverses paid_money and reopens the
     * balance. A lost card chargeback leaves paid_money, the balance, and status unchanged;
     * collecting it again requires a new invoice. Value enum: "draft", "open", "partially_paid",
     * "paid", "voided", "uncollectible", "credited". previous_attributes.status.anyOf[1] (Value):
     * string. Current invoice status. paid and credited close the current balance and can reopen
     * to open or partially_paid after a payment or credit allocation reversal; invoice.reopened
     * reports that change. An uncollectible invoice accepts manual recovery payments and becomes
     * paid when fully recovered; reversals restore the write-off. voided is final. Refunds change
     * refund_status without reopening the balance. An ACH bank return reverses paid_money and
     * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
     * unchanged; collecting it again requires a new invoice. Value enum: "draft", "open",
     * "partially_paid", "paid", "voided", "uncollectible", "credited".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The subscription the backing order belongs to, copied when the
     * draft is created and never changed. `null` when the order isn't part of a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. The subscription the backing
     * order belongs to, copied when the draft is created and never changed. `null` when the order
     * isn't part of a subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "collect", "issue", "mark_uncollectible", "void".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "collect", "issue", "mark_uncollectible", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "collect",
     * "issue", "mark_uncollectible", "void". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.timezone (Optional): string or null. IANA time zone
     * snapshot for invoice due dates, reminders, and late fee calendar days. Taken from the
     * merchant's timezone when the draft is written, or UTC when unset. Later merchant changes do
     * not alter this invoice's calendar. previous_attributes.timezone.anyOf[1] (Value): string.
     * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar days. Taken
     * from the merchant's timezone when the draft is written, or UTC when unset. Later merchant
     * changes do not alter this invoice's calendar. previous_attributes.timezone.anyOf[2] (Value):
     * null. previous_attributes.uncollectible_at (Optional): string or null. When the invoice was
     * marked uncollectible. previous_attributes.uncollectible_at.anyOf[1] (Value): string. When
     * the invoice was marked uncollectible. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.uncollectible_at.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the invoice last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the invoice last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current invoice
     * version. Send this as expected_version when updating the draft.
     * previous_attributes.version.anyOf[1] (Value): integer. Current invoice version. Send this as
     * expected_version when updating the draft. Format: int64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null. previous_attributes.viewed_at
     * (Optional): string or null. When the buyer first opened the invoice through its hosted
     * invoice link. Recorded on a best-effort basis. previous_attributes.viewed_at.anyOf[1]
     * (Value): string. When the buyer first opened the invoice through its hosted invoice link.
     * Recorded on a best-effort basis. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.viewed_at.anyOf[2] (Value): null. previous_attributes.voided_at
     * (Optional): string or null. When the invoice was voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the invoice was voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /** The resource snapshot, without expansions. Webhooks omit these fields: `public_url`. */
        "object": WebhookInvoice;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. cc_emails (Optional): Array of string or null.
         * Additional recipients copied on the invoice email and every reminder. cc_emails.anyOf[1]
         * (Value): Array of string. Additional recipients copied on the invoice email and every
         * reminder. cc_emails.anyOf[1][] (Value): string. cc_emails.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the current closed interval began. Cleared
         * when status returns to open or partially_paid. A direct move between closed statuses
         * preserves this timestamp. closed_at.anyOf[1] (Value): string. When the current closed
         * interval began. Cleared when status returns to open or partially_paid. A direct move
         * between closed statuses preserves this timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. collection (Optional): {@link
         * InvoiceCollectionPreviousAttributes} or null. How this invoice is collected, resolved
         * when the draft is written. Send this object back when updating its collection policy.
         * collection.anyOf[1] (Value): {@link InvoiceCollectionPreviousAttributes}.
         * collection.anyOf[2] (Value): null. collection_block_status (Optional): string or null.
         * Whether collection is blocked. While it is inventory_blocked, collection attempts return
         * 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
         * "inventory_blocked", "resolved". collection_block_status.anyOf[1] (Value): string.
         * Whether collection is blocked. While it is inventory_blocked, collection attempts return
         * 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
         * "inventory_blocked", "resolved". collection_block_status.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the invoice was created. created_at.anyOf[1]
         * (Value): string. When the invoice was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * currently_due_schedule_entry_id (Optional): string or null. The schedule entry that the
         * next online payment applies to. Omitted when there is no schedule or no eligible entry
         * due now. currently_due_schedule_entry_id.anyOf[1] (Value): string. The schedule entry
         * that the next online payment applies to. Omitted when there is no schedule or no
         * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
         * currently_due_schedule_entry_id.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Summary of the billed customer.
         * Returned only with expand=customer. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. Customer billed by this invoice. Absent when the invoice has
         * no customer. customer_id.anyOf[1] (Value): string. Customer billed by this invoice.
         * Absent when the invoice has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. delivery_mode (Optional): string or null. How issue
         * delivered the invoice. Value enum: "email", "caller_managed". delivery_mode.anyOf[1]
         * (Value): string. How issue delivered the invoice. Value enum: "email", "caller_managed".
         * delivery_mode.anyOf[2] (Value): null. due_date (Optional): string or null. Calendar due
         * date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding
         * balance becomes overdue only after this date ends. Automatic collection runs at the
         * later of issue and the start of this date. With payment terms, issue computes this date
         * from issued_at. Absent when there is no due date. due_date.anyOf[1] (Value): string.
         * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The
         * outstanding balance becomes overdue only after this date ends. Automatic collection runs
         * at the later of issue and the start of this date. With payment terms, issue computes
         * this date from issued_at. Absent when there is no due date. Format: date. Example:
         * "2026-08-02". due_date.anyOf[2] (Value): null. external_reference_id (Optional): string
         * or null. Caller-owned identifier for this resource in an external system. Use it as your
         * sync key: it isn't printed on the invoice. `null` when unset.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. Use it as your sync key: it isn't printed on the
         * invoice. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. footer (Optional): string or null. Fine
         * print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
         * unset. footer.anyOf[1] (Value): string. Fine print at the bottom of the invoice and PDF.
         * It cannot change after issue. `null` when unset. footer.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[2] (Value): null. invoice_id (Optional): string or null. Flint
         * invoice ID. invoice_id.anyOf[1] (Value): string. Flint invoice ID. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. invoice_number
         * (Optional): string or null. Sequential document number assigned when the invoice is
         * issued. Numbering is per merchant, with test and live mode numbered independently.
         * invoice_number.anyOf[1] (Value): string. Sequential document number assigned when the
         * invoice is issued. Numbering is per merchant, with test and live mode numbered
         * independently. invoice_number.anyOf[2] (Value): null. is_overdue (Optional): boolean or
         * null. Whether the invoice is open or partially_paid and past due with a balance
         * remaining. Without schedule_entries, the due_date has ended in timezone (UTC when
         * absent) and outstanding_money is above zero; with them, at least one entry is overdue.
         * Computed when the invoice is read. is_overdue.anyOf[1] (Value): boolean. Whether the
         * invoice is open or partially_paid and past due with a balance remaining. Without
         * schedule_entries, the due_date has ended in timezone (UTC when absent) and
         * outstanding_money is above zero; with them, at least one entry is overdue. Computed when
         * the invoice is read. is_overdue.anyOf[2] (Value): null. issued_at (Optional): string or
         * null. When the invoice was issued. Absent on a draft. issued_at.anyOf[1] (Value):
         * string. When the invoice was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". issued_at.anyOf[2] (Value): null. late_fees (Optional): Array of
         * {@link InvoiceLateFeePreviousAttributes} or null. Late fees assessed on this invoice,
         * each with its paid, waived, written-off, and outstanding amounts.
         * settlement_amounts.late_fee_money is their assessed total minus waivers.
         * late_fees.anyOf[1] (Value): Array of {@link InvoiceLateFeePreviousAttributes}. Late fees
         * assessed on this invoice, each with its paid, waived, written-off, and outstanding
         * amounts. settlement_amounts.late_fee_money is their assessed total minus waivers.
         * late_fees.anyOf[1][] (Value): {@link InvoiceLateFeePreviousAttributes}.
         * late_fees.anyOf[2] (Value): null. memo (Optional): string or null. Message to the
         * customer, printed on the invoice and PDF. It cannot change after issue. `null` when
         * unset. memo.anyOf[1] (Value): string. Message to the customer, printed on the invoice
         * and PDF. It cannot change after issue. `null` when unset. memo.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. Merchant that owns this invoice.
         * merchant_id.anyOf[1] (Value): string. Merchant that owns this invoice. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Caller-owned metadata. metadata.anyOf[1]
         * (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order (Optional): {@link
         * ExpandedOrderSummaryPreviousAttributes} or null. Summary of the backing order. Returned
         * only with expand=order. Present only when `expand` includes `order`; `null` when
         * expanded and there is no related order. order.anyOf[1] (Value): {@link
         * ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order this invoice bills. Every invoice has one; quick
         * pay creates it. order_id.anyOf[1] (Value): string. The order this invoice bills. Every
         * invoice has one; quick pay creates it. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_id.anyOf[2] (Value): null. paid_at (Optional): string or null. When the invoice
         * most recently became paid. Cleared when status leaves paid and set again on a later paid
         * transition. paid_at.anyOf[1] (Value): string. When the invoice most recently became
         * paid. Cleared when status leaves paid and set again on a later paid transition. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_due
         * (Optional): {@link InvoicePaymentDuePreviousAttributes} or null. The resolved due-date
         * policy. Send this object back when updating the draft; payment_terms captures the term's
         * current revision again. payment_due.anyOf[1] (Value): {@link
         * InvoicePaymentDuePreviousAttributes}. payment_due.anyOf[2] (Value): null.
         * payment_terms_snapshot (Optional): {@link InvoicePaymentTermsSnapshotPreviousAttributes}
         * or null. The payment term captured on the draft, with its due date rule and late fee
         * policy. Later changes to the payment term don't affect this invoice.
         * payment_terms_snapshot.anyOf[1] (Value): {@link
         * InvoicePaymentTermsSnapshotPreviousAttributes}. payment_terms_snapshot.anyOf[2] (Value):
         * null. placing_checkout_session_id (Optional): string or null. The checkout session whose
         * buyer placed this invoice's order on account. Null when you created the invoice
         * yourself. placing_checkout_session_id.anyOf[1] (Value): string. The checkout session
         * whose buyer placed this invoice's order on account. Null when you created the invoice
         * yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN". placing_checkout_session_id.anyOf[2]
         * (Value): null. platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes}
         * or null. The active rule for payments Flint collects for this invoice. Omitted when no
         * rule is set. platform_fee_rule.anyOf[1] (Value): {@link
         * PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null. po_number
         * (Optional): string or null. The buyer's purchase order number, printed on the invoice
         * and PDF. It cannot change after issue. `null` when unset. po_number.anyOf[1] (Value):
         * string. The buyer's purchase order number, printed on the invoice and PDF. It cannot
         * change after issue. `null` when unset. po_number.anyOf[2] (Value): null. pricing_amounts
         * (Optional): {@link PricingAmountsPreviousAttributes} or null. The invoice pricing
         * totals, frozen at issue. A draft previews the backing order. total_money excludes late
         * fees, which are in settlement_amounts.late_fee_money. pricing_amounts.anyOf[1] (Value):
         * {@link PricingAmountsPreviousAttributes}. pricing_amounts.anyOf[2] (Value): null.
         * recipient_email (Optional): string or null. Where Flint emails the invoice and its
         * reminders. Email delivery requires it at issue. `null` when unset.
         * recipient_email.anyOf[1] (Value): string. Where Flint emails the invoice and its
         * reminders. Email delivery requires it at issue. `null` when unset.
         * recipient_email.anyOf[2] (Value): null. reference (Optional): string or null. Your
         * reference for the invoice, printed on the invoice and PDF. The buyer's purchase order
         * number goes in po_number. It cannot change after issue. `null` when unset.
         * reference.anyOf[1] (Value): string. Your reference for the invoice, printed on the
         * invoice and PDF. The buyer's purchase order number goes in po_number. It cannot change
         * after issue. `null` when unset. reference.anyOf[2] (Value): null. refund_status
         * (Optional): string or null. How much of the collected money has been refunded. It
         * doesn't change status. Value enum: "none", "partially_refunded", "refunded".
         * refund_status.anyOf[1] (Value): string. How much of the collected money has been
         * refunded. It doesn't change status. Value enum: "none", "partially_refunded",
         * "refunded". refund_status.anyOf[2] (Value): null. reminders_paused (Optional): boolean
         * or null. Whether automatic reminders are paused. Set reminders_paused on PATCH
         * /v1/invoices/{invoice_id} to change it. reminders_paused.anyOf[1] (Value): boolean.
         * Whether automatic reminders are paused. Set reminders_paused on PATCH
         * /v1/invoices/{invoice_id} to change it. reminders_paused.anyOf[2] (Value): null.
         * reminders_paused_at (Optional): string or null. When automatic reminders were paused.
         * Absent while reminders are active. reminders_paused_at.anyOf[1] (Value): string. When
         * automatic reminders were paused. Absent while reminders are active. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". reminders_paused_at.anyOf[2] (Value): null.
         * remit_to_address (Optional): {@link AddressPreviousAttributes} or null. Where the buyer
         * sends offline payments, shown on the invoice. Defaults to the invoice settings remit-to
         * address. remit_to_address.anyOf[1] (Value): {@link AddressPreviousAttributes}.
         * remit_to_address.anyOf[2] (Value): null. schedule_entries (Optional): Array of {@link
         * InvoiceScheduleEntryPreviousAttributes} or null. The payment schedule, in schedule
         * order. Always [] when the invoice has no schedule and is collected in one balance.
         * schedule_entries.anyOf[1] (Value): Array of {@link
         * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order. Always
         * [] when the invoice has no schedule and is collected in one balance.
         * schedule_entries.anyOf[1][] (Value): {@link InvoiceScheduleEntryPreviousAttributes}.
         * schedule_entries.anyOf[2] (Value): null. scheduled_issue_at (Optional): string or null.
         * When Flint will issue and deliver this draft. `null` when no issue is scheduled. Cleared
         * when the draft is issued or voided, or when you send null. scheduled_issue_at.anyOf[1]
         * (Value): string. When Flint will issue and deliver this draft. `null` when no issue is
         * scheduled. Cleared when the draft is issued or voided, or when you send null. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". scheduled_issue_at.anyOf[2] (Value): null.
         * service_date (Optional): string or null. The calendar date of the billed service, in
         * YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion.
         * `null` when unset. service_date.anyOf[1] (Value): string. The calendar date of the
         * billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without
         * timezone conversion. `null` when unset. Format: date. Example: "2026-08-02".
         * service_date.anyOf[2] (Value): null. settlement_amounts (Optional): {@link
         * InvoiceSettlementAmountsPreviousAttributes} or null. Payments, refunds, write-offs,
         * allocated credit notes, late fees, and the remaining invoice balance. The remaining
         * balance equals billed_total_money minus paid_money, credited_money, and
         * written_off_money, floored at zero. It is 0 on paid, credited, uncollectible, and voided
         * invoices, and equals the invoice price on a draft. Refunds and card chargebacks don't
         * change it. Lost bank returns reopen the balance. settlement_amounts.anyOf[1] (Value):
         * {@link InvoiceSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value):
         * null. snapshot (Optional): {@link InvoiceSnapshotPreviousAttributes} or null. The
         * billing content of the invoice: line items, discounts, charges, tip, and tax. A draft
         * previews the backing order; issue freezes it, and later order changes don't reach an
         * issued invoice. snapshot.anyOf[1] (Value): {@link InvoiceSnapshotPreviousAttributes}.
         * snapshot.anyOf[2] (Value): null. status (Optional): string or null. Current invoice
         * status. paid and credited close the current balance and can reopen to open or
         * partially_paid after a payment or credit allocation reversal; invoice.reopened reports
         * that change. An uncollectible invoice accepts manual recovery payments and becomes paid
         * when fully recovered; reversals restore the write-off. voided is final. Refunds change
         * refund_status without reopening the balance. An ACH bank return reverses paid_money and
         * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
         * unchanged; collecting it again requires a new invoice. Value enum: "draft", "open",
         * "partially_paid", "paid", "voided", "uncollectible", "credited". status.anyOf[1]
         * (Value): string. Current invoice status. paid and credited close the current balance and
         * can reopen to open or partially_paid after a payment or credit allocation reversal;
         * invoice.reopened reports that change. An uncollectible invoice accepts manual recovery
         * payments and becomes paid when fully recovered; reversals restore the write-off. voided
         * is final. Refunds change refund_status without reopening the balance. An ACH bank return
         * reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money,
         * the balance, and status unchanged; collecting it again requires a new invoice. Value
         * enum: "draft", "open", "partially_paid", "paid", "voided", "uncollectible", "credited".
         * status.anyOf[2] (Value): null. subscription_id (Optional): string or null. The
         * subscription the backing order belongs to, copied when the draft is created and never
         * changed. `null` when the order isn't part of a subscription. subscription_id.anyOf[1]
         * (Value): string. The subscription the backing order belongs to, copied when the draft is
         * created and never changed. `null` when the order isn't part of a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * for this resource now, based on stored state. Independent of the caller's permissions;
         * each action still requires its route's scope. Always [] when no action is available. []
         * enum: "collect", "issue", "mark_uncollectible", "void". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions Flint accepts for this resource now, based
         * on stored state. Independent of the caller's permissions; each action still requires its
         * route's scope. Always [] when no action is available. [] enum: "collect", "issue",
         * "mark_uncollectible", "void". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "collect", "issue", "mark_uncollectible", "void". supported_actions.anyOf[2] (Value):
         * null. timezone (Optional): string or null. IANA time zone snapshot for invoice due
         * dates, reminders, and late fee calendar days. Taken from the merchant's timezone when
         * the draft is written, or UTC when unset. Later merchant changes do not alter this
         * invoice's calendar. timezone.anyOf[1] (Value): string. IANA time zone snapshot for
         * invoice due dates, reminders, and late fee calendar days. Taken from the merchant's
         * timezone when the draft is written, or UTC when unset. Later merchant changes do not
         * alter this invoice's calendar. timezone.anyOf[2] (Value): null. uncollectible_at
         * (Optional): string or null. When the invoice was marked uncollectible.
         * uncollectible_at.anyOf[1] (Value): string. When the invoice was marked uncollectible.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". uncollectible_at.anyOf[2] (Value):
         * null. updated_at (Optional): string or null. When the invoice last changed.
         * updated_at.anyOf[1] (Value): string. When the invoice last changed. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current invoice version. Send this as expected_version when updating
         * the draft. version.anyOf[1] (Value): integer. Current invoice version. Send this as
         * expected_version when updating the draft. Format: int64. minimum: 1. version.anyOf[2]
         * (Value): null. viewed_at (Optional): string or null. When the buyer first opened the
         * invoice through its hosted invoice link. Recorded on a best-effort basis.
         * viewed_at.anyOf[1] (Value): string. When the buyer first opened the invoice through its
         * hosted invoice link. Recorded on a best-effort basis. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". viewed_at.anyOf[2] (Value): null. voided_at (Optional): string
         * or null. When the invoice was voided. voided_at.anyOf[1] (Value): string. When the
         * invoice was voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Additional recipients copied on the invoice email and every reminder. anyOf[1]
             * (Value): Array of string. Additional recipients copied on the invoice email and
             * every reminder. anyOf[1][] (Value): string. anyOf[2] (Value): null.
             */
            "cc_emails"?: ((Array<string>) | (null));
            /**
             * When the current closed interval began. Cleared when status returns to open or
             * partially_paid. A direct move between closed statuses preserves this timestamp.
             * anyOf[1] (Value): string. When the current closed interval began. Cleared when
             * status returns to open or partially_paid. A direct move between closed statuses
             * preserves this timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * How this invoice is collected, resolved when the draft is written. Send this object
             * back when updating its collection policy. anyOf[1] (Value): {@link
             * InvoiceCollectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "collection"?: ((InvoiceCollectionPreviousAttributes) | (null));
            /**
             * Whether collection is blocked. While it is inventory_blocked, collection attempts
             * return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum:
             * "none", "inventory_blocked", "resolved". anyOf[1] (Value): string. Whether
             * collection is blocked. While it is inventory_blocked, collection attempts return 409
             * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
             * "inventory_blocked", "resolved". anyOf[2] (Value): null.
             */
            "collection_block_status"?: (("none" | "inventory_blocked" | "resolved" | (string & {})) | (null));
            /**
             * When the invoice was created. anyOf[1] (Value): string. When the invoice was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The schedule entry that the next online payment applies to. Omitted when there is no
             * schedule or no eligible entry due now. anyOf[1] (Value): string. The schedule entry
             * that the next online payment applies to. Omitted when there is no schedule or no
             * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R". anyOf[2]
             * (Value): null.
             */
            "currently_due_schedule_entry_id"?: ((string) | (null));
            /**
             * Summary of the billed customer. Returned only with expand=customer. Present only
             * when `expand` includes `customer`; `null` when expanded and there is no related
             * customer. anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer billed by this invoice. Absent when the invoice has no customer. anyOf[1]
             * (Value): string. Customer billed by this invoice. Absent when the invoice has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * How issue delivered the invoice. Value enum: "email", "caller_managed". anyOf[1]
             * (Value): string. How issue delivered the invoice. Value enum: "email",
             * "caller_managed". anyOf[2] (Value): null.
             */
            "delivery_mode"?: (("email" | "caller_managed" | (string & {})) | (null));
            /**
             * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent).
             * The outstanding balance becomes overdue only after this date ends. Automatic
             * collection runs at the later of issue and the start of this date. With payment
             * terms, issue computes this date from issued_at. Absent when there is no due date.
             * anyOf[1] (Value): string. Calendar due date in YYYY-MM-DD format, interpreted in
             * timezone (UTC when absent). The outstanding balance becomes overdue only after this
             * date ends. Automatic collection runs at the later of issue and the start of this
             * date. With payment terms, issue computes this date from issued_at. Absent when there
             * is no due date. Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
             */
            "due_date"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. Use it as your sync
             * key: it isn't printed on the invoice. `null` when unset. anyOf[1] (Value): string.
             * Caller-owned identifier for this resource in an external system. Use it as your sync
             * key: it isn't printed on the invoice. `null` when unset. minLength: 1. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Fine print at the bottom of the invoice and PDF. It cannot change after issue.
             * `null` when unset. anyOf[1] (Value): string. Fine print at the bottom of the invoice
             * and PDF. It cannot change after issue. `null` when unset. anyOf[2] (Value): null.
             */
            "footer"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Flint invoice ID. anyOf[1] (Value): string. Flint invoice ID. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Sequential document number assigned when the invoice is issued. Numbering is per
             * merchant, with test and live mode numbered independently. anyOf[1] (Value): string.
             * Sequential document number assigned when the invoice is issued. Numbering is per
             * merchant, with test and live mode numbered independently. anyOf[2] (Value): null.
             */
            "invoice_number"?: ((string) | (null));
            /**
             * Whether the invoice is open or partially_paid and past due with a balance remaining.
             * Without schedule_entries, the due_date has ended in timezone (UTC when absent) and
             * outstanding_money is above zero; with them, at least one entry is overdue. Computed
             * when the invoice is read. anyOf[1] (Value): boolean. Whether the invoice is open or
             * partially_paid and past due with a balance remaining. Without schedule_entries, the
             * due_date has ended in timezone (UTC when absent) and outstanding_money is above
             * zero; with them, at least one entry is overdue. Computed when the invoice is read.
             * anyOf[2] (Value): null.
             */
            "is_overdue"?: ((boolean) | (null));
            /**
             * When the invoice was issued. Absent on a draft. anyOf[1] (Value): string. When the
             * invoice was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "issued_at"?: ((string) | (null));
            /**
             * Late fees assessed on this invoice, each with its paid, waived, written-off, and
             * outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus
             * waivers. anyOf[1] (Value): Array of {@link InvoiceLateFeePreviousAttributes}. Late
             * fees assessed on this invoice, each with its paid, waived, written-off, and
             * outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus
             * waivers. anyOf[1][] (Value): {@link InvoiceLateFeePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "late_fees"?: ((Array<InvoiceLateFeePreviousAttributes>) | (null));
            /**
             * Message to the customer, printed on the invoice and PDF. It cannot change after
             * issue. `null` when unset. anyOf[1] (Value): string. Message to the customer, printed
             * on the invoice and PDF. It cannot change after issue. `null` when unset. anyOf[2]
             * (Value): null.
             */
            "memo"?: ((string) | (null));
            /**
             * Merchant that owns this invoice. anyOf[1] (Value): string. Merchant that owns this
             * invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Caller-owned metadata. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value):
             * null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Summary of the backing order. Returned only with expand=order. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order this invoice bills. Every invoice has one; quick pay creates it. anyOf[1]
             * (Value): string. The order this invoice bills. Every invoice has one; quick pay
             * creates it. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * When the invoice most recently became paid. Cleared when status leaves paid and set
             * again on a later paid transition. anyOf[1] (Value): string. When the invoice most
             * recently became paid. Cleared when status leaves paid and set again on a later paid
             * transition. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * The resolved due-date policy. Send this object back when updating the draft;
             * payment_terms captures the term's current revision again. anyOf[1] (Value): {@link
             * InvoicePaymentDuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_due"?: ((InvoicePaymentDuePreviousAttributes) | (null));
            /**
             * The payment term captured on the draft, with its due date rule and late fee policy.
             * Later changes to the payment term don't affect this invoice. anyOf[1] (Value):
             * {@link InvoicePaymentTermsSnapshotPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_terms_snapshot"?: ((InvoicePaymentTermsSnapshotPreviousAttributes) | (null));
            /**
             * The checkout session whose buyer placed this invoice's order on account. Null when
             * you created the invoice yourself. anyOf[1] (Value): string. The checkout session
             * whose buyer placed this invoice's order on account. Null when you created the
             * invoice yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "placing_checkout_session_id"?: ((string) | (null));
            /**
             * The active rule for payments Flint collects for this invoice. Omitted when no rule
             * is set. anyOf[1] (Value): {@link PlatformFeeRulePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * The buyer's purchase order number, printed on the invoice and PDF. It cannot change
             * after issue. `null` when unset. anyOf[1] (Value): string. The buyer's purchase order
             * number, printed on the invoice and PDF. It cannot change after issue. `null` when
             * unset. anyOf[2] (Value): null.
             */
            "po_number"?: ((string) | (null));
            /**
             * The invoice pricing totals, frozen at issue. A draft previews the backing order.
             * total_money excludes late fees, which are in settlement_amounts.late_fee_money.
             * anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * Where Flint emails the invoice and its reminders. Email delivery requires it at
             * issue. `null` when unset. anyOf[1] (Value): string. Where Flint emails the invoice
             * and its reminders. Email delivery requires it at issue. `null` when unset. anyOf[2]
             * (Value): null.
             */
            "recipient_email"?: ((string) | (null));
            /**
             * Your reference for the invoice, printed on the invoice and PDF. The buyer's purchase
             * order number goes in po_number. It cannot change after issue. `null` when unset.
             * anyOf[1] (Value): string. Your reference for the invoice, printed on the invoice and
             * PDF. The buyer's purchase order number goes in po_number. It cannot change after
             * issue. `null` when unset. anyOf[2] (Value): null.
             */
            "reference"?: ((string) | (null));
            /**
             * How much of the collected money has been refunded. It doesn't change status. Value
             * enum: "none", "partially_refunded", "refunded". anyOf[1] (Value): string. How much
             * of the collected money has been refunded. It doesn't change status. Value enum:
             * "none", "partially_refunded", "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Whether automatic reminders are paused. Set reminders_paused on PATCH
             * /v1/invoices/{invoice_id} to change it. anyOf[1] (Value): boolean. Whether automatic
             * reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to
             * change it. anyOf[2] (Value): null.
             */
            "reminders_paused"?: ((boolean) | (null));
            /**
             * When automatic reminders were paused. Absent while reminders are active. anyOf[1]
             * (Value): string. When automatic reminders were paused. Absent while reminders are
             * active. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "reminders_paused_at"?: ((string) | (null));
            /**
             * Where the buyer sends offline payments, shown on the invoice. Defaults to the
             * invoice settings remit-to address. anyOf[1] (Value): {@link
             * AddressPreviousAttributes}. anyOf[2] (Value): null.
             */
            "remit_to_address"?: ((AddressPreviousAttributes) | (null));
            /**
             * The payment schedule, in schedule order. Always [] when the invoice has no schedule
             * and is collected in one balance. anyOf[1] (Value): Array of {@link
             * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order.
             * Always [] when the invoice has no schedule and is collected in one balance.
             * anyOf[1][] (Value): {@link InvoiceScheduleEntryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "schedule_entries"?: ((Array<InvoiceScheduleEntryPreviousAttributes>) | (null));
            /**
             * When Flint will issue and deliver this draft. `null` when no issue is scheduled.
             * Cleared when the draft is issued or voided, or when you send null. anyOf[1] (Value):
             * string. When Flint will issue and deliver this draft. `null` when no issue is
             * scheduled. Cleared when the draft is issued or voided, or when you send null.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_issue_at"?: ((string) | (null));
            /**
             * The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF
             * print it as written, without timezone conversion. `null` when unset. anyOf[1]
             * (Value): string. The calendar date of the billed service, in YYYY-MM-DD format. The
             * invoice and PDF print it as written, without timezone conversion. `null` when unset.
             * Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
             */
            "service_date"?: ((string) | (null));
            /**
             * Payments, refunds, write-offs, allocated credit notes, late fees, and the remaining
             * invoice balance. The remaining balance equals billed_total_money minus paid_money,
             * credited_money, and written_off_money, floored at zero. It is 0 on paid, credited,
             * uncollectible, and voided invoices, and equals the invoice price on a draft. Refunds
             * and card chargebacks don't change it. Lost bank returns reopen the balance. anyOf[1]
             * (Value): {@link InvoiceSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((InvoiceSettlementAmountsPreviousAttributes) | (null));
            /**
             * The billing content of the invoice: line items, discounts, charges, tip, and tax. A
             * draft previews the backing order; issue freezes it, and later order changes don't
             * reach an issued invoice. anyOf[1] (Value): {@link
             * InvoiceSnapshotPreviousAttributes}. anyOf[2] (Value): null.
             */
            "snapshot"?: ((InvoiceSnapshotPreviousAttributes) | (null));
            /**
             * Current invoice status. paid and credited close the current balance and can reopen
             * to open or partially_paid after a payment or credit allocation reversal;
             * invoice.reopened reports that change. An uncollectible invoice accepts manual
             * recovery payments and becomes paid when fully recovered; reversals restore the
             * write-off. voided is final. Refunds change refund_status without reopening the
             * balance. An ACH bank return reverses paid_money and reopens the balance. A lost card
             * chargeback leaves paid_money, the balance, and status unchanged; collecting it again
             * requires a new invoice. Value enum: "draft", "open", "partially_paid", "paid",
             * "voided", "uncollectible", "credited". anyOf[1] (Value): string. Current invoice
             * status. paid and credited close the current balance and can reopen to open or
             * partially_paid after a payment or credit allocation reversal; invoice.reopened
             * reports that change. An uncollectible invoice accepts manual recovery payments and
             * becomes paid when fully recovered; reversals restore the write-off. voided is final.
             * Refunds change refund_status without reopening the balance. An ACH bank return
             * reverses paid_money and reopens the balance. A lost card chargeback leaves
             * paid_money, the balance, and status unchanged; collecting it again requires a new
             * invoice. Value enum: "draft", "open", "partially_paid", "paid", "voided",
             * "uncollectible", "credited". anyOf[2] (Value): null.
             */
            "status"?: (("draft"
                | "open"
                | "partially_paid"
                | "paid"
                | "voided"
                | "uncollectible"
                | "credited"
                | (string & {}))
                | (null));
            /**
             * The subscription the backing order belongs to, copied when the draft is created and
             * never changed. `null` when the order isn't part of a subscription. anyOf[1] (Value):
             * string. The subscription the backing order belongs to, copied when the draft is
             * created and never changed. `null` when the order isn't part of a subscription.
             * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "collect", "issue",
             * "mark_uncollectible", "void". anyOf[1] (Value): Array of string. Lifecycle actions
             * Flint accepts for this resource now, based on stored state. Independent of the
             * caller's permissions; each action still requires its route's scope. Always [] when
             * no action is available. [] enum: "collect", "issue", "mark_uncollectible", "void".
             * anyOf[1][] (Value): string. Value enum: "collect", "issue", "mark_uncollectible",
             * "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"collect" | "issue" | "mark_uncollectible" | "void" | (string & {})>) | (null));
            /**
             * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar
             * days. Taken from the merchant's timezone when the draft is written, or UTC when
             * unset. Later merchant changes do not alter this invoice's calendar. anyOf[1]
             * (Value): string. IANA time zone snapshot for invoice due dates, reminders, and late
             * fee calendar days. Taken from the merchant's timezone when the draft is written, or
             * UTC when unset. Later merchant changes do not alter this invoice's calendar.
             * anyOf[2] (Value): null.
             */
            "timezone"?: ((string) | (null));
            /**
             * When the invoice was marked uncollectible. anyOf[1] (Value): string. When the
             * invoice was marked uncollectible. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "uncollectible_at"?: ((string) | (null));
            /**
             * When the invoice last changed. anyOf[1] (Value): string. When the invoice last
             * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current invoice version. Send this as expected_version when updating the draft.
             * anyOf[1] (Value): integer. Current invoice version. Send this as expected_version
             * when updating the draft. Format: int64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * When the buyer first opened the invoice through its hosted invoice link. Recorded on
             * a best-effort basis. anyOf[1] (Value): string. When the buyer first opened the
             * invoice through its hosted invoice link. Recorded on a best-effort basis. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "viewed_at"?: ((string) | (null));
            /**
             * When the invoice was voided. anyOf[1] (Value): string. When the invoice was voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "invoice.updated". */
    "event_type"?: "invoice.updated";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `invoice.updated` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type InvoiceUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookInvoice}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `public_url`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.cc_emails (Optional): Array of string or null.
     * Additional recipients copied on the invoice email and every reminder.
     * previous_attributes.cc_emails.anyOf[1] (Value): Array of string. Additional recipients
     * copied on the invoice email and every reminder. previous_attributes.cc_emails.anyOf[1][]
     * (Value): string. previous_attributes.cc_emails.anyOf[2] (Value): null.
     * previous_attributes.closed_at (Optional): string or null. When the current closed interval
     * began. Cleared when status returns to open or partially_paid. A direct move between closed
     * statuses preserves this timestamp. previous_attributes.closed_at.anyOf[1] (Value): string.
     * When the current closed interval began. Cleared when status returns to open or
     * partially_paid. A direct move between closed statuses preserves this timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value):
     * null. previous_attributes.collection (Optional): {@link InvoiceCollectionPreviousAttributes}
     * or null. How this invoice is collected, resolved when the draft is written. Send this object
     * back when updating its collection policy. previous_attributes.collection.anyOf[1] (Value):
     * {@link InvoiceCollectionPreviousAttributes}. previous_attributes.collection.anyOf[2]
     * (Value): null. previous_attributes.collection_block_status (Optional): string or null.
     * Whether collection is blocked. While it is inventory_blocked, collection attempts return 409
     * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
     * "inventory_blocked", "resolved". previous_attributes.collection_block_status.anyOf[1]
     * (Value): string. Whether collection is blocked. While it is inventory_blocked, collection
     * attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum:
     * "none", "inventory_blocked", "resolved".
     * previous_attributes.collection_block_status.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the invoice was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the invoice was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.currently_due_schedule_entry_id (Optional): string or
     * null. The schedule entry that the next online payment applies to. Omitted when there is no
     * schedule or no eligible entry due now.
     * previous_attributes.currently_due_schedule_entry_id.anyOf[1] (Value): string. The schedule
     * entry that the next online payment applies to. Omitted when there is no schedule or no
     * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     * previous_attributes.currently_due_schedule_entry_id.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Summary of the billed customer. Returned only with expand=customer. Present only
     * when `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer billed by this
     * invoice. Absent when the invoice has no customer. previous_attributes.customer_id.anyOf[1]
     * (Value): string. Customer billed by this invoice. Absent when the invoice has no customer.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value):
     * null. previous_attributes.delivery_mode (Optional): string or null. How issue delivered the
     * invoice. Value enum: "email", "caller_managed". previous_attributes.delivery_mode.anyOf[1]
     * (Value): string. How issue delivered the invoice. Value enum: "email", "caller_managed".
     * previous_attributes.delivery_mode.anyOf[2] (Value): null. previous_attributes.due_date
     * (Optional): string or null. Calendar due date in YYYY-MM-DD format, interpreted in timezone
     * (UTC when absent). The outstanding balance becomes overdue only after this date ends.
     * Automatic collection runs at the later of issue and the start of this date. With payment
     * terms, issue computes this date from issued_at. Absent when there is no due date.
     * previous_attributes.due_date.anyOf[1] (Value): string. Calendar due date in YYYY-MM-DD
     * format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue
     * only after this date ends. Automatic collection runs at the later of issue and the start of
     * this date. With payment terms, issue computes this date from issued_at. Absent when there is
     * no due date. Format: date. Example: "2026-08-02". previous_attributes.due_date.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system. Use it as your sync key: it
     * isn't printed on the invoice. `null` when unset.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. Use it as your sync key: it isn't printed on the
     * invoice. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.footer
     * (Optional): string or null. Fine print at the bottom of the invoice and PDF. It cannot
     * change after issue. `null` when unset. previous_attributes.footer.anyOf[1] (Value): string.
     * Fine print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
     * unset. previous_attributes.footer.anyOf[2] (Value): null.
     * previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null. previous_attributes.invoice_id
     * (Optional): string or null. Flint invoice ID. previous_attributes.invoice_id.anyOf[1]
     * (Value): string. Flint invoice ID. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.invoice_number
     * (Optional): string or null. Sequential document number assigned when the invoice is issued.
     * Numbering is per merchant, with test and live mode numbered independently.
     * previous_attributes.invoice_number.anyOf[1] (Value): string. Sequential document number
     * assigned when the invoice is issued. Numbering is per merchant, with test and live mode
     * numbered independently. previous_attributes.invoice_number.anyOf[2] (Value): null.
     * previous_attributes.is_overdue (Optional): boolean or null. Whether the invoice is open or
     * partially_paid and past due with a balance remaining. Without schedule_entries, the due_date
     * has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at
     * least one entry is overdue. Computed when the invoice is read.
     * previous_attributes.is_overdue.anyOf[1] (Value): boolean. Whether the invoice is open or
     * partially_paid and past due with a balance remaining. Without schedule_entries, the due_date
     * has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at
     * least one entry is overdue. Computed when the invoice is read.
     * previous_attributes.is_overdue.anyOf[2] (Value): null. previous_attributes.issued_at
     * (Optional): string or null. When the invoice was issued. Absent on a draft.
     * previous_attributes.issued_at.anyOf[1] (Value): string. When the invoice was issued. Absent
     * on a draft. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.issued_at.anyOf[2] (Value): null. previous_attributes.late_fees
     * (Optional): Array of {@link InvoiceLateFeePreviousAttributes} or null. Late fees assessed on
     * this invoice, each with its paid, waived, written-off, and outstanding amounts.
     * settlement_amounts.late_fee_money is their assessed total minus waivers.
     * previous_attributes.late_fees.anyOf[1] (Value): Array of {@link
     * InvoiceLateFeePreviousAttributes}. Late fees assessed on this invoice, each with its paid,
     * waived, written-off, and outstanding amounts. settlement_amounts.late_fee_money is their
     * assessed total minus waivers. previous_attributes.late_fees.anyOf[1][] (Value): {@link
     * InvoiceLateFeePreviousAttributes}. previous_attributes.late_fees.anyOf[2] (Value): null.
     * previous_attributes.memo (Optional): string or null. Message to the customer, printed on the
     * invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.memo.anyOf[1] (Value): string. Message to the customer, printed on the
     * invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.memo.anyOf[2] (Value): null. previous_attributes.merchant_id (Optional):
     * string or null. Merchant that owns this invoice. previous_attributes.merchant_id.anyOf[1]
     * (Value): string. Merchant that owns this invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Caller-owned metadata.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. Summary of the backing order.
     * Returned only with expand=order. Present only when `expand` includes `order`; `null` when
     * expanded and there is no related order. previous_attributes.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummaryPreviousAttributes}. previous_attributes.order.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. The order this invoice bills. Every
     * invoice has one; quick pay creates it. previous_attributes.order_id.anyOf[1] (Value):
     * string. The order this invoice bills. Every invoice has one; quick pay creates it. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.paid_at (Optional): string or null. When the invoice most recently
     * became paid. Cleared when status leaves paid and set again on a later paid transition.
     * previous_attributes.paid_at.anyOf[1] (Value): string. When the invoice most recently became
     * paid. Cleared when status leaves paid and set again on a later paid transition. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value):
     * null. previous_attributes.payment_due (Optional): {@link
     * InvoicePaymentDuePreviousAttributes} or null. The resolved due-date policy. Send this object
     * back when updating the draft; payment_terms captures the term's current revision again.
     * previous_attributes.payment_due.anyOf[1] (Value): {@link
     * InvoicePaymentDuePreviousAttributes}. previous_attributes.payment_due.anyOf[2] (Value):
     * null. previous_attributes.payment_terms_snapshot (Optional): {@link
     * InvoicePaymentTermsSnapshotPreviousAttributes} or null. The payment term captured on the
     * draft, with its due date rule and late fee policy. Later changes to the payment term don't
     * affect this invoice. previous_attributes.payment_terms_snapshot.anyOf[1] (Value): {@link
     * InvoicePaymentTermsSnapshotPreviousAttributes}.
     * previous_attributes.payment_terms_snapshot.anyOf[2] (Value): null.
     * previous_attributes.placing_checkout_session_id (Optional): string or null. The checkout
     * session whose buyer placed this invoice's order on account. Null when you created the
     * invoice yourself. previous_attributes.placing_checkout_session_id.anyOf[1] (Value): string.
     * The checkout session whose buyer placed this invoice's order on account. Null when you
     * created the invoice yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     * previous_attributes.placing_checkout_session_id.anyOf[2] (Value): null.
     * previous_attributes.platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes}
     * or null. The active rule for payments Flint collects for this invoice. Omitted when no rule
     * is set. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.po_number (Optional): string or null. The buyer's purchase order
     * number, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.po_number.anyOf[1] (Value): string. The buyer's purchase order number,
     * printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.po_number.anyOf[2] (Value): null. previous_attributes.pricing_amounts
     * (Optional): {@link PricingAmountsPreviousAttributes} or null. The invoice pricing totals,
     * frozen at issue. A draft previews the backing order. total_money excludes late fees, which
     * are in settlement_amounts.late_fee_money. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null.
     * previous_attributes.recipient_email (Optional): string or null. Where Flint emails the
     * invoice and its reminders. Email delivery requires it at issue. `null` when unset.
     * previous_attributes.recipient_email.anyOf[1] (Value): string. Where Flint emails the invoice
     * and its reminders. Email delivery requires it at issue. `null` when unset.
     * previous_attributes.recipient_email.anyOf[2] (Value): null. previous_attributes.reference
     * (Optional): string or null. Your reference for the invoice, printed on the invoice and PDF.
     * The buyer's purchase order number goes in po_number. It cannot change after issue. `null`
     * when unset. previous_attributes.reference.anyOf[1] (Value): string. Your reference for the
     * invoice, printed on the invoice and PDF. The buyer's purchase order number goes in
     * po_number. It cannot change after issue. `null` when unset.
     * previous_attributes.reference.anyOf[2] (Value): null. previous_attributes.refund_status
     * (Optional): string or null. How much of the collected money has been refunded. It doesn't
     * change status. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. How much of the collected money
     * has been refunded. It doesn't change status. Value enum: "none", "partially_refunded",
     * "refunded". previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.reminders_paused (Optional): boolean or null. Whether automatic
     * reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
     * previous_attributes.reminders_paused.anyOf[1] (Value): boolean. Whether automatic reminders
     * are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
     * previous_attributes.reminders_paused.anyOf[2] (Value): null.
     * previous_attributes.reminders_paused_at (Optional): string or null. When automatic reminders
     * were paused. Absent while reminders are active.
     * previous_attributes.reminders_paused_at.anyOf[1] (Value): string. When automatic reminders
     * were paused. Absent while reminders are active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.reminders_paused_at.anyOf[2] (Value): null.
     * previous_attributes.remit_to_address (Optional): {@link AddressPreviousAttributes} or null.
     * Where the buyer sends offline payments, shown on the invoice. Defaults to the invoice
     * settings remit-to address. previous_attributes.remit_to_address.anyOf[1] (Value): {@link
     * AddressPreviousAttributes}. previous_attributes.remit_to_address.anyOf[2] (Value): null.
     * previous_attributes.schedule_entries (Optional): Array of {@link
     * InvoiceScheduleEntryPreviousAttributes} or null. The payment schedule, in schedule order.
     * Always [] when the invoice has no schedule and is collected in one balance.
     * previous_attributes.schedule_entries.anyOf[1] (Value): Array of {@link
     * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order. Always []
     * when the invoice has no schedule and is collected in one balance.
     * previous_attributes.schedule_entries.anyOf[1][] (Value): {@link
     * InvoiceScheduleEntryPreviousAttributes}. previous_attributes.schedule_entries.anyOf[2]
     * (Value): null. previous_attributes.scheduled_issue_at (Optional): string or null. When Flint
     * will issue and deliver this draft. `null` when no issue is scheduled. Cleared when the draft
     * is issued or voided, or when you send null. previous_attributes.scheduled_issue_at.anyOf[1]
     * (Value): string. When Flint will issue and deliver this draft. `null` when no issue is
     * scheduled. Cleared when the draft is issued or voided, or when you send null. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.scheduled_issue_at.anyOf[2]
     * (Value): null. previous_attributes.service_date (Optional): string or null. The calendar
     * date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written,
     * without timezone conversion. `null` when unset. previous_attributes.service_date.anyOf[1]
     * (Value): string. The calendar date of the billed service, in YYYY-MM-DD format. The invoice
     * and PDF print it as written, without timezone conversion. `null` when unset. Format: date.
     * Example: "2026-08-02". previous_attributes.service_date.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * InvoiceSettlementAmountsPreviousAttributes} or null. Payments, refunds, write-offs,
     * allocated credit notes, late fees, and the remaining invoice balance. The remaining balance
     * equals billed_total_money minus paid_money, credited_money, and written_off_money, floored
     * at zero. It is 0 on paid, credited, uncollectible, and voided invoices, and equals the
     * invoice price on a draft. Refunds and card chargebacks don't change it. Lost bank returns
     * reopen the balance. previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * InvoiceSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.snapshot (Optional): {@link
     * InvoiceSnapshotPreviousAttributes} or null. The billing content of the invoice: line items,
     * discounts, charges, tip, and tax. A draft previews the backing order; issue freezes it, and
     * later order changes don't reach an issued invoice. previous_attributes.snapshot.anyOf[1]
     * (Value): {@link InvoiceSnapshotPreviousAttributes}. previous_attributes.snapshot.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Current invoice
     * status. paid and credited close the current balance and can reopen to open or partially_paid
     * after a payment or credit allocation reversal; invoice.reopened reports that change. An
     * uncollectible invoice accepts manual recovery payments and becomes paid when fully
     * recovered; reversals restore the write-off. voided is final. Refunds change refund_status
     * without reopening the balance. An ACH bank return reverses paid_money and reopens the
     * balance. A lost card chargeback leaves paid_money, the balance, and status unchanged;
     * collecting it again requires a new invoice. Value enum: "draft", "open", "partially_paid",
     * "paid", "voided", "uncollectible", "credited". previous_attributes.status.anyOf[1] (Value):
     * string. Current invoice status. paid and credited close the current balance and can reopen
     * to open or partially_paid after a payment or credit allocation reversal; invoice.reopened
     * reports that change. An uncollectible invoice accepts manual recovery payments and becomes
     * paid when fully recovered; reversals restore the write-off. voided is final. Refunds change
     * refund_status without reopening the balance. An ACH bank return reverses paid_money and
     * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
     * unchanged; collecting it again requires a new invoice. Value enum: "draft", "open",
     * "partially_paid", "paid", "voided", "uncollectible", "credited".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The subscription the backing order belongs to, copied when the
     * draft is created and never changed. `null` when the order isn't part of a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. The subscription the backing
     * order belongs to, copied when the draft is created and never changed. `null` when the order
     * isn't part of a subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "collect", "issue", "mark_uncollectible", "void".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "collect", "issue", "mark_uncollectible", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "collect",
     * "issue", "mark_uncollectible", "void". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.timezone (Optional): string or null. IANA time zone
     * snapshot for invoice due dates, reminders, and late fee calendar days. Taken from the
     * merchant's timezone when the draft is written, or UTC when unset. Later merchant changes do
     * not alter this invoice's calendar. previous_attributes.timezone.anyOf[1] (Value): string.
     * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar days. Taken
     * from the merchant's timezone when the draft is written, or UTC when unset. Later merchant
     * changes do not alter this invoice's calendar. previous_attributes.timezone.anyOf[2] (Value):
     * null. previous_attributes.uncollectible_at (Optional): string or null. When the invoice was
     * marked uncollectible. previous_attributes.uncollectible_at.anyOf[1] (Value): string. When
     * the invoice was marked uncollectible. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.uncollectible_at.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the invoice last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the invoice last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current invoice
     * version. Send this as expected_version when updating the draft.
     * previous_attributes.version.anyOf[1] (Value): integer. Current invoice version. Send this as
     * expected_version when updating the draft. Format: int64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null. previous_attributes.viewed_at
     * (Optional): string or null. When the buyer first opened the invoice through its hosted
     * invoice link. Recorded on a best-effort basis. previous_attributes.viewed_at.anyOf[1]
     * (Value): string. When the buyer first opened the invoice through its hosted invoice link.
     * Recorded on a best-effort basis. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.viewed_at.anyOf[2] (Value): null. previous_attributes.voided_at
     * (Optional): string or null. When the invoice was voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the invoice was voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /** The resource snapshot, without expansions. Webhooks omit these fields: `public_url`. */
        "object": WebhookInvoice;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. cc_emails (Optional): Array of string or null.
         * Additional recipients copied on the invoice email and every reminder. cc_emails.anyOf[1]
         * (Value): Array of string. Additional recipients copied on the invoice email and every
         * reminder. cc_emails.anyOf[1][] (Value): string. cc_emails.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the current closed interval began. Cleared
         * when status returns to open or partially_paid. A direct move between closed statuses
         * preserves this timestamp. closed_at.anyOf[1] (Value): string. When the current closed
         * interval began. Cleared when status returns to open or partially_paid. A direct move
         * between closed statuses preserves this timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. collection (Optional): {@link
         * InvoiceCollectionPreviousAttributes} or null. How this invoice is collected, resolved
         * when the draft is written. Send this object back when updating its collection policy.
         * collection.anyOf[1] (Value): {@link InvoiceCollectionPreviousAttributes}.
         * collection.anyOf[2] (Value): null. collection_block_status (Optional): string or null.
         * Whether collection is blocked. While it is inventory_blocked, collection attempts return
         * 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
         * "inventory_blocked", "resolved". collection_block_status.anyOf[1] (Value): string.
         * Whether collection is blocked. While it is inventory_blocked, collection attempts return
         * 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
         * "inventory_blocked", "resolved". collection_block_status.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the invoice was created. created_at.anyOf[1]
         * (Value): string. When the invoice was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * currently_due_schedule_entry_id (Optional): string or null. The schedule entry that the
         * next online payment applies to. Omitted when there is no schedule or no eligible entry
         * due now. currently_due_schedule_entry_id.anyOf[1] (Value): string. The schedule entry
         * that the next online payment applies to. Omitted when there is no schedule or no
         * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
         * currently_due_schedule_entry_id.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Summary of the billed customer.
         * Returned only with expand=customer. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. Customer billed by this invoice. Absent when the invoice has
         * no customer. customer_id.anyOf[1] (Value): string. Customer billed by this invoice.
         * Absent when the invoice has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. delivery_mode (Optional): string or null. How issue
         * delivered the invoice. Value enum: "email", "caller_managed". delivery_mode.anyOf[1]
         * (Value): string. How issue delivered the invoice. Value enum: "email", "caller_managed".
         * delivery_mode.anyOf[2] (Value): null. due_date (Optional): string or null. Calendar due
         * date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding
         * balance becomes overdue only after this date ends. Automatic collection runs at the
         * later of issue and the start of this date. With payment terms, issue computes this date
         * from issued_at. Absent when there is no due date. due_date.anyOf[1] (Value): string.
         * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The
         * outstanding balance becomes overdue only after this date ends. Automatic collection runs
         * at the later of issue and the start of this date. With payment terms, issue computes
         * this date from issued_at. Absent when there is no due date. Format: date. Example:
         * "2026-08-02". due_date.anyOf[2] (Value): null. external_reference_id (Optional): string
         * or null. Caller-owned identifier for this resource in an external system. Use it as your
         * sync key: it isn't printed on the invoice. `null` when unset.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. Use it as your sync key: it isn't printed on the
         * invoice. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. footer (Optional): string or null. Fine
         * print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
         * unset. footer.anyOf[1] (Value): string. Fine print at the bottom of the invoice and PDF.
         * It cannot change after issue. `null` when unset. footer.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[2] (Value): null. invoice_id (Optional): string or null. Flint
         * invoice ID. invoice_id.anyOf[1] (Value): string. Flint invoice ID. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. invoice_number
         * (Optional): string or null. Sequential document number assigned when the invoice is
         * issued. Numbering is per merchant, with test and live mode numbered independently.
         * invoice_number.anyOf[1] (Value): string. Sequential document number assigned when the
         * invoice is issued. Numbering is per merchant, with test and live mode numbered
         * independently. invoice_number.anyOf[2] (Value): null. is_overdue (Optional): boolean or
         * null. Whether the invoice is open or partially_paid and past due with a balance
         * remaining. Without schedule_entries, the due_date has ended in timezone (UTC when
         * absent) and outstanding_money is above zero; with them, at least one entry is overdue.
         * Computed when the invoice is read. is_overdue.anyOf[1] (Value): boolean. Whether the
         * invoice is open or partially_paid and past due with a balance remaining. Without
         * schedule_entries, the due_date has ended in timezone (UTC when absent) and
         * outstanding_money is above zero; with them, at least one entry is overdue. Computed when
         * the invoice is read. is_overdue.anyOf[2] (Value): null. issued_at (Optional): string or
         * null. When the invoice was issued. Absent on a draft. issued_at.anyOf[1] (Value):
         * string. When the invoice was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". issued_at.anyOf[2] (Value): null. late_fees (Optional): Array of
         * {@link InvoiceLateFeePreviousAttributes} or null. Late fees assessed on this invoice,
         * each with its paid, waived, written-off, and outstanding amounts.
         * settlement_amounts.late_fee_money is their assessed total minus waivers.
         * late_fees.anyOf[1] (Value): Array of {@link InvoiceLateFeePreviousAttributes}. Late fees
         * assessed on this invoice, each with its paid, waived, written-off, and outstanding
         * amounts. settlement_amounts.late_fee_money is their assessed total minus waivers.
         * late_fees.anyOf[1][] (Value): {@link InvoiceLateFeePreviousAttributes}.
         * late_fees.anyOf[2] (Value): null. memo (Optional): string or null. Message to the
         * customer, printed on the invoice and PDF. It cannot change after issue. `null` when
         * unset. memo.anyOf[1] (Value): string. Message to the customer, printed on the invoice
         * and PDF. It cannot change after issue. `null` when unset. memo.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. Merchant that owns this invoice.
         * merchant_id.anyOf[1] (Value): string. Merchant that owns this invoice. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Caller-owned metadata. metadata.anyOf[1]
         * (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order (Optional): {@link
         * ExpandedOrderSummaryPreviousAttributes} or null. Summary of the backing order. Returned
         * only with expand=order. Present only when `expand` includes `order`; `null` when
         * expanded and there is no related order. order.anyOf[1] (Value): {@link
         * ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order this invoice bills. Every invoice has one; quick
         * pay creates it. order_id.anyOf[1] (Value): string. The order this invoice bills. Every
         * invoice has one; quick pay creates it. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_id.anyOf[2] (Value): null. paid_at (Optional): string or null. When the invoice
         * most recently became paid. Cleared when status leaves paid and set again on a later paid
         * transition. paid_at.anyOf[1] (Value): string. When the invoice most recently became
         * paid. Cleared when status leaves paid and set again on a later paid transition. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_due
         * (Optional): {@link InvoicePaymentDuePreviousAttributes} or null. The resolved due-date
         * policy. Send this object back when updating the draft; payment_terms captures the term's
         * current revision again. payment_due.anyOf[1] (Value): {@link
         * InvoicePaymentDuePreviousAttributes}. payment_due.anyOf[2] (Value): null.
         * payment_terms_snapshot (Optional): {@link InvoicePaymentTermsSnapshotPreviousAttributes}
         * or null. The payment term captured on the draft, with its due date rule and late fee
         * policy. Later changes to the payment term don't affect this invoice.
         * payment_terms_snapshot.anyOf[1] (Value): {@link
         * InvoicePaymentTermsSnapshotPreviousAttributes}. payment_terms_snapshot.anyOf[2] (Value):
         * null. placing_checkout_session_id (Optional): string or null. The checkout session whose
         * buyer placed this invoice's order on account. Null when you created the invoice
         * yourself. placing_checkout_session_id.anyOf[1] (Value): string. The checkout session
         * whose buyer placed this invoice's order on account. Null when you created the invoice
         * yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN". placing_checkout_session_id.anyOf[2]
         * (Value): null. platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes}
         * or null. The active rule for payments Flint collects for this invoice. Omitted when no
         * rule is set. platform_fee_rule.anyOf[1] (Value): {@link
         * PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null. po_number
         * (Optional): string or null. The buyer's purchase order number, printed on the invoice
         * and PDF. It cannot change after issue. `null` when unset. po_number.anyOf[1] (Value):
         * string. The buyer's purchase order number, printed on the invoice and PDF. It cannot
         * change after issue. `null` when unset. po_number.anyOf[2] (Value): null. pricing_amounts
         * (Optional): {@link PricingAmountsPreviousAttributes} or null. The invoice pricing
         * totals, frozen at issue. A draft previews the backing order. total_money excludes late
         * fees, which are in settlement_amounts.late_fee_money. pricing_amounts.anyOf[1] (Value):
         * {@link PricingAmountsPreviousAttributes}. pricing_amounts.anyOf[2] (Value): null.
         * recipient_email (Optional): string or null. Where Flint emails the invoice and its
         * reminders. Email delivery requires it at issue. `null` when unset.
         * recipient_email.anyOf[1] (Value): string. Where Flint emails the invoice and its
         * reminders. Email delivery requires it at issue. `null` when unset.
         * recipient_email.anyOf[2] (Value): null. reference (Optional): string or null. Your
         * reference for the invoice, printed on the invoice and PDF. The buyer's purchase order
         * number goes in po_number. It cannot change after issue. `null` when unset.
         * reference.anyOf[1] (Value): string. Your reference for the invoice, printed on the
         * invoice and PDF. The buyer's purchase order number goes in po_number. It cannot change
         * after issue. `null` when unset. reference.anyOf[2] (Value): null. refund_status
         * (Optional): string or null. How much of the collected money has been refunded. It
         * doesn't change status. Value enum: "none", "partially_refunded", "refunded".
         * refund_status.anyOf[1] (Value): string. How much of the collected money has been
         * refunded. It doesn't change status. Value enum: "none", "partially_refunded",
         * "refunded". refund_status.anyOf[2] (Value): null. reminders_paused (Optional): boolean
         * or null. Whether automatic reminders are paused. Set reminders_paused on PATCH
         * /v1/invoices/{invoice_id} to change it. reminders_paused.anyOf[1] (Value): boolean.
         * Whether automatic reminders are paused. Set reminders_paused on PATCH
         * /v1/invoices/{invoice_id} to change it. reminders_paused.anyOf[2] (Value): null.
         * reminders_paused_at (Optional): string or null. When automatic reminders were paused.
         * Absent while reminders are active. reminders_paused_at.anyOf[1] (Value): string. When
         * automatic reminders were paused. Absent while reminders are active. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". reminders_paused_at.anyOf[2] (Value): null.
         * remit_to_address (Optional): {@link AddressPreviousAttributes} or null. Where the buyer
         * sends offline payments, shown on the invoice. Defaults to the invoice settings remit-to
         * address. remit_to_address.anyOf[1] (Value): {@link AddressPreviousAttributes}.
         * remit_to_address.anyOf[2] (Value): null. schedule_entries (Optional): Array of {@link
         * InvoiceScheduleEntryPreviousAttributes} or null. The payment schedule, in schedule
         * order. Always [] when the invoice has no schedule and is collected in one balance.
         * schedule_entries.anyOf[1] (Value): Array of {@link
         * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order. Always
         * [] when the invoice has no schedule and is collected in one balance.
         * schedule_entries.anyOf[1][] (Value): {@link InvoiceScheduleEntryPreviousAttributes}.
         * schedule_entries.anyOf[2] (Value): null. scheduled_issue_at (Optional): string or null.
         * When Flint will issue and deliver this draft. `null` when no issue is scheduled. Cleared
         * when the draft is issued or voided, or when you send null. scheduled_issue_at.anyOf[1]
         * (Value): string. When Flint will issue and deliver this draft. `null` when no issue is
         * scheduled. Cleared when the draft is issued or voided, or when you send null. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". scheduled_issue_at.anyOf[2] (Value): null.
         * service_date (Optional): string or null. The calendar date of the billed service, in
         * YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion.
         * `null` when unset. service_date.anyOf[1] (Value): string. The calendar date of the
         * billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without
         * timezone conversion. `null` when unset. Format: date. Example: "2026-08-02".
         * service_date.anyOf[2] (Value): null. settlement_amounts (Optional): {@link
         * InvoiceSettlementAmountsPreviousAttributes} or null. Payments, refunds, write-offs,
         * allocated credit notes, late fees, and the remaining invoice balance. The remaining
         * balance equals billed_total_money minus paid_money, credited_money, and
         * written_off_money, floored at zero. It is 0 on paid, credited, uncollectible, and voided
         * invoices, and equals the invoice price on a draft. Refunds and card chargebacks don't
         * change it. Lost bank returns reopen the balance. settlement_amounts.anyOf[1] (Value):
         * {@link InvoiceSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value):
         * null. snapshot (Optional): {@link InvoiceSnapshotPreviousAttributes} or null. The
         * billing content of the invoice: line items, discounts, charges, tip, and tax. A draft
         * previews the backing order; issue freezes it, and later order changes don't reach an
         * issued invoice. snapshot.anyOf[1] (Value): {@link InvoiceSnapshotPreviousAttributes}.
         * snapshot.anyOf[2] (Value): null. status (Optional): string or null. Current invoice
         * status. paid and credited close the current balance and can reopen to open or
         * partially_paid after a payment or credit allocation reversal; invoice.reopened reports
         * that change. An uncollectible invoice accepts manual recovery payments and becomes paid
         * when fully recovered; reversals restore the write-off. voided is final. Refunds change
         * refund_status without reopening the balance. An ACH bank return reverses paid_money and
         * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
         * unchanged; collecting it again requires a new invoice. Value enum: "draft", "open",
         * "partially_paid", "paid", "voided", "uncollectible", "credited". status.anyOf[1]
         * (Value): string. Current invoice status. paid and credited close the current balance and
         * can reopen to open or partially_paid after a payment or credit allocation reversal;
         * invoice.reopened reports that change. An uncollectible invoice accepts manual recovery
         * payments and becomes paid when fully recovered; reversals restore the write-off. voided
         * is final. Refunds change refund_status without reopening the balance. An ACH bank return
         * reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money,
         * the balance, and status unchanged; collecting it again requires a new invoice. Value
         * enum: "draft", "open", "partially_paid", "paid", "voided", "uncollectible", "credited".
         * status.anyOf[2] (Value): null. subscription_id (Optional): string or null. The
         * subscription the backing order belongs to, copied when the draft is created and never
         * changed. `null` when the order isn't part of a subscription. subscription_id.anyOf[1]
         * (Value): string. The subscription the backing order belongs to, copied when the draft is
         * created and never changed. `null` when the order isn't part of a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * for this resource now, based on stored state. Independent of the caller's permissions;
         * each action still requires its route's scope. Always [] when no action is available. []
         * enum: "collect", "issue", "mark_uncollectible", "void". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions Flint accepts for this resource now, based
         * on stored state. Independent of the caller's permissions; each action still requires its
         * route's scope. Always [] when no action is available. [] enum: "collect", "issue",
         * "mark_uncollectible", "void". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "collect", "issue", "mark_uncollectible", "void". supported_actions.anyOf[2] (Value):
         * null. timezone (Optional): string or null. IANA time zone snapshot for invoice due
         * dates, reminders, and late fee calendar days. Taken from the merchant's timezone when
         * the draft is written, or UTC when unset. Later merchant changes do not alter this
         * invoice's calendar. timezone.anyOf[1] (Value): string. IANA time zone snapshot for
         * invoice due dates, reminders, and late fee calendar days. Taken from the merchant's
         * timezone when the draft is written, or UTC when unset. Later merchant changes do not
         * alter this invoice's calendar. timezone.anyOf[2] (Value): null. uncollectible_at
         * (Optional): string or null. When the invoice was marked uncollectible.
         * uncollectible_at.anyOf[1] (Value): string. When the invoice was marked uncollectible.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". uncollectible_at.anyOf[2] (Value):
         * null. updated_at (Optional): string or null. When the invoice last changed.
         * updated_at.anyOf[1] (Value): string. When the invoice last changed. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current invoice version. Send this as expected_version when updating
         * the draft. version.anyOf[1] (Value): integer. Current invoice version. Send this as
         * expected_version when updating the draft. Format: int64. minimum: 1. version.anyOf[2]
         * (Value): null. viewed_at (Optional): string or null. When the buyer first opened the
         * invoice through its hosted invoice link. Recorded on a best-effort basis.
         * viewed_at.anyOf[1] (Value): string. When the buyer first opened the invoice through its
         * hosted invoice link. Recorded on a best-effort basis. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". viewed_at.anyOf[2] (Value): null. voided_at (Optional): string
         * or null. When the invoice was voided. voided_at.anyOf[1] (Value): string. When the
         * invoice was voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Additional recipients copied on the invoice email and every reminder. anyOf[1]
             * (Value): Array of string. Additional recipients copied on the invoice email and
             * every reminder. anyOf[1][] (Value): string. anyOf[2] (Value): null.
             */
            "cc_emails"?: ((Array<string>) | (null));
            /**
             * When the current closed interval began. Cleared when status returns to open or
             * partially_paid. A direct move between closed statuses preserves this timestamp.
             * anyOf[1] (Value): string. When the current closed interval began. Cleared when
             * status returns to open or partially_paid. A direct move between closed statuses
             * preserves this timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * How this invoice is collected, resolved when the draft is written. Send this object
             * back when updating its collection policy. anyOf[1] (Value): {@link
             * InvoiceCollectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "collection"?: ((InvoiceCollectionPreviousAttributes) | (null));
            /**
             * Whether collection is blocked. While it is inventory_blocked, collection attempts
             * return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum:
             * "none", "inventory_blocked", "resolved". anyOf[1] (Value): string. Whether
             * collection is blocked. While it is inventory_blocked, collection attempts return 409
             * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
             * "inventory_blocked", "resolved". anyOf[2] (Value): null.
             */
            "collection_block_status"?: (("none" | "inventory_blocked" | "resolved" | (string & {})) | (null));
            /**
             * When the invoice was created. anyOf[1] (Value): string. When the invoice was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The schedule entry that the next online payment applies to. Omitted when there is no
             * schedule or no eligible entry due now. anyOf[1] (Value): string. The schedule entry
             * that the next online payment applies to. Omitted when there is no schedule or no
             * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R". anyOf[2]
             * (Value): null.
             */
            "currently_due_schedule_entry_id"?: ((string) | (null));
            /**
             * Summary of the billed customer. Returned only with expand=customer. Present only
             * when `expand` includes `customer`; `null` when expanded and there is no related
             * customer. anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer billed by this invoice. Absent when the invoice has no customer. anyOf[1]
             * (Value): string. Customer billed by this invoice. Absent when the invoice has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * How issue delivered the invoice. Value enum: "email", "caller_managed". anyOf[1]
             * (Value): string. How issue delivered the invoice. Value enum: "email",
             * "caller_managed". anyOf[2] (Value): null.
             */
            "delivery_mode"?: (("email" | "caller_managed" | (string & {})) | (null));
            /**
             * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent).
             * The outstanding balance becomes overdue only after this date ends. Automatic
             * collection runs at the later of issue and the start of this date. With payment
             * terms, issue computes this date from issued_at. Absent when there is no due date.
             * anyOf[1] (Value): string. Calendar due date in YYYY-MM-DD format, interpreted in
             * timezone (UTC when absent). The outstanding balance becomes overdue only after this
             * date ends. Automatic collection runs at the later of issue and the start of this
             * date. With payment terms, issue computes this date from issued_at. Absent when there
             * is no due date. Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
             */
            "due_date"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. Use it as your sync
             * key: it isn't printed on the invoice. `null` when unset. anyOf[1] (Value): string.
             * Caller-owned identifier for this resource in an external system. Use it as your sync
             * key: it isn't printed on the invoice. `null` when unset. minLength: 1. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Fine print at the bottom of the invoice and PDF. It cannot change after issue.
             * `null` when unset. anyOf[1] (Value): string. Fine print at the bottom of the invoice
             * and PDF. It cannot change after issue. `null` when unset. anyOf[2] (Value): null.
             */
            "footer"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Flint invoice ID. anyOf[1] (Value): string. Flint invoice ID. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Sequential document number assigned when the invoice is issued. Numbering is per
             * merchant, with test and live mode numbered independently. anyOf[1] (Value): string.
             * Sequential document number assigned when the invoice is issued. Numbering is per
             * merchant, with test and live mode numbered independently. anyOf[2] (Value): null.
             */
            "invoice_number"?: ((string) | (null));
            /**
             * Whether the invoice is open or partially_paid and past due with a balance remaining.
             * Without schedule_entries, the due_date has ended in timezone (UTC when absent) and
             * outstanding_money is above zero; with them, at least one entry is overdue. Computed
             * when the invoice is read. anyOf[1] (Value): boolean. Whether the invoice is open or
             * partially_paid and past due with a balance remaining. Without schedule_entries, the
             * due_date has ended in timezone (UTC when absent) and outstanding_money is above
             * zero; with them, at least one entry is overdue. Computed when the invoice is read.
             * anyOf[2] (Value): null.
             */
            "is_overdue"?: ((boolean) | (null));
            /**
             * When the invoice was issued. Absent on a draft. anyOf[1] (Value): string. When the
             * invoice was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "issued_at"?: ((string) | (null));
            /**
             * Late fees assessed on this invoice, each with its paid, waived, written-off, and
             * outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus
             * waivers. anyOf[1] (Value): Array of {@link InvoiceLateFeePreviousAttributes}. Late
             * fees assessed on this invoice, each with its paid, waived, written-off, and
             * outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus
             * waivers. anyOf[1][] (Value): {@link InvoiceLateFeePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "late_fees"?: ((Array<InvoiceLateFeePreviousAttributes>) | (null));
            /**
             * Message to the customer, printed on the invoice and PDF. It cannot change after
             * issue. `null` when unset. anyOf[1] (Value): string. Message to the customer, printed
             * on the invoice and PDF. It cannot change after issue. `null` when unset. anyOf[2]
             * (Value): null.
             */
            "memo"?: ((string) | (null));
            /**
             * Merchant that owns this invoice. anyOf[1] (Value): string. Merchant that owns this
             * invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Caller-owned metadata. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value):
             * null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Summary of the backing order. Returned only with expand=order. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order this invoice bills. Every invoice has one; quick pay creates it. anyOf[1]
             * (Value): string. The order this invoice bills. Every invoice has one; quick pay
             * creates it. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * When the invoice most recently became paid. Cleared when status leaves paid and set
             * again on a later paid transition. anyOf[1] (Value): string. When the invoice most
             * recently became paid. Cleared when status leaves paid and set again on a later paid
             * transition. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * The resolved due-date policy. Send this object back when updating the draft;
             * payment_terms captures the term's current revision again. anyOf[1] (Value): {@link
             * InvoicePaymentDuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_due"?: ((InvoicePaymentDuePreviousAttributes) | (null));
            /**
             * The payment term captured on the draft, with its due date rule and late fee policy.
             * Later changes to the payment term don't affect this invoice. anyOf[1] (Value):
             * {@link InvoicePaymentTermsSnapshotPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_terms_snapshot"?: ((InvoicePaymentTermsSnapshotPreviousAttributes) | (null));
            /**
             * The checkout session whose buyer placed this invoice's order on account. Null when
             * you created the invoice yourself. anyOf[1] (Value): string. The checkout session
             * whose buyer placed this invoice's order on account. Null when you created the
             * invoice yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "placing_checkout_session_id"?: ((string) | (null));
            /**
             * The active rule for payments Flint collects for this invoice. Omitted when no rule
             * is set. anyOf[1] (Value): {@link PlatformFeeRulePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * The buyer's purchase order number, printed on the invoice and PDF. It cannot change
             * after issue. `null` when unset. anyOf[1] (Value): string. The buyer's purchase order
             * number, printed on the invoice and PDF. It cannot change after issue. `null` when
             * unset. anyOf[2] (Value): null.
             */
            "po_number"?: ((string) | (null));
            /**
             * The invoice pricing totals, frozen at issue. A draft previews the backing order.
             * total_money excludes late fees, which are in settlement_amounts.late_fee_money.
             * anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * Where Flint emails the invoice and its reminders. Email delivery requires it at
             * issue. `null` when unset. anyOf[1] (Value): string. Where Flint emails the invoice
             * and its reminders. Email delivery requires it at issue. `null` when unset. anyOf[2]
             * (Value): null.
             */
            "recipient_email"?: ((string) | (null));
            /**
             * Your reference for the invoice, printed on the invoice and PDF. The buyer's purchase
             * order number goes in po_number. It cannot change after issue. `null` when unset.
             * anyOf[1] (Value): string. Your reference for the invoice, printed on the invoice and
             * PDF. The buyer's purchase order number goes in po_number. It cannot change after
             * issue. `null` when unset. anyOf[2] (Value): null.
             */
            "reference"?: ((string) | (null));
            /**
             * How much of the collected money has been refunded. It doesn't change status. Value
             * enum: "none", "partially_refunded", "refunded". anyOf[1] (Value): string. How much
             * of the collected money has been refunded. It doesn't change status. Value enum:
             * "none", "partially_refunded", "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Whether automatic reminders are paused. Set reminders_paused on PATCH
             * /v1/invoices/{invoice_id} to change it. anyOf[1] (Value): boolean. Whether automatic
             * reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to
             * change it. anyOf[2] (Value): null.
             */
            "reminders_paused"?: ((boolean) | (null));
            /**
             * When automatic reminders were paused. Absent while reminders are active. anyOf[1]
             * (Value): string. When automatic reminders were paused. Absent while reminders are
             * active. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "reminders_paused_at"?: ((string) | (null));
            /**
             * Where the buyer sends offline payments, shown on the invoice. Defaults to the
             * invoice settings remit-to address. anyOf[1] (Value): {@link
             * AddressPreviousAttributes}. anyOf[2] (Value): null.
             */
            "remit_to_address"?: ((AddressPreviousAttributes) | (null));
            /**
             * The payment schedule, in schedule order. Always [] when the invoice has no schedule
             * and is collected in one balance. anyOf[1] (Value): Array of {@link
             * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order.
             * Always [] when the invoice has no schedule and is collected in one balance.
             * anyOf[1][] (Value): {@link InvoiceScheduleEntryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "schedule_entries"?: ((Array<InvoiceScheduleEntryPreviousAttributes>) | (null));
            /**
             * When Flint will issue and deliver this draft. `null` when no issue is scheduled.
             * Cleared when the draft is issued or voided, or when you send null. anyOf[1] (Value):
             * string. When Flint will issue and deliver this draft. `null` when no issue is
             * scheduled. Cleared when the draft is issued or voided, or when you send null.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_issue_at"?: ((string) | (null));
            /**
             * The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF
             * print it as written, without timezone conversion. `null` when unset. anyOf[1]
             * (Value): string. The calendar date of the billed service, in YYYY-MM-DD format. The
             * invoice and PDF print it as written, without timezone conversion. `null` when unset.
             * Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
             */
            "service_date"?: ((string) | (null));
            /**
             * Payments, refunds, write-offs, allocated credit notes, late fees, and the remaining
             * invoice balance. The remaining balance equals billed_total_money minus paid_money,
             * credited_money, and written_off_money, floored at zero. It is 0 on paid, credited,
             * uncollectible, and voided invoices, and equals the invoice price on a draft. Refunds
             * and card chargebacks don't change it. Lost bank returns reopen the balance. anyOf[1]
             * (Value): {@link InvoiceSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((InvoiceSettlementAmountsPreviousAttributes) | (null));
            /**
             * The billing content of the invoice: line items, discounts, charges, tip, and tax. A
             * draft previews the backing order; issue freezes it, and later order changes don't
             * reach an issued invoice. anyOf[1] (Value): {@link
             * InvoiceSnapshotPreviousAttributes}. anyOf[2] (Value): null.
             */
            "snapshot"?: ((InvoiceSnapshotPreviousAttributes) | (null));
            /**
             * Current invoice status. paid and credited close the current balance and can reopen
             * to open or partially_paid after a payment or credit allocation reversal;
             * invoice.reopened reports that change. An uncollectible invoice accepts manual
             * recovery payments and becomes paid when fully recovered; reversals restore the
             * write-off. voided is final. Refunds change refund_status without reopening the
             * balance. An ACH bank return reverses paid_money and reopens the balance. A lost card
             * chargeback leaves paid_money, the balance, and status unchanged; collecting it again
             * requires a new invoice. Value enum: "draft", "open", "partially_paid", "paid",
             * "voided", "uncollectible", "credited". anyOf[1] (Value): string. Current invoice
             * status. paid and credited close the current balance and can reopen to open or
             * partially_paid after a payment or credit allocation reversal; invoice.reopened
             * reports that change. An uncollectible invoice accepts manual recovery payments and
             * becomes paid when fully recovered; reversals restore the write-off. voided is final.
             * Refunds change refund_status without reopening the balance. An ACH bank return
             * reverses paid_money and reopens the balance. A lost card chargeback leaves
             * paid_money, the balance, and status unchanged; collecting it again requires a new
             * invoice. Value enum: "draft", "open", "partially_paid", "paid", "voided",
             * "uncollectible", "credited". anyOf[2] (Value): null.
             */
            "status"?: (("draft"
                | "open"
                | "partially_paid"
                | "paid"
                | "voided"
                | "uncollectible"
                | "credited"
                | (string & {}))
                | (null));
            /**
             * The subscription the backing order belongs to, copied when the draft is created and
             * never changed. `null` when the order isn't part of a subscription. anyOf[1] (Value):
             * string. The subscription the backing order belongs to, copied when the draft is
             * created and never changed. `null` when the order isn't part of a subscription.
             * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "collect", "issue",
             * "mark_uncollectible", "void". anyOf[1] (Value): Array of string. Lifecycle actions
             * Flint accepts for this resource now, based on stored state. Independent of the
             * caller's permissions; each action still requires its route's scope. Always [] when
             * no action is available. [] enum: "collect", "issue", "mark_uncollectible", "void".
             * anyOf[1][] (Value): string. Value enum: "collect", "issue", "mark_uncollectible",
             * "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"collect" | "issue" | "mark_uncollectible" | "void" | (string & {})>) | (null));
            /**
             * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar
             * days. Taken from the merchant's timezone when the draft is written, or UTC when
             * unset. Later merchant changes do not alter this invoice's calendar. anyOf[1]
             * (Value): string. IANA time zone snapshot for invoice due dates, reminders, and late
             * fee calendar days. Taken from the merchant's timezone when the draft is written, or
             * UTC when unset. Later merchant changes do not alter this invoice's calendar.
             * anyOf[2] (Value): null.
             */
            "timezone"?: ((string) | (null));
            /**
             * When the invoice was marked uncollectible. anyOf[1] (Value): string. When the
             * invoice was marked uncollectible. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "uncollectible_at"?: ((string) | (null));
            /**
             * When the invoice last changed. anyOf[1] (Value): string. When the invoice last
             * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current invoice version. Send this as expected_version when updating the draft.
             * anyOf[1] (Value): integer. Current invoice version. Send this as expected_version
             * when updating the draft. Format: int64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * When the buyer first opened the invoice through its hosted invoice link. Recorded on
             * a best-effort basis. anyOf[1] (Value): string. When the buyer first opened the
             * invoice through its hosted invoice link. Recorded on a best-effort basis. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "viewed_at"?: ((string) | (null));
            /**
             * When the invoice was voided. anyOf[1] (Value): string. When the invoice was voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "invoice.updated". */
    "event_type"?: "invoice.updated";
});
export type InvoiceVoidedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookInvoice;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "cc_emails"?: ((Array<string>) | (null));
            "closed_at"?: ((string) | (null));
            "collection"?: ((InvoiceCollectionPreviousAttributes) | (null));
            "collection_block_status"?: (("none" | "inventory_blocked" | "resolved" | (string & {})) | (null));
            "created_at"?: ((string) | (null));
            "currently_due_schedule_entry_id"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "delivery_mode"?: (("email" | "caller_managed" | (string & {})) | (null));
            "due_date"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "footer"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "invoice_id"?: ((string) | (null));
            "invoice_number"?: ((string) | (null));
            "is_overdue"?: ((boolean) | (null));
            "issued_at"?: ((string) | (null));
            "late_fees"?: ((Array<InvoiceLateFeePreviousAttributes>) | (null));
            "memo"?: ((string) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "paid_at"?: ((string) | (null));
            "payment_due"?: ((InvoicePaymentDuePreviousAttributes) | (null));
            "payment_terms_snapshot"?: ((InvoicePaymentTermsSnapshotPreviousAttributes) | (null));
            "placing_checkout_session_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "po_number"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "recipient_email"?: ((string) | (null));
            "reference"?: ((string) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "reminders_paused"?: ((boolean) | (null));
            "reminders_paused_at"?: ((string) | (null));
            "remit_to_address"?: ((AddressPreviousAttributes) | (null));
            "schedule_entries"?: ((Array<InvoiceScheduleEntryPreviousAttributes>) | (null));
            "scheduled_issue_at"?: ((string) | (null));
            "service_date"?: ((string) | (null));
            "settlement_amounts"?: ((InvoiceSettlementAmountsPreviousAttributes) | (null));
            "snapshot"?: ((InvoiceSnapshotPreviousAttributes) | (null));
            "status"?: (("draft"
                | "open"
                | "partially_paid"
                | "paid"
                | "voided"
                | "uncollectible"
                | "credited"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"collect" | "issue" | "mark_uncollectible" | "void" | (string & {})>) | (null));
            "timezone"?: ((string) | (null));
            "uncollectible_at"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "viewed_at"?: ((string) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "invoice.voided";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookInvoice;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "cc_emails"?: ((Array<string>) | (null));
            "closed_at"?: ((string) | (null));
            "collection"?: ((InvoiceCollectionPreviousAttributes) | (null));
            "collection_block_status"?: (("none" | "inventory_blocked" | "resolved" | (string & {})) | (null));
            "created_at"?: ((string) | (null));
            "currently_due_schedule_entry_id"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "delivery_mode"?: (("email" | "caller_managed" | (string & {})) | (null));
            "due_date"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "footer"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "invoice_id"?: ((string) | (null));
            "invoice_number"?: ((string) | (null));
            "is_overdue"?: ((boolean) | (null));
            "issued_at"?: ((string) | (null));
            "late_fees"?: ((Array<InvoiceLateFeePreviousAttributes>) | (null));
            "memo"?: ((string) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "paid_at"?: ((string) | (null));
            "payment_due"?: ((InvoicePaymentDuePreviousAttributes) | (null));
            "payment_terms_snapshot"?: ((InvoicePaymentTermsSnapshotPreviousAttributes) | (null));
            "placing_checkout_session_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "po_number"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "recipient_email"?: ((string) | (null));
            "reference"?: ((string) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "reminders_paused"?: ((boolean) | (null));
            "reminders_paused_at"?: ((string) | (null));
            "remit_to_address"?: ((AddressPreviousAttributes) | (null));
            "schedule_entries"?: ((Array<InvoiceScheduleEntryPreviousAttributes>) | (null));
            "scheduled_issue_at"?: ((string) | (null));
            "service_date"?: ((string) | (null));
            "settlement_amounts"?: ((InvoiceSettlementAmountsPreviousAttributes) | (null));
            "snapshot"?: ((InvoiceSnapshotPreviousAttributes) | (null));
            "status"?: (("draft"
                | "open"
                | "partially_paid"
                | "paid"
                | "voided"
                | "uncollectible"
                | "credited"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"collect" | "issue" | "mark_uncollectible" | "void" | (string & {})>) | (null));
            "timezone"?: ((string) | (null));
            "uncollectible_at"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "viewed_at"?: ((string) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "invoice.voided";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "invoice.voided";
});
/**
 * The `invoice.voided` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type InvoiceVoidedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookInvoice}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `public_url`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.cc_emails (Optional): Array of string or null.
     * Additional recipients copied on the invoice email and every reminder.
     * previous_attributes.cc_emails.anyOf[1] (Value): Array of string. Additional recipients
     * copied on the invoice email and every reminder. previous_attributes.cc_emails.anyOf[1][]
     * (Value): string. previous_attributes.cc_emails.anyOf[2] (Value): null.
     * previous_attributes.closed_at (Optional): string or null. When the current closed interval
     * began. Cleared when status returns to open or partially_paid. A direct move between closed
     * statuses preserves this timestamp. previous_attributes.closed_at.anyOf[1] (Value): string.
     * When the current closed interval began. Cleared when status returns to open or
     * partially_paid. A direct move between closed statuses preserves this timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value):
     * null. previous_attributes.collection (Optional): {@link InvoiceCollectionPreviousAttributes}
     * or null. How this invoice is collected, resolved when the draft is written. Send this object
     * back when updating its collection policy. previous_attributes.collection.anyOf[1] (Value):
     * {@link InvoiceCollectionPreviousAttributes}. previous_attributes.collection.anyOf[2]
     * (Value): null. previous_attributes.collection_block_status (Optional): string or null.
     * Whether collection is blocked. While it is inventory_blocked, collection attempts return 409
     * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
     * "inventory_blocked", "resolved". previous_attributes.collection_block_status.anyOf[1]
     * (Value): string. Whether collection is blocked. While it is inventory_blocked, collection
     * attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum:
     * "none", "inventory_blocked", "resolved".
     * previous_attributes.collection_block_status.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the invoice was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the invoice was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.currently_due_schedule_entry_id (Optional): string or
     * null. The schedule entry that the next online payment applies to. Omitted when there is no
     * schedule or no eligible entry due now.
     * previous_attributes.currently_due_schedule_entry_id.anyOf[1] (Value): string. The schedule
     * entry that the next online payment applies to. Omitted when there is no schedule or no
     * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     * previous_attributes.currently_due_schedule_entry_id.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Summary of the billed customer. Returned only with expand=customer. Present only
     * when `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer billed by this
     * invoice. Absent when the invoice has no customer. previous_attributes.customer_id.anyOf[1]
     * (Value): string. Customer billed by this invoice. Absent when the invoice has no customer.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value):
     * null. previous_attributes.delivery_mode (Optional): string or null. How issue delivered the
     * invoice. Value enum: "email", "caller_managed". previous_attributes.delivery_mode.anyOf[1]
     * (Value): string. How issue delivered the invoice. Value enum: "email", "caller_managed".
     * previous_attributes.delivery_mode.anyOf[2] (Value): null. previous_attributes.due_date
     * (Optional): string or null. Calendar due date in YYYY-MM-DD format, interpreted in timezone
     * (UTC when absent). The outstanding balance becomes overdue only after this date ends.
     * Automatic collection runs at the later of issue and the start of this date. With payment
     * terms, issue computes this date from issued_at. Absent when there is no due date.
     * previous_attributes.due_date.anyOf[1] (Value): string. Calendar due date in YYYY-MM-DD
     * format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue
     * only after this date ends. Automatic collection runs at the later of issue and the start of
     * this date. With payment terms, issue computes this date from issued_at. Absent when there is
     * no due date. Format: date. Example: "2026-08-02". previous_attributes.due_date.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system. Use it as your sync key: it
     * isn't printed on the invoice. `null` when unset.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. Use it as your sync key: it isn't printed on the
     * invoice. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.footer
     * (Optional): string or null. Fine print at the bottom of the invoice and PDF. It cannot
     * change after issue. `null` when unset. previous_attributes.footer.anyOf[1] (Value): string.
     * Fine print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
     * unset. previous_attributes.footer.anyOf[2] (Value): null.
     * previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null. previous_attributes.invoice_id
     * (Optional): string or null. Flint invoice ID. previous_attributes.invoice_id.anyOf[1]
     * (Value): string. Flint invoice ID. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.invoice_number
     * (Optional): string or null. Sequential document number assigned when the invoice is issued.
     * Numbering is per merchant, with test and live mode numbered independently.
     * previous_attributes.invoice_number.anyOf[1] (Value): string. Sequential document number
     * assigned when the invoice is issued. Numbering is per merchant, with test and live mode
     * numbered independently. previous_attributes.invoice_number.anyOf[2] (Value): null.
     * previous_attributes.is_overdue (Optional): boolean or null. Whether the invoice is open or
     * partially_paid and past due with a balance remaining. Without schedule_entries, the due_date
     * has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at
     * least one entry is overdue. Computed when the invoice is read.
     * previous_attributes.is_overdue.anyOf[1] (Value): boolean. Whether the invoice is open or
     * partially_paid and past due with a balance remaining. Without schedule_entries, the due_date
     * has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at
     * least one entry is overdue. Computed when the invoice is read.
     * previous_attributes.is_overdue.anyOf[2] (Value): null. previous_attributes.issued_at
     * (Optional): string or null. When the invoice was issued. Absent on a draft.
     * previous_attributes.issued_at.anyOf[1] (Value): string. When the invoice was issued. Absent
     * on a draft. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.issued_at.anyOf[2] (Value): null. previous_attributes.late_fees
     * (Optional): Array of {@link InvoiceLateFeePreviousAttributes} or null. Late fees assessed on
     * this invoice, each with its paid, waived, written-off, and outstanding amounts.
     * settlement_amounts.late_fee_money is their assessed total minus waivers.
     * previous_attributes.late_fees.anyOf[1] (Value): Array of {@link
     * InvoiceLateFeePreviousAttributes}. Late fees assessed on this invoice, each with its paid,
     * waived, written-off, and outstanding amounts. settlement_amounts.late_fee_money is their
     * assessed total minus waivers. previous_attributes.late_fees.anyOf[1][] (Value): {@link
     * InvoiceLateFeePreviousAttributes}. previous_attributes.late_fees.anyOf[2] (Value): null.
     * previous_attributes.memo (Optional): string or null. Message to the customer, printed on the
     * invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.memo.anyOf[1] (Value): string. Message to the customer, printed on the
     * invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.memo.anyOf[2] (Value): null. previous_attributes.merchant_id (Optional):
     * string or null. Merchant that owns this invoice. previous_attributes.merchant_id.anyOf[1]
     * (Value): string. Merchant that owns this invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Caller-owned metadata.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. Summary of the backing order.
     * Returned only with expand=order. Present only when `expand` includes `order`; `null` when
     * expanded and there is no related order. previous_attributes.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummaryPreviousAttributes}. previous_attributes.order.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. The order this invoice bills. Every
     * invoice has one; quick pay creates it. previous_attributes.order_id.anyOf[1] (Value):
     * string. The order this invoice bills. Every invoice has one; quick pay creates it. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.paid_at (Optional): string or null. When the invoice most recently
     * became paid. Cleared when status leaves paid and set again on a later paid transition.
     * previous_attributes.paid_at.anyOf[1] (Value): string. When the invoice most recently became
     * paid. Cleared when status leaves paid and set again on a later paid transition. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value):
     * null. previous_attributes.payment_due (Optional): {@link
     * InvoicePaymentDuePreviousAttributes} or null. The resolved due-date policy. Send this object
     * back when updating the draft; payment_terms captures the term's current revision again.
     * previous_attributes.payment_due.anyOf[1] (Value): {@link
     * InvoicePaymentDuePreviousAttributes}. previous_attributes.payment_due.anyOf[2] (Value):
     * null. previous_attributes.payment_terms_snapshot (Optional): {@link
     * InvoicePaymentTermsSnapshotPreviousAttributes} or null. The payment term captured on the
     * draft, with its due date rule and late fee policy. Later changes to the payment term don't
     * affect this invoice. previous_attributes.payment_terms_snapshot.anyOf[1] (Value): {@link
     * InvoicePaymentTermsSnapshotPreviousAttributes}.
     * previous_attributes.payment_terms_snapshot.anyOf[2] (Value): null.
     * previous_attributes.placing_checkout_session_id (Optional): string or null. The checkout
     * session whose buyer placed this invoice's order on account. Null when you created the
     * invoice yourself. previous_attributes.placing_checkout_session_id.anyOf[1] (Value): string.
     * The checkout session whose buyer placed this invoice's order on account. Null when you
     * created the invoice yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     * previous_attributes.placing_checkout_session_id.anyOf[2] (Value): null.
     * previous_attributes.platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes}
     * or null. The active rule for payments Flint collects for this invoice. Omitted when no rule
     * is set. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.po_number (Optional): string or null. The buyer's purchase order
     * number, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.po_number.anyOf[1] (Value): string. The buyer's purchase order number,
     * printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.po_number.anyOf[2] (Value): null. previous_attributes.pricing_amounts
     * (Optional): {@link PricingAmountsPreviousAttributes} or null. The invoice pricing totals,
     * frozen at issue. A draft previews the backing order. total_money excludes late fees, which
     * are in settlement_amounts.late_fee_money. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null.
     * previous_attributes.recipient_email (Optional): string or null. Where Flint emails the
     * invoice and its reminders. Email delivery requires it at issue. `null` when unset.
     * previous_attributes.recipient_email.anyOf[1] (Value): string. Where Flint emails the invoice
     * and its reminders. Email delivery requires it at issue. `null` when unset.
     * previous_attributes.recipient_email.anyOf[2] (Value): null. previous_attributes.reference
     * (Optional): string or null. Your reference for the invoice, printed on the invoice and PDF.
     * The buyer's purchase order number goes in po_number. It cannot change after issue. `null`
     * when unset. previous_attributes.reference.anyOf[1] (Value): string. Your reference for the
     * invoice, printed on the invoice and PDF. The buyer's purchase order number goes in
     * po_number. It cannot change after issue. `null` when unset.
     * previous_attributes.reference.anyOf[2] (Value): null. previous_attributes.refund_status
     * (Optional): string or null. How much of the collected money has been refunded. It doesn't
     * change status. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. How much of the collected money
     * has been refunded. It doesn't change status. Value enum: "none", "partially_refunded",
     * "refunded". previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.reminders_paused (Optional): boolean or null. Whether automatic
     * reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
     * previous_attributes.reminders_paused.anyOf[1] (Value): boolean. Whether automatic reminders
     * are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
     * previous_attributes.reminders_paused.anyOf[2] (Value): null.
     * previous_attributes.reminders_paused_at (Optional): string or null. When automatic reminders
     * were paused. Absent while reminders are active.
     * previous_attributes.reminders_paused_at.anyOf[1] (Value): string. When automatic reminders
     * were paused. Absent while reminders are active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.reminders_paused_at.anyOf[2] (Value): null.
     * previous_attributes.remit_to_address (Optional): {@link AddressPreviousAttributes} or null.
     * Where the buyer sends offline payments, shown on the invoice. Defaults to the invoice
     * settings remit-to address. previous_attributes.remit_to_address.anyOf[1] (Value): {@link
     * AddressPreviousAttributes}. previous_attributes.remit_to_address.anyOf[2] (Value): null.
     * previous_attributes.schedule_entries (Optional): Array of {@link
     * InvoiceScheduleEntryPreviousAttributes} or null. The payment schedule, in schedule order.
     * Always [] when the invoice has no schedule and is collected in one balance.
     * previous_attributes.schedule_entries.anyOf[1] (Value): Array of {@link
     * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order. Always []
     * when the invoice has no schedule and is collected in one balance.
     * previous_attributes.schedule_entries.anyOf[1][] (Value): {@link
     * InvoiceScheduleEntryPreviousAttributes}. previous_attributes.schedule_entries.anyOf[2]
     * (Value): null. previous_attributes.scheduled_issue_at (Optional): string or null. When Flint
     * will issue and deliver this draft. `null` when no issue is scheduled. Cleared when the draft
     * is issued or voided, or when you send null. previous_attributes.scheduled_issue_at.anyOf[1]
     * (Value): string. When Flint will issue and deliver this draft. `null` when no issue is
     * scheduled. Cleared when the draft is issued or voided, or when you send null. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.scheduled_issue_at.anyOf[2]
     * (Value): null. previous_attributes.service_date (Optional): string or null. The calendar
     * date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written,
     * without timezone conversion. `null` when unset. previous_attributes.service_date.anyOf[1]
     * (Value): string. The calendar date of the billed service, in YYYY-MM-DD format. The invoice
     * and PDF print it as written, without timezone conversion. `null` when unset. Format: date.
     * Example: "2026-08-02". previous_attributes.service_date.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * InvoiceSettlementAmountsPreviousAttributes} or null. Payments, refunds, write-offs,
     * allocated credit notes, late fees, and the remaining invoice balance. The remaining balance
     * equals billed_total_money minus paid_money, credited_money, and written_off_money, floored
     * at zero. It is 0 on paid, credited, uncollectible, and voided invoices, and equals the
     * invoice price on a draft. Refunds and card chargebacks don't change it. Lost bank returns
     * reopen the balance. previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * InvoiceSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.snapshot (Optional): {@link
     * InvoiceSnapshotPreviousAttributes} or null. The billing content of the invoice: line items,
     * discounts, charges, tip, and tax. A draft previews the backing order; issue freezes it, and
     * later order changes don't reach an issued invoice. previous_attributes.snapshot.anyOf[1]
     * (Value): {@link InvoiceSnapshotPreviousAttributes}. previous_attributes.snapshot.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Current invoice
     * status. paid and credited close the current balance and can reopen to open or partially_paid
     * after a payment or credit allocation reversal; invoice.reopened reports that change. An
     * uncollectible invoice accepts manual recovery payments and becomes paid when fully
     * recovered; reversals restore the write-off. voided is final. Refunds change refund_status
     * without reopening the balance. An ACH bank return reverses paid_money and reopens the
     * balance. A lost card chargeback leaves paid_money, the balance, and status unchanged;
     * collecting it again requires a new invoice. Value enum: "draft", "open", "partially_paid",
     * "paid", "voided", "uncollectible", "credited". previous_attributes.status.anyOf[1] (Value):
     * string. Current invoice status. paid and credited close the current balance and can reopen
     * to open or partially_paid after a payment or credit allocation reversal; invoice.reopened
     * reports that change. An uncollectible invoice accepts manual recovery payments and becomes
     * paid when fully recovered; reversals restore the write-off. voided is final. Refunds change
     * refund_status without reopening the balance. An ACH bank return reverses paid_money and
     * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
     * unchanged; collecting it again requires a new invoice. Value enum: "draft", "open",
     * "partially_paid", "paid", "voided", "uncollectible", "credited".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The subscription the backing order belongs to, copied when the
     * draft is created and never changed. `null` when the order isn't part of a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. The subscription the backing
     * order belongs to, copied when the draft is created and never changed. `null` when the order
     * isn't part of a subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "collect", "issue", "mark_uncollectible", "void".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "collect", "issue", "mark_uncollectible", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "collect",
     * "issue", "mark_uncollectible", "void". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.timezone (Optional): string or null. IANA time zone
     * snapshot for invoice due dates, reminders, and late fee calendar days. Taken from the
     * merchant's timezone when the draft is written, or UTC when unset. Later merchant changes do
     * not alter this invoice's calendar. previous_attributes.timezone.anyOf[1] (Value): string.
     * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar days. Taken
     * from the merchant's timezone when the draft is written, or UTC when unset. Later merchant
     * changes do not alter this invoice's calendar. previous_attributes.timezone.anyOf[2] (Value):
     * null. previous_attributes.uncollectible_at (Optional): string or null. When the invoice was
     * marked uncollectible. previous_attributes.uncollectible_at.anyOf[1] (Value): string. When
     * the invoice was marked uncollectible. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.uncollectible_at.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the invoice last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the invoice last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current invoice
     * version. Send this as expected_version when updating the draft.
     * previous_attributes.version.anyOf[1] (Value): integer. Current invoice version. Send this as
     * expected_version when updating the draft. Format: int64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null. previous_attributes.viewed_at
     * (Optional): string or null. When the buyer first opened the invoice through its hosted
     * invoice link. Recorded on a best-effort basis. previous_attributes.viewed_at.anyOf[1]
     * (Value): string. When the buyer first opened the invoice through its hosted invoice link.
     * Recorded on a best-effort basis. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.viewed_at.anyOf[2] (Value): null. previous_attributes.voided_at
     * (Optional): string or null. When the invoice was voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the invoice was voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /** The resource snapshot, without expansions. Webhooks omit these fields: `public_url`. */
        "object": WebhookInvoice;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. cc_emails (Optional): Array of string or null.
         * Additional recipients copied on the invoice email and every reminder. cc_emails.anyOf[1]
         * (Value): Array of string. Additional recipients copied on the invoice email and every
         * reminder. cc_emails.anyOf[1][] (Value): string. cc_emails.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the current closed interval began. Cleared
         * when status returns to open or partially_paid. A direct move between closed statuses
         * preserves this timestamp. closed_at.anyOf[1] (Value): string. When the current closed
         * interval began. Cleared when status returns to open or partially_paid. A direct move
         * between closed statuses preserves this timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. collection (Optional): {@link
         * InvoiceCollectionPreviousAttributes} or null. How this invoice is collected, resolved
         * when the draft is written. Send this object back when updating its collection policy.
         * collection.anyOf[1] (Value): {@link InvoiceCollectionPreviousAttributes}.
         * collection.anyOf[2] (Value): null. collection_block_status (Optional): string or null.
         * Whether collection is blocked. While it is inventory_blocked, collection attempts return
         * 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
         * "inventory_blocked", "resolved". collection_block_status.anyOf[1] (Value): string.
         * Whether collection is blocked. While it is inventory_blocked, collection attempts return
         * 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
         * "inventory_blocked", "resolved". collection_block_status.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the invoice was created. created_at.anyOf[1]
         * (Value): string. When the invoice was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * currently_due_schedule_entry_id (Optional): string or null. The schedule entry that the
         * next online payment applies to. Omitted when there is no schedule or no eligible entry
         * due now. currently_due_schedule_entry_id.anyOf[1] (Value): string. The schedule entry
         * that the next online payment applies to. Omitted when there is no schedule or no
         * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
         * currently_due_schedule_entry_id.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Summary of the billed customer.
         * Returned only with expand=customer. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. Customer billed by this invoice. Absent when the invoice has
         * no customer. customer_id.anyOf[1] (Value): string. Customer billed by this invoice.
         * Absent when the invoice has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. delivery_mode (Optional): string or null. How issue
         * delivered the invoice. Value enum: "email", "caller_managed". delivery_mode.anyOf[1]
         * (Value): string. How issue delivered the invoice. Value enum: "email", "caller_managed".
         * delivery_mode.anyOf[2] (Value): null. due_date (Optional): string or null. Calendar due
         * date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding
         * balance becomes overdue only after this date ends. Automatic collection runs at the
         * later of issue and the start of this date. With payment terms, issue computes this date
         * from issued_at. Absent when there is no due date. due_date.anyOf[1] (Value): string.
         * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The
         * outstanding balance becomes overdue only after this date ends. Automatic collection runs
         * at the later of issue and the start of this date. With payment terms, issue computes
         * this date from issued_at. Absent when there is no due date. Format: date. Example:
         * "2026-08-02". due_date.anyOf[2] (Value): null. external_reference_id (Optional): string
         * or null. Caller-owned identifier for this resource in an external system. Use it as your
         * sync key: it isn't printed on the invoice. `null` when unset.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. Use it as your sync key: it isn't printed on the
         * invoice. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. footer (Optional): string or null. Fine
         * print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
         * unset. footer.anyOf[1] (Value): string. Fine print at the bottom of the invoice and PDF.
         * It cannot change after issue. `null` when unset. footer.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[2] (Value): null. invoice_id (Optional): string or null. Flint
         * invoice ID. invoice_id.anyOf[1] (Value): string. Flint invoice ID. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. invoice_number
         * (Optional): string or null. Sequential document number assigned when the invoice is
         * issued. Numbering is per merchant, with test and live mode numbered independently.
         * invoice_number.anyOf[1] (Value): string. Sequential document number assigned when the
         * invoice is issued. Numbering is per merchant, with test and live mode numbered
         * independently. invoice_number.anyOf[2] (Value): null. is_overdue (Optional): boolean or
         * null. Whether the invoice is open or partially_paid and past due with a balance
         * remaining. Without schedule_entries, the due_date has ended in timezone (UTC when
         * absent) and outstanding_money is above zero; with them, at least one entry is overdue.
         * Computed when the invoice is read. is_overdue.anyOf[1] (Value): boolean. Whether the
         * invoice is open or partially_paid and past due with a balance remaining. Without
         * schedule_entries, the due_date has ended in timezone (UTC when absent) and
         * outstanding_money is above zero; with them, at least one entry is overdue. Computed when
         * the invoice is read. is_overdue.anyOf[2] (Value): null. issued_at (Optional): string or
         * null. When the invoice was issued. Absent on a draft. issued_at.anyOf[1] (Value):
         * string. When the invoice was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". issued_at.anyOf[2] (Value): null. late_fees (Optional): Array of
         * {@link InvoiceLateFeePreviousAttributes} or null. Late fees assessed on this invoice,
         * each with its paid, waived, written-off, and outstanding amounts.
         * settlement_amounts.late_fee_money is their assessed total minus waivers.
         * late_fees.anyOf[1] (Value): Array of {@link InvoiceLateFeePreviousAttributes}. Late fees
         * assessed on this invoice, each with its paid, waived, written-off, and outstanding
         * amounts. settlement_amounts.late_fee_money is their assessed total minus waivers.
         * late_fees.anyOf[1][] (Value): {@link InvoiceLateFeePreviousAttributes}.
         * late_fees.anyOf[2] (Value): null. memo (Optional): string or null. Message to the
         * customer, printed on the invoice and PDF. It cannot change after issue. `null` when
         * unset. memo.anyOf[1] (Value): string. Message to the customer, printed on the invoice
         * and PDF. It cannot change after issue. `null` when unset. memo.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. Merchant that owns this invoice.
         * merchant_id.anyOf[1] (Value): string. Merchant that owns this invoice. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Caller-owned metadata. metadata.anyOf[1]
         * (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order (Optional): {@link
         * ExpandedOrderSummaryPreviousAttributes} or null. Summary of the backing order. Returned
         * only with expand=order. Present only when `expand` includes `order`; `null` when
         * expanded and there is no related order. order.anyOf[1] (Value): {@link
         * ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order this invoice bills. Every invoice has one; quick
         * pay creates it. order_id.anyOf[1] (Value): string. The order this invoice bills. Every
         * invoice has one; quick pay creates it. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_id.anyOf[2] (Value): null. paid_at (Optional): string or null. When the invoice
         * most recently became paid. Cleared when status leaves paid and set again on a later paid
         * transition. paid_at.anyOf[1] (Value): string. When the invoice most recently became
         * paid. Cleared when status leaves paid and set again on a later paid transition. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_due
         * (Optional): {@link InvoicePaymentDuePreviousAttributes} or null. The resolved due-date
         * policy. Send this object back when updating the draft; payment_terms captures the term's
         * current revision again. payment_due.anyOf[1] (Value): {@link
         * InvoicePaymentDuePreviousAttributes}. payment_due.anyOf[2] (Value): null.
         * payment_terms_snapshot (Optional): {@link InvoicePaymentTermsSnapshotPreviousAttributes}
         * or null. The payment term captured on the draft, with its due date rule and late fee
         * policy. Later changes to the payment term don't affect this invoice.
         * payment_terms_snapshot.anyOf[1] (Value): {@link
         * InvoicePaymentTermsSnapshotPreviousAttributes}. payment_terms_snapshot.anyOf[2] (Value):
         * null. placing_checkout_session_id (Optional): string or null. The checkout session whose
         * buyer placed this invoice's order on account. Null when you created the invoice
         * yourself. placing_checkout_session_id.anyOf[1] (Value): string. The checkout session
         * whose buyer placed this invoice's order on account. Null when you created the invoice
         * yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN". placing_checkout_session_id.anyOf[2]
         * (Value): null. platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes}
         * or null. The active rule for payments Flint collects for this invoice. Omitted when no
         * rule is set. platform_fee_rule.anyOf[1] (Value): {@link
         * PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null. po_number
         * (Optional): string or null. The buyer's purchase order number, printed on the invoice
         * and PDF. It cannot change after issue. `null` when unset. po_number.anyOf[1] (Value):
         * string. The buyer's purchase order number, printed on the invoice and PDF. It cannot
         * change after issue. `null` when unset. po_number.anyOf[2] (Value): null. pricing_amounts
         * (Optional): {@link PricingAmountsPreviousAttributes} or null. The invoice pricing
         * totals, frozen at issue. A draft previews the backing order. total_money excludes late
         * fees, which are in settlement_amounts.late_fee_money. pricing_amounts.anyOf[1] (Value):
         * {@link PricingAmountsPreviousAttributes}. pricing_amounts.anyOf[2] (Value): null.
         * recipient_email (Optional): string or null. Where Flint emails the invoice and its
         * reminders. Email delivery requires it at issue. `null` when unset.
         * recipient_email.anyOf[1] (Value): string. Where Flint emails the invoice and its
         * reminders. Email delivery requires it at issue. `null` when unset.
         * recipient_email.anyOf[2] (Value): null. reference (Optional): string or null. Your
         * reference for the invoice, printed on the invoice and PDF. The buyer's purchase order
         * number goes in po_number. It cannot change after issue. `null` when unset.
         * reference.anyOf[1] (Value): string. Your reference for the invoice, printed on the
         * invoice and PDF. The buyer's purchase order number goes in po_number. It cannot change
         * after issue. `null` when unset. reference.anyOf[2] (Value): null. refund_status
         * (Optional): string or null. How much of the collected money has been refunded. It
         * doesn't change status. Value enum: "none", "partially_refunded", "refunded".
         * refund_status.anyOf[1] (Value): string. How much of the collected money has been
         * refunded. It doesn't change status. Value enum: "none", "partially_refunded",
         * "refunded". refund_status.anyOf[2] (Value): null. reminders_paused (Optional): boolean
         * or null. Whether automatic reminders are paused. Set reminders_paused on PATCH
         * /v1/invoices/{invoice_id} to change it. reminders_paused.anyOf[1] (Value): boolean.
         * Whether automatic reminders are paused. Set reminders_paused on PATCH
         * /v1/invoices/{invoice_id} to change it. reminders_paused.anyOf[2] (Value): null.
         * reminders_paused_at (Optional): string or null. When automatic reminders were paused.
         * Absent while reminders are active. reminders_paused_at.anyOf[1] (Value): string. When
         * automatic reminders were paused. Absent while reminders are active. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". reminders_paused_at.anyOf[2] (Value): null.
         * remit_to_address (Optional): {@link AddressPreviousAttributes} or null. Where the buyer
         * sends offline payments, shown on the invoice. Defaults to the invoice settings remit-to
         * address. remit_to_address.anyOf[1] (Value): {@link AddressPreviousAttributes}.
         * remit_to_address.anyOf[2] (Value): null. schedule_entries (Optional): Array of {@link
         * InvoiceScheduleEntryPreviousAttributes} or null. The payment schedule, in schedule
         * order. Always [] when the invoice has no schedule and is collected in one balance.
         * schedule_entries.anyOf[1] (Value): Array of {@link
         * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order. Always
         * [] when the invoice has no schedule and is collected in one balance.
         * schedule_entries.anyOf[1][] (Value): {@link InvoiceScheduleEntryPreviousAttributes}.
         * schedule_entries.anyOf[2] (Value): null. scheduled_issue_at (Optional): string or null.
         * When Flint will issue and deliver this draft. `null` when no issue is scheduled. Cleared
         * when the draft is issued or voided, or when you send null. scheduled_issue_at.anyOf[1]
         * (Value): string. When Flint will issue and deliver this draft. `null` when no issue is
         * scheduled. Cleared when the draft is issued or voided, or when you send null. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". scheduled_issue_at.anyOf[2] (Value): null.
         * service_date (Optional): string or null. The calendar date of the billed service, in
         * YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion.
         * `null` when unset. service_date.anyOf[1] (Value): string. The calendar date of the
         * billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without
         * timezone conversion. `null` when unset. Format: date. Example: "2026-08-02".
         * service_date.anyOf[2] (Value): null. settlement_amounts (Optional): {@link
         * InvoiceSettlementAmountsPreviousAttributes} or null. Payments, refunds, write-offs,
         * allocated credit notes, late fees, and the remaining invoice balance. The remaining
         * balance equals billed_total_money minus paid_money, credited_money, and
         * written_off_money, floored at zero. It is 0 on paid, credited, uncollectible, and voided
         * invoices, and equals the invoice price on a draft. Refunds and card chargebacks don't
         * change it. Lost bank returns reopen the balance. settlement_amounts.anyOf[1] (Value):
         * {@link InvoiceSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value):
         * null. snapshot (Optional): {@link InvoiceSnapshotPreviousAttributes} or null. The
         * billing content of the invoice: line items, discounts, charges, tip, and tax. A draft
         * previews the backing order; issue freezes it, and later order changes don't reach an
         * issued invoice. snapshot.anyOf[1] (Value): {@link InvoiceSnapshotPreviousAttributes}.
         * snapshot.anyOf[2] (Value): null. status (Optional): string or null. Current invoice
         * status. paid and credited close the current balance and can reopen to open or
         * partially_paid after a payment or credit allocation reversal; invoice.reopened reports
         * that change. An uncollectible invoice accepts manual recovery payments and becomes paid
         * when fully recovered; reversals restore the write-off. voided is final. Refunds change
         * refund_status without reopening the balance. An ACH bank return reverses paid_money and
         * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
         * unchanged; collecting it again requires a new invoice. Value enum: "draft", "open",
         * "partially_paid", "paid", "voided", "uncollectible", "credited". status.anyOf[1]
         * (Value): string. Current invoice status. paid and credited close the current balance and
         * can reopen to open or partially_paid after a payment or credit allocation reversal;
         * invoice.reopened reports that change. An uncollectible invoice accepts manual recovery
         * payments and becomes paid when fully recovered; reversals restore the write-off. voided
         * is final. Refunds change refund_status without reopening the balance. An ACH bank return
         * reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money,
         * the balance, and status unchanged; collecting it again requires a new invoice. Value
         * enum: "draft", "open", "partially_paid", "paid", "voided", "uncollectible", "credited".
         * status.anyOf[2] (Value): null. subscription_id (Optional): string or null. The
         * subscription the backing order belongs to, copied when the draft is created and never
         * changed. `null` when the order isn't part of a subscription. subscription_id.anyOf[1]
         * (Value): string. The subscription the backing order belongs to, copied when the draft is
         * created and never changed. `null` when the order isn't part of a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * for this resource now, based on stored state. Independent of the caller's permissions;
         * each action still requires its route's scope. Always [] when no action is available. []
         * enum: "collect", "issue", "mark_uncollectible", "void". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions Flint accepts for this resource now, based
         * on stored state. Independent of the caller's permissions; each action still requires its
         * route's scope. Always [] when no action is available. [] enum: "collect", "issue",
         * "mark_uncollectible", "void". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "collect", "issue", "mark_uncollectible", "void". supported_actions.anyOf[2] (Value):
         * null. timezone (Optional): string or null. IANA time zone snapshot for invoice due
         * dates, reminders, and late fee calendar days. Taken from the merchant's timezone when
         * the draft is written, or UTC when unset. Later merchant changes do not alter this
         * invoice's calendar. timezone.anyOf[1] (Value): string. IANA time zone snapshot for
         * invoice due dates, reminders, and late fee calendar days. Taken from the merchant's
         * timezone when the draft is written, or UTC when unset. Later merchant changes do not
         * alter this invoice's calendar. timezone.anyOf[2] (Value): null. uncollectible_at
         * (Optional): string or null. When the invoice was marked uncollectible.
         * uncollectible_at.anyOf[1] (Value): string. When the invoice was marked uncollectible.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". uncollectible_at.anyOf[2] (Value):
         * null. updated_at (Optional): string or null. When the invoice last changed.
         * updated_at.anyOf[1] (Value): string. When the invoice last changed. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current invoice version. Send this as expected_version when updating
         * the draft. version.anyOf[1] (Value): integer. Current invoice version. Send this as
         * expected_version when updating the draft. Format: int64. minimum: 1. version.anyOf[2]
         * (Value): null. viewed_at (Optional): string or null. When the buyer first opened the
         * invoice through its hosted invoice link. Recorded on a best-effort basis.
         * viewed_at.anyOf[1] (Value): string. When the buyer first opened the invoice through its
         * hosted invoice link. Recorded on a best-effort basis. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". viewed_at.anyOf[2] (Value): null. voided_at (Optional): string
         * or null. When the invoice was voided. voided_at.anyOf[1] (Value): string. When the
         * invoice was voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Additional recipients copied on the invoice email and every reminder. anyOf[1]
             * (Value): Array of string. Additional recipients copied on the invoice email and
             * every reminder. anyOf[1][] (Value): string. anyOf[2] (Value): null.
             */
            "cc_emails"?: ((Array<string>) | (null));
            /**
             * When the current closed interval began. Cleared when status returns to open or
             * partially_paid. A direct move between closed statuses preserves this timestamp.
             * anyOf[1] (Value): string. When the current closed interval began. Cleared when
             * status returns to open or partially_paid. A direct move between closed statuses
             * preserves this timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * How this invoice is collected, resolved when the draft is written. Send this object
             * back when updating its collection policy. anyOf[1] (Value): {@link
             * InvoiceCollectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "collection"?: ((InvoiceCollectionPreviousAttributes) | (null));
            /**
             * Whether collection is blocked. While it is inventory_blocked, collection attempts
             * return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum:
             * "none", "inventory_blocked", "resolved". anyOf[1] (Value): string. Whether
             * collection is blocked. While it is inventory_blocked, collection attempts return 409
             * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
             * "inventory_blocked", "resolved". anyOf[2] (Value): null.
             */
            "collection_block_status"?: (("none" | "inventory_blocked" | "resolved" | (string & {})) | (null));
            /**
             * When the invoice was created. anyOf[1] (Value): string. When the invoice was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The schedule entry that the next online payment applies to. Omitted when there is no
             * schedule or no eligible entry due now. anyOf[1] (Value): string. The schedule entry
             * that the next online payment applies to. Omitted when there is no schedule or no
             * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R". anyOf[2]
             * (Value): null.
             */
            "currently_due_schedule_entry_id"?: ((string) | (null));
            /**
             * Summary of the billed customer. Returned only with expand=customer. Present only
             * when `expand` includes `customer`; `null` when expanded and there is no related
             * customer. anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer billed by this invoice. Absent when the invoice has no customer. anyOf[1]
             * (Value): string. Customer billed by this invoice. Absent when the invoice has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * How issue delivered the invoice. Value enum: "email", "caller_managed". anyOf[1]
             * (Value): string. How issue delivered the invoice. Value enum: "email",
             * "caller_managed". anyOf[2] (Value): null.
             */
            "delivery_mode"?: (("email" | "caller_managed" | (string & {})) | (null));
            /**
             * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent).
             * The outstanding balance becomes overdue only after this date ends. Automatic
             * collection runs at the later of issue and the start of this date. With payment
             * terms, issue computes this date from issued_at. Absent when there is no due date.
             * anyOf[1] (Value): string. Calendar due date in YYYY-MM-DD format, interpreted in
             * timezone (UTC when absent). The outstanding balance becomes overdue only after this
             * date ends. Automatic collection runs at the later of issue and the start of this
             * date. With payment terms, issue computes this date from issued_at. Absent when there
             * is no due date. Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
             */
            "due_date"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. Use it as your sync
             * key: it isn't printed on the invoice. `null` when unset. anyOf[1] (Value): string.
             * Caller-owned identifier for this resource in an external system. Use it as your sync
             * key: it isn't printed on the invoice. `null` when unset. minLength: 1. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Fine print at the bottom of the invoice and PDF. It cannot change after issue.
             * `null` when unset. anyOf[1] (Value): string. Fine print at the bottom of the invoice
             * and PDF. It cannot change after issue. `null` when unset. anyOf[2] (Value): null.
             */
            "footer"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Flint invoice ID. anyOf[1] (Value): string. Flint invoice ID. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Sequential document number assigned when the invoice is issued. Numbering is per
             * merchant, with test and live mode numbered independently. anyOf[1] (Value): string.
             * Sequential document number assigned when the invoice is issued. Numbering is per
             * merchant, with test and live mode numbered independently. anyOf[2] (Value): null.
             */
            "invoice_number"?: ((string) | (null));
            /**
             * Whether the invoice is open or partially_paid and past due with a balance remaining.
             * Without schedule_entries, the due_date has ended in timezone (UTC when absent) and
             * outstanding_money is above zero; with them, at least one entry is overdue. Computed
             * when the invoice is read. anyOf[1] (Value): boolean. Whether the invoice is open or
             * partially_paid and past due with a balance remaining. Without schedule_entries, the
             * due_date has ended in timezone (UTC when absent) and outstanding_money is above
             * zero; with them, at least one entry is overdue. Computed when the invoice is read.
             * anyOf[2] (Value): null.
             */
            "is_overdue"?: ((boolean) | (null));
            /**
             * When the invoice was issued. Absent on a draft. anyOf[1] (Value): string. When the
             * invoice was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "issued_at"?: ((string) | (null));
            /**
             * Late fees assessed on this invoice, each with its paid, waived, written-off, and
             * outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus
             * waivers. anyOf[1] (Value): Array of {@link InvoiceLateFeePreviousAttributes}. Late
             * fees assessed on this invoice, each with its paid, waived, written-off, and
             * outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus
             * waivers. anyOf[1][] (Value): {@link InvoiceLateFeePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "late_fees"?: ((Array<InvoiceLateFeePreviousAttributes>) | (null));
            /**
             * Message to the customer, printed on the invoice and PDF. It cannot change after
             * issue. `null` when unset. anyOf[1] (Value): string. Message to the customer, printed
             * on the invoice and PDF. It cannot change after issue. `null` when unset. anyOf[2]
             * (Value): null.
             */
            "memo"?: ((string) | (null));
            /**
             * Merchant that owns this invoice. anyOf[1] (Value): string. Merchant that owns this
             * invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Caller-owned metadata. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value):
             * null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Summary of the backing order. Returned only with expand=order. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order this invoice bills. Every invoice has one; quick pay creates it. anyOf[1]
             * (Value): string. The order this invoice bills. Every invoice has one; quick pay
             * creates it. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * When the invoice most recently became paid. Cleared when status leaves paid and set
             * again on a later paid transition. anyOf[1] (Value): string. When the invoice most
             * recently became paid. Cleared when status leaves paid and set again on a later paid
             * transition. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * The resolved due-date policy. Send this object back when updating the draft;
             * payment_terms captures the term's current revision again. anyOf[1] (Value): {@link
             * InvoicePaymentDuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_due"?: ((InvoicePaymentDuePreviousAttributes) | (null));
            /**
             * The payment term captured on the draft, with its due date rule and late fee policy.
             * Later changes to the payment term don't affect this invoice. anyOf[1] (Value):
             * {@link InvoicePaymentTermsSnapshotPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_terms_snapshot"?: ((InvoicePaymentTermsSnapshotPreviousAttributes) | (null));
            /**
             * The checkout session whose buyer placed this invoice's order on account. Null when
             * you created the invoice yourself. anyOf[1] (Value): string. The checkout session
             * whose buyer placed this invoice's order on account. Null when you created the
             * invoice yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "placing_checkout_session_id"?: ((string) | (null));
            /**
             * The active rule for payments Flint collects for this invoice. Omitted when no rule
             * is set. anyOf[1] (Value): {@link PlatformFeeRulePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * The buyer's purchase order number, printed on the invoice and PDF. It cannot change
             * after issue. `null` when unset. anyOf[1] (Value): string. The buyer's purchase order
             * number, printed on the invoice and PDF. It cannot change after issue. `null` when
             * unset. anyOf[2] (Value): null.
             */
            "po_number"?: ((string) | (null));
            /**
             * The invoice pricing totals, frozen at issue. A draft previews the backing order.
             * total_money excludes late fees, which are in settlement_amounts.late_fee_money.
             * anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * Where Flint emails the invoice and its reminders. Email delivery requires it at
             * issue. `null` when unset. anyOf[1] (Value): string. Where Flint emails the invoice
             * and its reminders. Email delivery requires it at issue. `null` when unset. anyOf[2]
             * (Value): null.
             */
            "recipient_email"?: ((string) | (null));
            /**
             * Your reference for the invoice, printed on the invoice and PDF. The buyer's purchase
             * order number goes in po_number. It cannot change after issue. `null` when unset.
             * anyOf[1] (Value): string. Your reference for the invoice, printed on the invoice and
             * PDF. The buyer's purchase order number goes in po_number. It cannot change after
             * issue. `null` when unset. anyOf[2] (Value): null.
             */
            "reference"?: ((string) | (null));
            /**
             * How much of the collected money has been refunded. It doesn't change status. Value
             * enum: "none", "partially_refunded", "refunded". anyOf[1] (Value): string. How much
             * of the collected money has been refunded. It doesn't change status. Value enum:
             * "none", "partially_refunded", "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Whether automatic reminders are paused. Set reminders_paused on PATCH
             * /v1/invoices/{invoice_id} to change it. anyOf[1] (Value): boolean. Whether automatic
             * reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to
             * change it. anyOf[2] (Value): null.
             */
            "reminders_paused"?: ((boolean) | (null));
            /**
             * When automatic reminders were paused. Absent while reminders are active. anyOf[1]
             * (Value): string. When automatic reminders were paused. Absent while reminders are
             * active. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "reminders_paused_at"?: ((string) | (null));
            /**
             * Where the buyer sends offline payments, shown on the invoice. Defaults to the
             * invoice settings remit-to address. anyOf[1] (Value): {@link
             * AddressPreviousAttributes}. anyOf[2] (Value): null.
             */
            "remit_to_address"?: ((AddressPreviousAttributes) | (null));
            /**
             * The payment schedule, in schedule order. Always [] when the invoice has no schedule
             * and is collected in one balance. anyOf[1] (Value): Array of {@link
             * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order.
             * Always [] when the invoice has no schedule and is collected in one balance.
             * anyOf[1][] (Value): {@link InvoiceScheduleEntryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "schedule_entries"?: ((Array<InvoiceScheduleEntryPreviousAttributes>) | (null));
            /**
             * When Flint will issue and deliver this draft. `null` when no issue is scheduled.
             * Cleared when the draft is issued or voided, or when you send null. anyOf[1] (Value):
             * string. When Flint will issue and deliver this draft. `null` when no issue is
             * scheduled. Cleared when the draft is issued or voided, or when you send null.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_issue_at"?: ((string) | (null));
            /**
             * The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF
             * print it as written, without timezone conversion. `null` when unset. anyOf[1]
             * (Value): string. The calendar date of the billed service, in YYYY-MM-DD format. The
             * invoice and PDF print it as written, without timezone conversion. `null` when unset.
             * Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
             */
            "service_date"?: ((string) | (null));
            /**
             * Payments, refunds, write-offs, allocated credit notes, late fees, and the remaining
             * invoice balance. The remaining balance equals billed_total_money minus paid_money,
             * credited_money, and written_off_money, floored at zero. It is 0 on paid, credited,
             * uncollectible, and voided invoices, and equals the invoice price on a draft. Refunds
             * and card chargebacks don't change it. Lost bank returns reopen the balance. anyOf[1]
             * (Value): {@link InvoiceSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((InvoiceSettlementAmountsPreviousAttributes) | (null));
            /**
             * The billing content of the invoice: line items, discounts, charges, tip, and tax. A
             * draft previews the backing order; issue freezes it, and later order changes don't
             * reach an issued invoice. anyOf[1] (Value): {@link
             * InvoiceSnapshotPreviousAttributes}. anyOf[2] (Value): null.
             */
            "snapshot"?: ((InvoiceSnapshotPreviousAttributes) | (null));
            /**
             * Current invoice status. paid and credited close the current balance and can reopen
             * to open or partially_paid after a payment or credit allocation reversal;
             * invoice.reopened reports that change. An uncollectible invoice accepts manual
             * recovery payments and becomes paid when fully recovered; reversals restore the
             * write-off. voided is final. Refunds change refund_status without reopening the
             * balance. An ACH bank return reverses paid_money and reopens the balance. A lost card
             * chargeback leaves paid_money, the balance, and status unchanged; collecting it again
             * requires a new invoice. Value enum: "draft", "open", "partially_paid", "paid",
             * "voided", "uncollectible", "credited". anyOf[1] (Value): string. Current invoice
             * status. paid and credited close the current balance and can reopen to open or
             * partially_paid after a payment or credit allocation reversal; invoice.reopened
             * reports that change. An uncollectible invoice accepts manual recovery payments and
             * becomes paid when fully recovered; reversals restore the write-off. voided is final.
             * Refunds change refund_status without reopening the balance. An ACH bank return
             * reverses paid_money and reopens the balance. A lost card chargeback leaves
             * paid_money, the balance, and status unchanged; collecting it again requires a new
             * invoice. Value enum: "draft", "open", "partially_paid", "paid", "voided",
             * "uncollectible", "credited". anyOf[2] (Value): null.
             */
            "status"?: (("draft"
                | "open"
                | "partially_paid"
                | "paid"
                | "voided"
                | "uncollectible"
                | "credited"
                | (string & {}))
                | (null));
            /**
             * The subscription the backing order belongs to, copied when the draft is created and
             * never changed. `null` when the order isn't part of a subscription. anyOf[1] (Value):
             * string. The subscription the backing order belongs to, copied when the draft is
             * created and never changed. `null` when the order isn't part of a subscription.
             * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "collect", "issue",
             * "mark_uncollectible", "void". anyOf[1] (Value): Array of string. Lifecycle actions
             * Flint accepts for this resource now, based on stored state. Independent of the
             * caller's permissions; each action still requires its route's scope. Always [] when
             * no action is available. [] enum: "collect", "issue", "mark_uncollectible", "void".
             * anyOf[1][] (Value): string. Value enum: "collect", "issue", "mark_uncollectible",
             * "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"collect" | "issue" | "mark_uncollectible" | "void" | (string & {})>) | (null));
            /**
             * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar
             * days. Taken from the merchant's timezone when the draft is written, or UTC when
             * unset. Later merchant changes do not alter this invoice's calendar. anyOf[1]
             * (Value): string. IANA time zone snapshot for invoice due dates, reminders, and late
             * fee calendar days. Taken from the merchant's timezone when the draft is written, or
             * UTC when unset. Later merchant changes do not alter this invoice's calendar.
             * anyOf[2] (Value): null.
             */
            "timezone"?: ((string) | (null));
            /**
             * When the invoice was marked uncollectible. anyOf[1] (Value): string. When the
             * invoice was marked uncollectible. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "uncollectible_at"?: ((string) | (null));
            /**
             * When the invoice last changed. anyOf[1] (Value): string. When the invoice last
             * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current invoice version. Send this as expected_version when updating the draft.
             * anyOf[1] (Value): integer. Current invoice version. Send this as expected_version
             * when updating the draft. Format: int64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * When the buyer first opened the invoice through its hosted invoice link. Recorded on
             * a best-effort basis. anyOf[1] (Value): string. When the buyer first opened the
             * invoice through its hosted invoice link. Recorded on a best-effort basis. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "viewed_at"?: ((string) | (null));
            /**
             * When the invoice was voided. anyOf[1] (Value): string. When the invoice was voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "invoice.voided". */
    "event_type"?: "invoice.voided";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `invoice.voided` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type InvoiceVoidedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookInvoice}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `public_url`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.cc_emails (Optional): Array of string or null.
     * Additional recipients copied on the invoice email and every reminder.
     * previous_attributes.cc_emails.anyOf[1] (Value): Array of string. Additional recipients
     * copied on the invoice email and every reminder. previous_attributes.cc_emails.anyOf[1][]
     * (Value): string. previous_attributes.cc_emails.anyOf[2] (Value): null.
     * previous_attributes.closed_at (Optional): string or null. When the current closed interval
     * began. Cleared when status returns to open or partially_paid. A direct move between closed
     * statuses preserves this timestamp. previous_attributes.closed_at.anyOf[1] (Value): string.
     * When the current closed interval began. Cleared when status returns to open or
     * partially_paid. A direct move between closed statuses preserves this timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value):
     * null. previous_attributes.collection (Optional): {@link InvoiceCollectionPreviousAttributes}
     * or null. How this invoice is collected, resolved when the draft is written. Send this object
     * back when updating its collection policy. previous_attributes.collection.anyOf[1] (Value):
     * {@link InvoiceCollectionPreviousAttributes}. previous_attributes.collection.anyOf[2]
     * (Value): null. previous_attributes.collection_block_status (Optional): string or null.
     * Whether collection is blocked. While it is inventory_blocked, collection attempts return 409
     * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
     * "inventory_blocked", "resolved". previous_attributes.collection_block_status.anyOf[1]
     * (Value): string. Whether collection is blocked. While it is inventory_blocked, collection
     * attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum:
     * "none", "inventory_blocked", "resolved".
     * previous_attributes.collection_block_status.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the invoice was created.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the invoice was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.currently_due_schedule_entry_id (Optional): string or
     * null. The schedule entry that the next online payment applies to. Omitted when there is no
     * schedule or no eligible entry due now.
     * previous_attributes.currently_due_schedule_entry_id.anyOf[1] (Value): string. The schedule
     * entry that the next online payment applies to. Omitted when there is no schedule or no
     * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     * previous_attributes.currently_due_schedule_entry_id.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Summary of the billed customer. Returned only with expand=customer. Present only
     * when `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer billed by this
     * invoice. Absent when the invoice has no customer. previous_attributes.customer_id.anyOf[1]
     * (Value): string. Customer billed by this invoice. Absent when the invoice has no customer.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value):
     * null. previous_attributes.delivery_mode (Optional): string or null. How issue delivered the
     * invoice. Value enum: "email", "caller_managed". previous_attributes.delivery_mode.anyOf[1]
     * (Value): string. How issue delivered the invoice. Value enum: "email", "caller_managed".
     * previous_attributes.delivery_mode.anyOf[2] (Value): null. previous_attributes.due_date
     * (Optional): string or null. Calendar due date in YYYY-MM-DD format, interpreted in timezone
     * (UTC when absent). The outstanding balance becomes overdue only after this date ends.
     * Automatic collection runs at the later of issue and the start of this date. With payment
     * terms, issue computes this date from issued_at. Absent when there is no due date.
     * previous_attributes.due_date.anyOf[1] (Value): string. Calendar due date in YYYY-MM-DD
     * format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue
     * only after this date ends. Automatic collection runs at the later of issue and the start of
     * this date. With payment terms, issue computes this date from issued_at. Absent when there is
     * no due date. Format: date. Example: "2026-08-02". previous_attributes.due_date.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system. Use it as your sync key: it
     * isn't printed on the invoice. `null` when unset.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. Use it as your sync key: it isn't printed on the
     * invoice. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.footer
     * (Optional): string or null. Fine print at the bottom of the invoice and PDF. It cannot
     * change after issue. `null` when unset. previous_attributes.footer.anyOf[1] (Value): string.
     * Fine print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
     * unset. previous_attributes.footer.anyOf[2] (Value): null.
     * previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null. previous_attributes.invoice_id
     * (Optional): string or null. Flint invoice ID. previous_attributes.invoice_id.anyOf[1]
     * (Value): string. Flint invoice ID. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.invoice_number
     * (Optional): string or null. Sequential document number assigned when the invoice is issued.
     * Numbering is per merchant, with test and live mode numbered independently.
     * previous_attributes.invoice_number.anyOf[1] (Value): string. Sequential document number
     * assigned when the invoice is issued. Numbering is per merchant, with test and live mode
     * numbered independently. previous_attributes.invoice_number.anyOf[2] (Value): null.
     * previous_attributes.is_overdue (Optional): boolean or null. Whether the invoice is open or
     * partially_paid and past due with a balance remaining. Without schedule_entries, the due_date
     * has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at
     * least one entry is overdue. Computed when the invoice is read.
     * previous_attributes.is_overdue.anyOf[1] (Value): boolean. Whether the invoice is open or
     * partially_paid and past due with a balance remaining. Without schedule_entries, the due_date
     * has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at
     * least one entry is overdue. Computed when the invoice is read.
     * previous_attributes.is_overdue.anyOf[2] (Value): null. previous_attributes.issued_at
     * (Optional): string or null. When the invoice was issued. Absent on a draft.
     * previous_attributes.issued_at.anyOf[1] (Value): string. When the invoice was issued. Absent
     * on a draft. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.issued_at.anyOf[2] (Value): null. previous_attributes.late_fees
     * (Optional): Array of {@link InvoiceLateFeePreviousAttributes} or null. Late fees assessed on
     * this invoice, each with its paid, waived, written-off, and outstanding amounts.
     * settlement_amounts.late_fee_money is their assessed total minus waivers.
     * previous_attributes.late_fees.anyOf[1] (Value): Array of {@link
     * InvoiceLateFeePreviousAttributes}. Late fees assessed on this invoice, each with its paid,
     * waived, written-off, and outstanding amounts. settlement_amounts.late_fee_money is their
     * assessed total minus waivers. previous_attributes.late_fees.anyOf[1][] (Value): {@link
     * InvoiceLateFeePreviousAttributes}. previous_attributes.late_fees.anyOf[2] (Value): null.
     * previous_attributes.memo (Optional): string or null. Message to the customer, printed on the
     * invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.memo.anyOf[1] (Value): string. Message to the customer, printed on the
     * invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.memo.anyOf[2] (Value): null. previous_attributes.merchant_id (Optional):
     * string or null. Merchant that owns this invoice. previous_attributes.merchant_id.anyOf[1]
     * (Value): string. Merchant that owns this invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Caller-owned metadata.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. Summary of the backing order.
     * Returned only with expand=order. Present only when `expand` includes `order`; `null` when
     * expanded and there is no related order. previous_attributes.order.anyOf[1] (Value): {@link
     * ExpandedOrderSummaryPreviousAttributes}. previous_attributes.order.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. The order this invoice bills. Every
     * invoice has one; quick pay creates it. previous_attributes.order_id.anyOf[1] (Value):
     * string. The order this invoice bills. Every invoice has one; quick pay creates it. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.paid_at (Optional): string or null. When the invoice most recently
     * became paid. Cleared when status leaves paid and set again on a later paid transition.
     * previous_attributes.paid_at.anyOf[1] (Value): string. When the invoice most recently became
     * paid. Cleared when status leaves paid and set again on a later paid transition. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value):
     * null. previous_attributes.payment_due (Optional): {@link
     * InvoicePaymentDuePreviousAttributes} or null. The resolved due-date policy. Send this object
     * back when updating the draft; payment_terms captures the term's current revision again.
     * previous_attributes.payment_due.anyOf[1] (Value): {@link
     * InvoicePaymentDuePreviousAttributes}. previous_attributes.payment_due.anyOf[2] (Value):
     * null. previous_attributes.payment_terms_snapshot (Optional): {@link
     * InvoicePaymentTermsSnapshotPreviousAttributes} or null. The payment term captured on the
     * draft, with its due date rule and late fee policy. Later changes to the payment term don't
     * affect this invoice. previous_attributes.payment_terms_snapshot.anyOf[1] (Value): {@link
     * InvoicePaymentTermsSnapshotPreviousAttributes}.
     * previous_attributes.payment_terms_snapshot.anyOf[2] (Value): null.
     * previous_attributes.placing_checkout_session_id (Optional): string or null. The checkout
     * session whose buyer placed this invoice's order on account. Null when you created the
     * invoice yourself. previous_attributes.placing_checkout_session_id.anyOf[1] (Value): string.
     * The checkout session whose buyer placed this invoice's order on account. Null when you
     * created the invoice yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     * previous_attributes.placing_checkout_session_id.anyOf[2] (Value): null.
     * previous_attributes.platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes}
     * or null. The active rule for payments Flint collects for this invoice. Omitted when no rule
     * is set. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.po_number (Optional): string or null. The buyer's purchase order
     * number, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.po_number.anyOf[1] (Value): string. The buyer's purchase order number,
     * printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * previous_attributes.po_number.anyOf[2] (Value): null. previous_attributes.pricing_amounts
     * (Optional): {@link PricingAmountsPreviousAttributes} or null. The invoice pricing totals,
     * frozen at issue. A draft previews the backing order. total_money excludes late fees, which
     * are in settlement_amounts.late_fee_money. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null.
     * previous_attributes.recipient_email (Optional): string or null. Where Flint emails the
     * invoice and its reminders. Email delivery requires it at issue. `null` when unset.
     * previous_attributes.recipient_email.anyOf[1] (Value): string. Where Flint emails the invoice
     * and its reminders. Email delivery requires it at issue. `null` when unset.
     * previous_attributes.recipient_email.anyOf[2] (Value): null. previous_attributes.reference
     * (Optional): string or null. Your reference for the invoice, printed on the invoice and PDF.
     * The buyer's purchase order number goes in po_number. It cannot change after issue. `null`
     * when unset. previous_attributes.reference.anyOf[1] (Value): string. Your reference for the
     * invoice, printed on the invoice and PDF. The buyer's purchase order number goes in
     * po_number. It cannot change after issue. `null` when unset.
     * previous_attributes.reference.anyOf[2] (Value): null. previous_attributes.refund_status
     * (Optional): string or null. How much of the collected money has been refunded. It doesn't
     * change status. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. How much of the collected money
     * has been refunded. It doesn't change status. Value enum: "none", "partially_refunded",
     * "refunded". previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.reminders_paused (Optional): boolean or null. Whether automatic
     * reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
     * previous_attributes.reminders_paused.anyOf[1] (Value): boolean. Whether automatic reminders
     * are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
     * previous_attributes.reminders_paused.anyOf[2] (Value): null.
     * previous_attributes.reminders_paused_at (Optional): string or null. When automatic reminders
     * were paused. Absent while reminders are active.
     * previous_attributes.reminders_paused_at.anyOf[1] (Value): string. When automatic reminders
     * were paused. Absent while reminders are active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.reminders_paused_at.anyOf[2] (Value): null.
     * previous_attributes.remit_to_address (Optional): {@link AddressPreviousAttributes} or null.
     * Where the buyer sends offline payments, shown on the invoice. Defaults to the invoice
     * settings remit-to address. previous_attributes.remit_to_address.anyOf[1] (Value): {@link
     * AddressPreviousAttributes}. previous_attributes.remit_to_address.anyOf[2] (Value): null.
     * previous_attributes.schedule_entries (Optional): Array of {@link
     * InvoiceScheduleEntryPreviousAttributes} or null. The payment schedule, in schedule order.
     * Always [] when the invoice has no schedule and is collected in one balance.
     * previous_attributes.schedule_entries.anyOf[1] (Value): Array of {@link
     * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order. Always []
     * when the invoice has no schedule and is collected in one balance.
     * previous_attributes.schedule_entries.anyOf[1][] (Value): {@link
     * InvoiceScheduleEntryPreviousAttributes}. previous_attributes.schedule_entries.anyOf[2]
     * (Value): null. previous_attributes.scheduled_issue_at (Optional): string or null. When Flint
     * will issue and deliver this draft. `null` when no issue is scheduled. Cleared when the draft
     * is issued or voided, or when you send null. previous_attributes.scheduled_issue_at.anyOf[1]
     * (Value): string. When Flint will issue and deliver this draft. `null` when no issue is
     * scheduled. Cleared when the draft is issued or voided, or when you send null. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.scheduled_issue_at.anyOf[2]
     * (Value): null. previous_attributes.service_date (Optional): string or null. The calendar
     * date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written,
     * without timezone conversion. `null` when unset. previous_attributes.service_date.anyOf[1]
     * (Value): string. The calendar date of the billed service, in YYYY-MM-DD format. The invoice
     * and PDF print it as written, without timezone conversion. `null` when unset. Format: date.
     * Example: "2026-08-02". previous_attributes.service_date.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * InvoiceSettlementAmountsPreviousAttributes} or null. Payments, refunds, write-offs,
     * allocated credit notes, late fees, and the remaining invoice balance. The remaining balance
     * equals billed_total_money minus paid_money, credited_money, and written_off_money, floored
     * at zero. It is 0 on paid, credited, uncollectible, and voided invoices, and equals the
     * invoice price on a draft. Refunds and card chargebacks don't change it. Lost bank returns
     * reopen the balance. previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * InvoiceSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.snapshot (Optional): {@link
     * InvoiceSnapshotPreviousAttributes} or null. The billing content of the invoice: line items,
     * discounts, charges, tip, and tax. A draft previews the backing order; issue freezes it, and
     * later order changes don't reach an issued invoice. previous_attributes.snapshot.anyOf[1]
     * (Value): {@link InvoiceSnapshotPreviousAttributes}. previous_attributes.snapshot.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Current invoice
     * status. paid and credited close the current balance and can reopen to open or partially_paid
     * after a payment or credit allocation reversal; invoice.reopened reports that change. An
     * uncollectible invoice accepts manual recovery payments and becomes paid when fully
     * recovered; reversals restore the write-off. voided is final. Refunds change refund_status
     * without reopening the balance. An ACH bank return reverses paid_money and reopens the
     * balance. A lost card chargeback leaves paid_money, the balance, and status unchanged;
     * collecting it again requires a new invoice. Value enum: "draft", "open", "partially_paid",
     * "paid", "voided", "uncollectible", "credited". previous_attributes.status.anyOf[1] (Value):
     * string. Current invoice status. paid and credited close the current balance and can reopen
     * to open or partially_paid after a payment or credit allocation reversal; invoice.reopened
     * reports that change. An uncollectible invoice accepts manual recovery payments and becomes
     * paid when fully recovered; reversals restore the write-off. voided is final. Refunds change
     * refund_status without reopening the balance. An ACH bank return reverses paid_money and
     * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
     * unchanged; collecting it again requires a new invoice. Value enum: "draft", "open",
     * "partially_paid", "paid", "voided", "uncollectible", "credited".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The subscription the backing order belongs to, copied when the
     * draft is created and never changed. `null` when the order isn't part of a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. The subscription the backing
     * order belongs to, copied when the draft is created and never changed. `null` when the order
     * isn't part of a subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "collect", "issue", "mark_uncollectible", "void".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "collect", "issue", "mark_uncollectible", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "collect",
     * "issue", "mark_uncollectible", "void". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.timezone (Optional): string or null. IANA time zone
     * snapshot for invoice due dates, reminders, and late fee calendar days. Taken from the
     * merchant's timezone when the draft is written, or UTC when unset. Later merchant changes do
     * not alter this invoice's calendar. previous_attributes.timezone.anyOf[1] (Value): string.
     * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar days. Taken
     * from the merchant's timezone when the draft is written, or UTC when unset. Later merchant
     * changes do not alter this invoice's calendar. previous_attributes.timezone.anyOf[2] (Value):
     * null. previous_attributes.uncollectible_at (Optional): string or null. When the invoice was
     * marked uncollectible. previous_attributes.uncollectible_at.anyOf[1] (Value): string. When
     * the invoice was marked uncollectible. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.uncollectible_at.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the invoice last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the invoice last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current invoice
     * version. Send this as expected_version when updating the draft.
     * previous_attributes.version.anyOf[1] (Value): integer. Current invoice version. Send this as
     * expected_version when updating the draft. Format: int64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null. previous_attributes.viewed_at
     * (Optional): string or null. When the buyer first opened the invoice through its hosted
     * invoice link. Recorded on a best-effort basis. previous_attributes.viewed_at.anyOf[1]
     * (Value): string. When the buyer first opened the invoice through its hosted invoice link.
     * Recorded on a best-effort basis. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.viewed_at.anyOf[2] (Value): null. previous_attributes.voided_at
     * (Optional): string or null. When the invoice was voided.
     * previous_attributes.voided_at.anyOf[1] (Value): string. When the invoice was voided. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /** The resource snapshot, without expansions. Webhooks omit these fields: `public_url`. */
        "object": WebhookInvoice;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. cc_emails (Optional): Array of string or null.
         * Additional recipients copied on the invoice email and every reminder. cc_emails.anyOf[1]
         * (Value): Array of string. Additional recipients copied on the invoice email and every
         * reminder. cc_emails.anyOf[1][] (Value): string. cc_emails.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the current closed interval began. Cleared
         * when status returns to open or partially_paid. A direct move between closed statuses
         * preserves this timestamp. closed_at.anyOf[1] (Value): string. When the current closed
         * interval began. Cleared when status returns to open or partially_paid. A direct move
         * between closed statuses preserves this timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. collection (Optional): {@link
         * InvoiceCollectionPreviousAttributes} or null. How this invoice is collected, resolved
         * when the draft is written. Send this object back when updating its collection policy.
         * collection.anyOf[1] (Value): {@link InvoiceCollectionPreviousAttributes}.
         * collection.anyOf[2] (Value): null. collection_block_status (Optional): string or null.
         * Whether collection is blocked. While it is inventory_blocked, collection attempts return
         * 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
         * "inventory_blocked", "resolved". collection_block_status.anyOf[1] (Value): string.
         * Whether collection is blocked. While it is inventory_blocked, collection attempts return
         * 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
         * "inventory_blocked", "resolved". collection_block_status.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the invoice was created. created_at.anyOf[1]
         * (Value): string. When the invoice was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * currently_due_schedule_entry_id (Optional): string or null. The schedule entry that the
         * next online payment applies to. Omitted when there is no schedule or no eligible entry
         * due now. currently_due_schedule_entry_id.anyOf[1] (Value): string. The schedule entry
         * that the next online payment applies to. Omitted when there is no schedule or no
         * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
         * currently_due_schedule_entry_id.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Summary of the billed customer.
         * Returned only with expand=customer. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. Customer billed by this invoice. Absent when the invoice has
         * no customer. customer_id.anyOf[1] (Value): string. Customer billed by this invoice.
         * Absent when the invoice has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. delivery_mode (Optional): string or null. How issue
         * delivered the invoice. Value enum: "email", "caller_managed". delivery_mode.anyOf[1]
         * (Value): string. How issue delivered the invoice. Value enum: "email", "caller_managed".
         * delivery_mode.anyOf[2] (Value): null. due_date (Optional): string or null. Calendar due
         * date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding
         * balance becomes overdue only after this date ends. Automatic collection runs at the
         * later of issue and the start of this date. With payment terms, issue computes this date
         * from issued_at. Absent when there is no due date. due_date.anyOf[1] (Value): string.
         * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The
         * outstanding balance becomes overdue only after this date ends. Automatic collection runs
         * at the later of issue and the start of this date. With payment terms, issue computes
         * this date from issued_at. Absent when there is no due date. Format: date. Example:
         * "2026-08-02". due_date.anyOf[2] (Value): null. external_reference_id (Optional): string
         * or null. Caller-owned identifier for this resource in an external system. Use it as your
         * sync key: it isn't printed on the invoice. `null` when unset.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. Use it as your sync key: it isn't printed on the
         * invoice. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. footer (Optional): string or null. Fine
         * print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
         * unset. footer.anyOf[1] (Value): string. Fine print at the bottom of the invoice and PDF.
         * It cannot change after issue. `null` when unset. footer.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[2] (Value): null. invoice_id (Optional): string or null. Flint
         * invoice ID. invoice_id.anyOf[1] (Value): string. Flint invoice ID. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. invoice_number
         * (Optional): string or null. Sequential document number assigned when the invoice is
         * issued. Numbering is per merchant, with test and live mode numbered independently.
         * invoice_number.anyOf[1] (Value): string. Sequential document number assigned when the
         * invoice is issued. Numbering is per merchant, with test and live mode numbered
         * independently. invoice_number.anyOf[2] (Value): null. is_overdue (Optional): boolean or
         * null. Whether the invoice is open or partially_paid and past due with a balance
         * remaining. Without schedule_entries, the due_date has ended in timezone (UTC when
         * absent) and outstanding_money is above zero; with them, at least one entry is overdue.
         * Computed when the invoice is read. is_overdue.anyOf[1] (Value): boolean. Whether the
         * invoice is open or partially_paid and past due with a balance remaining. Without
         * schedule_entries, the due_date has ended in timezone (UTC when absent) and
         * outstanding_money is above zero; with them, at least one entry is overdue. Computed when
         * the invoice is read. is_overdue.anyOf[2] (Value): null. issued_at (Optional): string or
         * null. When the invoice was issued. Absent on a draft. issued_at.anyOf[1] (Value):
         * string. When the invoice was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". issued_at.anyOf[2] (Value): null. late_fees (Optional): Array of
         * {@link InvoiceLateFeePreviousAttributes} or null. Late fees assessed on this invoice,
         * each with its paid, waived, written-off, and outstanding amounts.
         * settlement_amounts.late_fee_money is their assessed total minus waivers.
         * late_fees.anyOf[1] (Value): Array of {@link InvoiceLateFeePreviousAttributes}. Late fees
         * assessed on this invoice, each with its paid, waived, written-off, and outstanding
         * amounts. settlement_amounts.late_fee_money is their assessed total minus waivers.
         * late_fees.anyOf[1][] (Value): {@link InvoiceLateFeePreviousAttributes}.
         * late_fees.anyOf[2] (Value): null. memo (Optional): string or null. Message to the
         * customer, printed on the invoice and PDF. It cannot change after issue. `null` when
         * unset. memo.anyOf[1] (Value): string. Message to the customer, printed on the invoice
         * and PDF. It cannot change after issue. `null` when unset. memo.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. Merchant that owns this invoice.
         * merchant_id.anyOf[1] (Value): string. Merchant that owns this invoice. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Caller-owned metadata. metadata.anyOf[1]
         * (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order (Optional): {@link
         * ExpandedOrderSummaryPreviousAttributes} or null. Summary of the backing order. Returned
         * only with expand=order. Present only when `expand` includes `order`; `null` when
         * expanded and there is no related order. order.anyOf[1] (Value): {@link
         * ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. The order this invoice bills. Every invoice has one; quick
         * pay creates it. order_id.anyOf[1] (Value): string. The order this invoice bills. Every
         * invoice has one; quick pay creates it. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_id.anyOf[2] (Value): null. paid_at (Optional): string or null. When the invoice
         * most recently became paid. Cleared when status leaves paid and set again on a later paid
         * transition. paid_at.anyOf[1] (Value): string. When the invoice most recently became
         * paid. Cleared when status leaves paid and set again on a later paid transition. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_due
         * (Optional): {@link InvoicePaymentDuePreviousAttributes} or null. The resolved due-date
         * policy. Send this object back when updating the draft; payment_terms captures the term's
         * current revision again. payment_due.anyOf[1] (Value): {@link
         * InvoicePaymentDuePreviousAttributes}. payment_due.anyOf[2] (Value): null.
         * payment_terms_snapshot (Optional): {@link InvoicePaymentTermsSnapshotPreviousAttributes}
         * or null. The payment term captured on the draft, with its due date rule and late fee
         * policy. Later changes to the payment term don't affect this invoice.
         * payment_terms_snapshot.anyOf[1] (Value): {@link
         * InvoicePaymentTermsSnapshotPreviousAttributes}. payment_terms_snapshot.anyOf[2] (Value):
         * null. placing_checkout_session_id (Optional): string or null. The checkout session whose
         * buyer placed this invoice's order on account. Null when you created the invoice
         * yourself. placing_checkout_session_id.anyOf[1] (Value): string. The checkout session
         * whose buyer placed this invoice's order on account. Null when you created the invoice
         * yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN". placing_checkout_session_id.anyOf[2]
         * (Value): null. platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes}
         * or null. The active rule for payments Flint collects for this invoice. Omitted when no
         * rule is set. platform_fee_rule.anyOf[1] (Value): {@link
         * PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null. po_number
         * (Optional): string or null. The buyer's purchase order number, printed on the invoice
         * and PDF. It cannot change after issue. `null` when unset. po_number.anyOf[1] (Value):
         * string. The buyer's purchase order number, printed on the invoice and PDF. It cannot
         * change after issue. `null` when unset. po_number.anyOf[2] (Value): null. pricing_amounts
         * (Optional): {@link PricingAmountsPreviousAttributes} or null. The invoice pricing
         * totals, frozen at issue. A draft previews the backing order. total_money excludes late
         * fees, which are in settlement_amounts.late_fee_money. pricing_amounts.anyOf[1] (Value):
         * {@link PricingAmountsPreviousAttributes}. pricing_amounts.anyOf[2] (Value): null.
         * recipient_email (Optional): string or null. Where Flint emails the invoice and its
         * reminders. Email delivery requires it at issue. `null` when unset.
         * recipient_email.anyOf[1] (Value): string. Where Flint emails the invoice and its
         * reminders. Email delivery requires it at issue. `null` when unset.
         * recipient_email.anyOf[2] (Value): null. reference (Optional): string or null. Your
         * reference for the invoice, printed on the invoice and PDF. The buyer's purchase order
         * number goes in po_number. It cannot change after issue. `null` when unset.
         * reference.anyOf[1] (Value): string. Your reference for the invoice, printed on the
         * invoice and PDF. The buyer's purchase order number goes in po_number. It cannot change
         * after issue. `null` when unset. reference.anyOf[2] (Value): null. refund_status
         * (Optional): string or null. How much of the collected money has been refunded. It
         * doesn't change status. Value enum: "none", "partially_refunded", "refunded".
         * refund_status.anyOf[1] (Value): string. How much of the collected money has been
         * refunded. It doesn't change status. Value enum: "none", "partially_refunded",
         * "refunded". refund_status.anyOf[2] (Value): null. reminders_paused (Optional): boolean
         * or null. Whether automatic reminders are paused. Set reminders_paused on PATCH
         * /v1/invoices/{invoice_id} to change it. reminders_paused.anyOf[1] (Value): boolean.
         * Whether automatic reminders are paused. Set reminders_paused on PATCH
         * /v1/invoices/{invoice_id} to change it. reminders_paused.anyOf[2] (Value): null.
         * reminders_paused_at (Optional): string or null. When automatic reminders were paused.
         * Absent while reminders are active. reminders_paused_at.anyOf[1] (Value): string. When
         * automatic reminders were paused. Absent while reminders are active. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". reminders_paused_at.anyOf[2] (Value): null.
         * remit_to_address (Optional): {@link AddressPreviousAttributes} or null. Where the buyer
         * sends offline payments, shown on the invoice. Defaults to the invoice settings remit-to
         * address. remit_to_address.anyOf[1] (Value): {@link AddressPreviousAttributes}.
         * remit_to_address.anyOf[2] (Value): null. schedule_entries (Optional): Array of {@link
         * InvoiceScheduleEntryPreviousAttributes} or null. The payment schedule, in schedule
         * order. Always [] when the invoice has no schedule and is collected in one balance.
         * schedule_entries.anyOf[1] (Value): Array of {@link
         * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order. Always
         * [] when the invoice has no schedule and is collected in one balance.
         * schedule_entries.anyOf[1][] (Value): {@link InvoiceScheduleEntryPreviousAttributes}.
         * schedule_entries.anyOf[2] (Value): null. scheduled_issue_at (Optional): string or null.
         * When Flint will issue and deliver this draft. `null` when no issue is scheduled. Cleared
         * when the draft is issued or voided, or when you send null. scheduled_issue_at.anyOf[1]
         * (Value): string. When Flint will issue and deliver this draft. `null` when no issue is
         * scheduled. Cleared when the draft is issued or voided, or when you send null. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". scheduled_issue_at.anyOf[2] (Value): null.
         * service_date (Optional): string or null. The calendar date of the billed service, in
         * YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion.
         * `null` when unset. service_date.anyOf[1] (Value): string. The calendar date of the
         * billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without
         * timezone conversion. `null` when unset. Format: date. Example: "2026-08-02".
         * service_date.anyOf[2] (Value): null. settlement_amounts (Optional): {@link
         * InvoiceSettlementAmountsPreviousAttributes} or null. Payments, refunds, write-offs,
         * allocated credit notes, late fees, and the remaining invoice balance. The remaining
         * balance equals billed_total_money minus paid_money, credited_money, and
         * written_off_money, floored at zero. It is 0 on paid, credited, uncollectible, and voided
         * invoices, and equals the invoice price on a draft. Refunds and card chargebacks don't
         * change it. Lost bank returns reopen the balance. settlement_amounts.anyOf[1] (Value):
         * {@link InvoiceSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value):
         * null. snapshot (Optional): {@link InvoiceSnapshotPreviousAttributes} or null. The
         * billing content of the invoice: line items, discounts, charges, tip, and tax. A draft
         * previews the backing order; issue freezes it, and later order changes don't reach an
         * issued invoice. snapshot.anyOf[1] (Value): {@link InvoiceSnapshotPreviousAttributes}.
         * snapshot.anyOf[2] (Value): null. status (Optional): string or null. Current invoice
         * status. paid and credited close the current balance and can reopen to open or
         * partially_paid after a payment or credit allocation reversal; invoice.reopened reports
         * that change. An uncollectible invoice accepts manual recovery payments and becomes paid
         * when fully recovered; reversals restore the write-off. voided is final. Refunds change
         * refund_status without reopening the balance. An ACH bank return reverses paid_money and
         * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
         * unchanged; collecting it again requires a new invoice. Value enum: "draft", "open",
         * "partially_paid", "paid", "voided", "uncollectible", "credited". status.anyOf[1]
         * (Value): string. Current invoice status. paid and credited close the current balance and
         * can reopen to open or partially_paid after a payment or credit allocation reversal;
         * invoice.reopened reports that change. An uncollectible invoice accepts manual recovery
         * payments and becomes paid when fully recovered; reversals restore the write-off. voided
         * is final. Refunds change refund_status without reopening the balance. An ACH bank return
         * reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money,
         * the balance, and status unchanged; collecting it again requires a new invoice. Value
         * enum: "draft", "open", "partially_paid", "paid", "voided", "uncollectible", "credited".
         * status.anyOf[2] (Value): null. subscription_id (Optional): string or null. The
         * subscription the backing order belongs to, copied when the draft is created and never
         * changed. `null` when the order isn't part of a subscription. subscription_id.anyOf[1]
         * (Value): string. The subscription the backing order belongs to, copied when the draft is
         * created and never changed. `null` when the order isn't part of a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * for this resource now, based on stored state. Independent of the caller's permissions;
         * each action still requires its route's scope. Always [] when no action is available. []
         * enum: "collect", "issue", "mark_uncollectible", "void". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions Flint accepts for this resource now, based
         * on stored state. Independent of the caller's permissions; each action still requires its
         * route's scope. Always [] when no action is available. [] enum: "collect", "issue",
         * "mark_uncollectible", "void". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "collect", "issue", "mark_uncollectible", "void". supported_actions.anyOf[2] (Value):
         * null. timezone (Optional): string or null. IANA time zone snapshot for invoice due
         * dates, reminders, and late fee calendar days. Taken from the merchant's timezone when
         * the draft is written, or UTC when unset. Later merchant changes do not alter this
         * invoice's calendar. timezone.anyOf[1] (Value): string. IANA time zone snapshot for
         * invoice due dates, reminders, and late fee calendar days. Taken from the merchant's
         * timezone when the draft is written, or UTC when unset. Later merchant changes do not
         * alter this invoice's calendar. timezone.anyOf[2] (Value): null. uncollectible_at
         * (Optional): string or null. When the invoice was marked uncollectible.
         * uncollectible_at.anyOf[1] (Value): string. When the invoice was marked uncollectible.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". uncollectible_at.anyOf[2] (Value):
         * null. updated_at (Optional): string or null. When the invoice last changed.
         * updated_at.anyOf[1] (Value): string. When the invoice last changed. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current invoice version. Send this as expected_version when updating
         * the draft. version.anyOf[1] (Value): integer. Current invoice version. Send this as
         * expected_version when updating the draft. Format: int64. minimum: 1. version.anyOf[2]
         * (Value): null. viewed_at (Optional): string or null. When the buyer first opened the
         * invoice through its hosted invoice link. Recorded on a best-effort basis.
         * viewed_at.anyOf[1] (Value): string. When the buyer first opened the invoice through its
         * hosted invoice link. Recorded on a best-effort basis. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". viewed_at.anyOf[2] (Value): null. voided_at (Optional): string
         * or null. When the invoice was voided. voided_at.anyOf[1] (Value): string. When the
         * invoice was voided. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * voided_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Additional recipients copied on the invoice email and every reminder. anyOf[1]
             * (Value): Array of string. Additional recipients copied on the invoice email and
             * every reminder. anyOf[1][] (Value): string. anyOf[2] (Value): null.
             */
            "cc_emails"?: ((Array<string>) | (null));
            /**
             * When the current closed interval began. Cleared when status returns to open or
             * partially_paid. A direct move between closed statuses preserves this timestamp.
             * anyOf[1] (Value): string. When the current closed interval began. Cleared when
             * status returns to open or partially_paid. A direct move between closed statuses
             * preserves this timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * How this invoice is collected, resolved when the draft is written. Send this object
             * back when updating its collection policy. anyOf[1] (Value): {@link
             * InvoiceCollectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "collection"?: ((InvoiceCollectionPreviousAttributes) | (null));
            /**
             * Whether collection is blocked. While it is inventory_blocked, collection attempts
             * return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum:
             * "none", "inventory_blocked", "resolved". anyOf[1] (Value): string. Whether
             * collection is blocked. While it is inventory_blocked, collection attempts return 409
             * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
             * "inventory_blocked", "resolved". anyOf[2] (Value): null.
             */
            "collection_block_status"?: (("none" | "inventory_blocked" | "resolved" | (string & {})) | (null));
            /**
             * When the invoice was created. anyOf[1] (Value): string. When the invoice was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The schedule entry that the next online payment applies to. Omitted when there is no
             * schedule or no eligible entry due now. anyOf[1] (Value): string. The schedule entry
             * that the next online payment applies to. Omitted when there is no schedule or no
             * eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R". anyOf[2]
             * (Value): null.
             */
            "currently_due_schedule_entry_id"?: ((string) | (null));
            /**
             * Summary of the billed customer. Returned only with expand=customer. Present only
             * when `expand` includes `customer`; `null` when expanded and there is no related
             * customer. anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer billed by this invoice. Absent when the invoice has no customer. anyOf[1]
             * (Value): string. Customer billed by this invoice. Absent when the invoice has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * How issue delivered the invoice. Value enum: "email", "caller_managed". anyOf[1]
             * (Value): string. How issue delivered the invoice. Value enum: "email",
             * "caller_managed". anyOf[2] (Value): null.
             */
            "delivery_mode"?: (("email" | "caller_managed" | (string & {})) | (null));
            /**
             * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent).
             * The outstanding balance becomes overdue only after this date ends. Automatic
             * collection runs at the later of issue and the start of this date. With payment
             * terms, issue computes this date from issued_at. Absent when there is no due date.
             * anyOf[1] (Value): string. Calendar due date in YYYY-MM-DD format, interpreted in
             * timezone (UTC when absent). The outstanding balance becomes overdue only after this
             * date ends. Automatic collection runs at the later of issue and the start of this
             * date. With payment terms, issue computes this date from issued_at. Absent when there
             * is no due date. Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
             */
            "due_date"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. Use it as your sync
             * key: it isn't printed on the invoice. `null` when unset. anyOf[1] (Value): string.
             * Caller-owned identifier for this resource in an external system. Use it as your sync
             * key: it isn't printed on the invoice. `null` when unset. minLength: 1. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Fine print at the bottom of the invoice and PDF. It cannot change after issue.
             * `null` when unset. anyOf[1] (Value): string. Fine print at the bottom of the invoice
             * and PDF. It cannot change after issue. `null` when unset. anyOf[2] (Value): null.
             */
            "footer"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Flint invoice ID. anyOf[1] (Value): string. Flint invoice ID. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Sequential document number assigned when the invoice is issued. Numbering is per
             * merchant, with test and live mode numbered independently. anyOf[1] (Value): string.
             * Sequential document number assigned when the invoice is issued. Numbering is per
             * merchant, with test and live mode numbered independently. anyOf[2] (Value): null.
             */
            "invoice_number"?: ((string) | (null));
            /**
             * Whether the invoice is open or partially_paid and past due with a balance remaining.
             * Without schedule_entries, the due_date has ended in timezone (UTC when absent) and
             * outstanding_money is above zero; with them, at least one entry is overdue. Computed
             * when the invoice is read. anyOf[1] (Value): boolean. Whether the invoice is open or
             * partially_paid and past due with a balance remaining. Without schedule_entries, the
             * due_date has ended in timezone (UTC when absent) and outstanding_money is above
             * zero; with them, at least one entry is overdue. Computed when the invoice is read.
             * anyOf[2] (Value): null.
             */
            "is_overdue"?: ((boolean) | (null));
            /**
             * When the invoice was issued. Absent on a draft. anyOf[1] (Value): string. When the
             * invoice was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "issued_at"?: ((string) | (null));
            /**
             * Late fees assessed on this invoice, each with its paid, waived, written-off, and
             * outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus
             * waivers. anyOf[1] (Value): Array of {@link InvoiceLateFeePreviousAttributes}. Late
             * fees assessed on this invoice, each with its paid, waived, written-off, and
             * outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus
             * waivers. anyOf[1][] (Value): {@link InvoiceLateFeePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "late_fees"?: ((Array<InvoiceLateFeePreviousAttributes>) | (null));
            /**
             * Message to the customer, printed on the invoice and PDF. It cannot change after
             * issue. `null` when unset. anyOf[1] (Value): string. Message to the customer, printed
             * on the invoice and PDF. It cannot change after issue. `null` when unset. anyOf[2]
             * (Value): null.
             */
            "memo"?: ((string) | (null));
            /**
             * Merchant that owns this invoice. anyOf[1] (Value): string. Merchant that owns this
             * invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Caller-owned metadata. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value):
             * null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Summary of the backing order. Returned only with expand=order. Present only when
             * `expand` includes `order`; `null` when expanded and there is no related order.
             * anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The order this invoice bills. Every invoice has one; quick pay creates it. anyOf[1]
             * (Value): string. The order this invoice bills. Every invoice has one; quick pay
             * creates it. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * When the invoice most recently became paid. Cleared when status leaves paid and set
             * again on a later paid transition. anyOf[1] (Value): string. When the invoice most
             * recently became paid. Cleared when status leaves paid and set again on a later paid
             * transition. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * The resolved due-date policy. Send this object back when updating the draft;
             * payment_terms captures the term's current revision again. anyOf[1] (Value): {@link
             * InvoicePaymentDuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_due"?: ((InvoicePaymentDuePreviousAttributes) | (null));
            /**
             * The payment term captured on the draft, with its due date rule and late fee policy.
             * Later changes to the payment term don't affect this invoice. anyOf[1] (Value):
             * {@link InvoicePaymentTermsSnapshotPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_terms_snapshot"?: ((InvoicePaymentTermsSnapshotPreviousAttributes) | (null));
            /**
             * The checkout session whose buyer placed this invoice's order on account. Null when
             * you created the invoice yourself. anyOf[1] (Value): string. The checkout session
             * whose buyer placed this invoice's order on account. Null when you created the
             * invoice yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "placing_checkout_session_id"?: ((string) | (null));
            /**
             * The active rule for payments Flint collects for this invoice. Omitted when no rule
             * is set. anyOf[1] (Value): {@link PlatformFeeRulePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * The buyer's purchase order number, printed on the invoice and PDF. It cannot change
             * after issue. `null` when unset. anyOf[1] (Value): string. The buyer's purchase order
             * number, printed on the invoice and PDF. It cannot change after issue. `null` when
             * unset. anyOf[2] (Value): null.
             */
            "po_number"?: ((string) | (null));
            /**
             * The invoice pricing totals, frozen at issue. A draft previews the backing order.
             * total_money excludes late fees, which are in settlement_amounts.late_fee_money.
             * anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * Where Flint emails the invoice and its reminders. Email delivery requires it at
             * issue. `null` when unset. anyOf[1] (Value): string. Where Flint emails the invoice
             * and its reminders. Email delivery requires it at issue. `null` when unset. anyOf[2]
             * (Value): null.
             */
            "recipient_email"?: ((string) | (null));
            /**
             * Your reference for the invoice, printed on the invoice and PDF. The buyer's purchase
             * order number goes in po_number. It cannot change after issue. `null` when unset.
             * anyOf[1] (Value): string. Your reference for the invoice, printed on the invoice and
             * PDF. The buyer's purchase order number goes in po_number. It cannot change after
             * issue. `null` when unset. anyOf[2] (Value): null.
             */
            "reference"?: ((string) | (null));
            /**
             * How much of the collected money has been refunded. It doesn't change status. Value
             * enum: "none", "partially_refunded", "refunded". anyOf[1] (Value): string. How much
             * of the collected money has been refunded. It doesn't change status. Value enum:
             * "none", "partially_refunded", "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Whether automatic reminders are paused. Set reminders_paused on PATCH
             * /v1/invoices/{invoice_id} to change it. anyOf[1] (Value): boolean. Whether automatic
             * reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to
             * change it. anyOf[2] (Value): null.
             */
            "reminders_paused"?: ((boolean) | (null));
            /**
             * When automatic reminders were paused. Absent while reminders are active. anyOf[1]
             * (Value): string. When automatic reminders were paused. Absent while reminders are
             * active. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "reminders_paused_at"?: ((string) | (null));
            /**
             * Where the buyer sends offline payments, shown on the invoice. Defaults to the
             * invoice settings remit-to address. anyOf[1] (Value): {@link
             * AddressPreviousAttributes}. anyOf[2] (Value): null.
             */
            "remit_to_address"?: ((AddressPreviousAttributes) | (null));
            /**
             * The payment schedule, in schedule order. Always [] when the invoice has no schedule
             * and is collected in one balance. anyOf[1] (Value): Array of {@link
             * InvoiceScheduleEntryPreviousAttributes}. The payment schedule, in schedule order.
             * Always [] when the invoice has no schedule and is collected in one balance.
             * anyOf[1][] (Value): {@link InvoiceScheduleEntryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "schedule_entries"?: ((Array<InvoiceScheduleEntryPreviousAttributes>) | (null));
            /**
             * When Flint will issue and deliver this draft. `null` when no issue is scheduled.
             * Cleared when the draft is issued or voided, or when you send null. anyOf[1] (Value):
             * string. When Flint will issue and deliver this draft. `null` when no issue is
             * scheduled. Cleared when the draft is issued or voided, or when you send null.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_issue_at"?: ((string) | (null));
            /**
             * The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF
             * print it as written, without timezone conversion. `null` when unset. anyOf[1]
             * (Value): string. The calendar date of the billed service, in YYYY-MM-DD format. The
             * invoice and PDF print it as written, without timezone conversion. `null` when unset.
             * Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
             */
            "service_date"?: ((string) | (null));
            /**
             * Payments, refunds, write-offs, allocated credit notes, late fees, and the remaining
             * invoice balance. The remaining balance equals billed_total_money minus paid_money,
             * credited_money, and written_off_money, floored at zero. It is 0 on paid, credited,
             * uncollectible, and voided invoices, and equals the invoice price on a draft. Refunds
             * and card chargebacks don't change it. Lost bank returns reopen the balance. anyOf[1]
             * (Value): {@link InvoiceSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((InvoiceSettlementAmountsPreviousAttributes) | (null));
            /**
             * The billing content of the invoice: line items, discounts, charges, tip, and tax. A
             * draft previews the backing order; issue freezes it, and later order changes don't
             * reach an issued invoice. anyOf[1] (Value): {@link
             * InvoiceSnapshotPreviousAttributes}. anyOf[2] (Value): null.
             */
            "snapshot"?: ((InvoiceSnapshotPreviousAttributes) | (null));
            /**
             * Current invoice status. paid and credited close the current balance and can reopen
             * to open or partially_paid after a payment or credit allocation reversal;
             * invoice.reopened reports that change. An uncollectible invoice accepts manual
             * recovery payments and becomes paid when fully recovered; reversals restore the
             * write-off. voided is final. Refunds change refund_status without reopening the
             * balance. An ACH bank return reverses paid_money and reopens the balance. A lost card
             * chargeback leaves paid_money, the balance, and status unchanged; collecting it again
             * requires a new invoice. Value enum: "draft", "open", "partially_paid", "paid",
             * "voided", "uncollectible", "credited". anyOf[1] (Value): string. Current invoice
             * status. paid and credited close the current balance and can reopen to open or
             * partially_paid after a payment or credit allocation reversal; invoice.reopened
             * reports that change. An uncollectible invoice accepts manual recovery payments and
             * becomes paid when fully recovered; reversals restore the write-off. voided is final.
             * Refunds change refund_status without reopening the balance. An ACH bank return
             * reverses paid_money and reopens the balance. A lost card chargeback leaves
             * paid_money, the balance, and status unchanged; collecting it again requires a new
             * invoice. Value enum: "draft", "open", "partially_paid", "paid", "voided",
             * "uncollectible", "credited". anyOf[2] (Value): null.
             */
            "status"?: (("draft"
                | "open"
                | "partially_paid"
                | "paid"
                | "voided"
                | "uncollectible"
                | "credited"
                | (string & {}))
                | (null));
            /**
             * The subscription the backing order belongs to, copied when the draft is created and
             * never changed. `null` when the order isn't part of a subscription. anyOf[1] (Value):
             * string. The subscription the backing order belongs to, copied when the draft is
             * created and never changed. `null` when the order isn't part of a subscription.
             * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "collect", "issue",
             * "mark_uncollectible", "void". anyOf[1] (Value): Array of string. Lifecycle actions
             * Flint accepts for this resource now, based on stored state. Independent of the
             * caller's permissions; each action still requires its route's scope. Always [] when
             * no action is available. [] enum: "collect", "issue", "mark_uncollectible", "void".
             * anyOf[1][] (Value): string. Value enum: "collect", "issue", "mark_uncollectible",
             * "void". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"collect" | "issue" | "mark_uncollectible" | "void" | (string & {})>) | (null));
            /**
             * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar
             * days. Taken from the merchant's timezone when the draft is written, or UTC when
             * unset. Later merchant changes do not alter this invoice's calendar. anyOf[1]
             * (Value): string. IANA time zone snapshot for invoice due dates, reminders, and late
             * fee calendar days. Taken from the merchant's timezone when the draft is written, or
             * UTC when unset. Later merchant changes do not alter this invoice's calendar.
             * anyOf[2] (Value): null.
             */
            "timezone"?: ((string) | (null));
            /**
             * When the invoice was marked uncollectible. anyOf[1] (Value): string. When the
             * invoice was marked uncollectible. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "uncollectible_at"?: ((string) | (null));
            /**
             * When the invoice last changed. anyOf[1] (Value): string. When the invoice last
             * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current invoice version. Send this as expected_version when updating the draft.
             * anyOf[1] (Value): integer. Current invoice version. Send this as expected_version
             * when updating the draft. Format: int64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * When the buyer first opened the invoice through its hosted invoice link. Recorded on
             * a best-effort basis. anyOf[1] (Value): string. When the buyer first opened the
             * invoice through its hosted invoice link. Recorded on a best-effort basis. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "viewed_at"?: ((string) | (null));
            /**
             * When the invoice was voided. anyOf[1] (Value): string. When the invoice was voided.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "invoice.voided". */
    "event_type"?: "invoice.voided";
});
export type InvoicesCancelPaymentAttemptParams = DisputesAcceptParams;
export type InvoicesCollectParams = (InputValue<CollectInvoiceRequestInput>
    | {
    "invoice_schedule_entry_id"?: never;
    "payment_method_id"?: never;
})
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesCreateLateFeeParams = (InputValue<AssessInvoiceLateFeeRequestInput> | {
    "invoice_schedule_entry_id"?: never;
})
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesCreateManualPaymentParams = (InputValue<CreateInvoiceManualPaymentRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesCreateParams = (CreateInvoiceRequestInput)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesGetManualPaymentParams = DisputesAcceptParams;
export type InvoicesGetPDFParams = DisputesAcceptParams;
export type InvoicesGetPDFResponse = Uint8Array;
export type InvoicesGetParams = {
    /**
     * Include related objects in the response. Supported expansions: customer, order. Expansion
     * requires commerce.invoices.read plus the read scope for each expanded resource. Limits: at
     * most 10 unique expand paths per request. [] enum: "customer", "order". Value enum:
     * "customer", "order". anyOf[1] (Value): Array of string. [] enum: "customer", "order".
     * anyOf[1][] (Value): string. Value enum: "customer", "order". anyOf[2] (Value): string. Value
     * enum: "customer", "order".
     */
    "expand"?: InputValue<("customer" | "order") | readonly ("customer" | "order")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesGetPaymentAttemptParams = DisputesAcceptParams;
export type InvoicesIssueParams = (InputValue<IssueInvoiceRequestInput>
    | {
    "delivery_mode"?: never;
    "expected_version"?: never;
})
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesListActivitiesParams = {
    /**
     * Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum:
     * 100. Default: 20.
     */
    "page_size"?: InputValue<number>;
    /**
     * Opaque, signed next_page_token from the previous response, bound to the list and caller.
     * Omit on the first request. You may change `page_size` between pages. Reuse it with the same
     * endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered,
     * invalid, expired, or mismatched token returns a validation error.
     */
    "page_token"?: InputValue<string>;
    /** Sort direction. Defaults to desc. Default: "desc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
    /**
     * Filter by activity_type. The output-only catch-all other is not accepted. Values are trimmed
     * and deduplicated in first-seen order; empty or unknown entries are rejected. Values within
     * this filter are ORed; separate filters are ANDed. [] enum: "draft_created", "issued",
     * "sent", "delivery_sent", "reminder_sent", "viewed", "payment_attempt_started",
     * "payment_applied", "manual_payment_recorded", "manual_payment_reversed", "refund_succeeded",
     * "voided", "token_regenerated", "collection_blocked", "collection_block_resolved", "updated",
     * "marked_uncollectible", "payment_processing", "issue_failed", "overdue", "reminder_due",
     * "late_fee_due", "late_fee_assessed", "late_fee_waived", "credited", "payment_failed",
     * "payment_canceled", "payment_returned", "reopened", "credit_note_allocated",
     * "credit_note_allocation_reversed". Value enum: "draft_created", "issued", "sent",
     * "delivery_sent", "reminder_sent", "viewed", "payment_attempt_started", "payment_applied",
     * "manual_payment_recorded", "manual_payment_reversed", "refund_succeeded", "voided",
     * "token_regenerated", "collection_blocked", "collection_block_resolved", "updated",
     * "marked_uncollectible", "payment_processing", "issue_failed", "overdue", "reminder_due",
     * "late_fee_due", "late_fee_assessed", "late_fee_waived", "credited", "payment_failed",
     * "payment_canceled", "payment_returned", "reopened", "credit_note_allocated",
     * "credit_note_allocation_reversed". anyOf[1] (Value): Array of string. minItems: 1. [] enum:
     * "draft_created", "issued", "sent", "delivery_sent", "reminder_sent", "viewed",
     * "payment_attempt_started", "payment_applied", "manual_payment_recorded",
     * "manual_payment_reversed", "refund_succeeded", "voided", "token_regenerated",
     * "collection_blocked", "collection_block_resolved", "updated", "marked_uncollectible",
     * "payment_processing", "issue_failed", "overdue", "reminder_due", "late_fee_due",
     * "late_fee_assessed", "late_fee_waived", "credited", "payment_failed", "payment_canceled",
     * "payment_returned", "reopened", "credit_note_allocated", "credit_note_allocation_reversed".
     * anyOf[1][] (Value): string. Value enum: "draft_created", "issued", "sent", "delivery_sent",
     * "reminder_sent", "viewed", "payment_attempt_started", "payment_applied",
     * "manual_payment_recorded", "manual_payment_reversed", "refund_succeeded", "voided",
     * "token_regenerated", "collection_blocked", "collection_block_resolved", "updated",
     * "marked_uncollectible", "payment_processing", "issue_failed", "overdue", "reminder_due",
     * "late_fee_due", "late_fee_assessed", "late_fee_waived", "credited", "payment_failed",
     * "payment_canceled", "payment_returned", "reopened", "credit_note_allocated",
     * "credit_note_allocation_reversed". anyOf[2] (Value): string. Value enum: "draft_created",
     * "issued", "sent", "delivery_sent", "reminder_sent", "viewed", "payment_attempt_started",
     * "payment_applied", "manual_payment_recorded", "manual_payment_reversed", "refund_succeeded",
     * "voided", "token_regenerated", "collection_blocked", "collection_block_resolved", "updated",
     * "marked_uncollectible", "payment_processing", "issue_failed", "overdue", "reminder_due",
     * "late_fee_due", "late_fee_assessed", "late_fee_waived", "credited", "payment_failed",
     * "payment_canceled", "payment_returned", "reopened", "credit_note_allocated",
     * "credit_note_allocation_reversed".
     */
    "activity_type"?: InputValue<("draft_created"
        | "issued"
        | "sent"
        | "delivery_sent"
        | "reminder_sent"
        | "viewed"
        | "payment_attempt_started"
        | "payment_applied"
        | "manual_payment_recorded"
        | "manual_payment_reversed"
        | "refund_succeeded"
        | "voided"
        | "token_regenerated"
        | "collection_blocked"
        | "collection_block_resolved"
        | "updated"
        | "marked_uncollectible"
        | "payment_processing"
        | "issue_failed"
        | "overdue"
        | "reminder_due"
        | "late_fee_due"
        | "late_fee_assessed"
        | "late_fee_waived"
        | "credited"
        | "payment_failed"
        | "payment_canceled"
        | "payment_returned"
        | "reopened"
        | "credit_note_allocated"
        | "credit_note_allocation_reversed")
        | readonly ("draft_created"
        | "issued"
        | "sent"
        | "delivery_sent"
        | "reminder_sent"
        | "viewed"
        | "payment_attempt_started"
        | "payment_applied"
        | "manual_payment_recorded"
        | "manual_payment_reversed"
        | "refund_succeeded"
        | "voided"
        | "token_regenerated"
        | "collection_blocked"
        | "collection_block_resolved"
        | "updated"
        | "marked_uncollectible"
        | "payment_processing"
        | "issue_failed"
        | "overdue"
        | "reminder_due"
        | "late_fee_due"
        | "late_fee_assessed"
        | "late_fee_waived"
        | "credited"
        | "payment_failed"
        | "payment_canceled"
        | "payment_returned"
        | "reopened"
        | "credit_note_allocated"
        | "credit_note_allocation_reversed")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesListDeliveryAttemptsParams = CustomersListAddressesParams;
export type InvoicesListLateFeesParams = CustomersListAddressesParams;
export type InvoicesListManualPaymentsParams = CreditNotesListAllocationsParams;
export type InvoicesListParams = {
    /**
     * Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum:
     * 100. Default: 20.
     */
    "page_size"?: InputValue<number>;
    /**
     * Opaque, signed next_page_token from the previous response, bound to the list and caller.
     * Omit on the first request. You may change `page_size` between pages. Reuse it with the same
     * endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered,
     * invalid, expired, or mismatched token returns a validation error.
     */
    "page_token"?: InputValue<string>;
    /**
     * Filter by invoice status. Values are trimmed and deduplicated in first-seen order; empty or
     * unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "draft", "open", "partially_paid", "paid", "voided", "uncollectible",
     * "credited". Value enum: "draft", "open", "partially_paid", "paid", "voided",
     * "uncollectible", "credited". anyOf[1] (Value): Array of string. minItems: 1. [] enum:
     * "draft", "open", "partially_paid", "paid", "voided", "uncollectible", "credited". anyOf[1][]
     * (Value): string. Value enum: "draft", "open", "partially_paid", "paid", "voided",
     * "uncollectible", "credited". anyOf[2] (Value): string. Value enum: "draft", "open",
     * "partially_paid", "paid", "voided", "uncollectible", "credited".
     */
    "status"?: InputValue<("draft" | "open" | "partially_paid" | "paid" | "voided" | "uncollectible" | "credited")
        | readonly ("draft" | "open" | "partially_paid" | "paid" | "voided" | "uncollectible" | "credited")[]>;
    /**
     * Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is
     * exact and case-sensitive. Returns only resources created in your caller namespace, plus
     * resources created before caller scoping under the original key. Returns current authorized
     * resources, not the recorded response. A pending resource does not prove that the operation
     * succeeded, and an empty list does not prove that it had no effect. A match can show
     * `idempotency_key: null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * minLength: 1. maxLength: 255. pattern: ^[^\x00\r\n]*[^\x00\t\n\v\f\r ][^\x00\r\n]*$.
     */
    "idempotency_key"?: InputValue<string>;
    /**
     * Filter by Flint customer ID. pattern: ^cus_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
    /**
     * Filter by Flint order ID. pattern: ^ord_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: InputValue<string>;
    /**
     * Exact-match filter on the backing order subscription ID. pattern:
     * ^sub_[0-9A-HJKMNP-TV-Z]{26}$. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id"?: InputValue<string>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /**
     * Exact, byte-sensitive whole invoice number. Preserves casing, accents, and whitespace;
     * drafts without a number do not match. minLength: 1. maxLength: 255.
     */
    "invoice_number"?: InputValue<string>;
    /**
     * Filter by the effective collection mode. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "buyer_initiated", "automatic", "external". Value enum:
     * "buyer_initiated", "automatic", "external". anyOf[1] (Value): Array of string. minItems: 1.
     * [] enum: "buyer_initiated", "automatic", "external". anyOf[1][] (Value): string. Value enum:
     * "buyer_initiated", "automatic", "external". anyOf[2] (Value): string. Value enum:
     * "buyer_initiated", "automatic", "external".
     */
    "collection_mode"?: InputValue<("buyer_initiated" | "automatic" | "external")
        | readonly ("buyer_initiated" | "automatic" | "external")[]>;
    /** Inclusive lower bound on issued_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "issued_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on issued_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "issued_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /**
     * Inclusive lower bound on due_date, in YYYY-MM-DD format. Compares each invoice calendar date
     * in its timezone (UTC when absent). Format: date. Example: "2026-08-02".
     */
    "due_date_from"?: InputValue<string>;
    /**
     * Exclusive upper bound on due_date, in YYYY-MM-DD format. Compares each invoice calendar date
     * in its timezone (UTC when absent). Format: date. Example: "2026-08-02".
     */
    "due_date_to"?: InputValue<string>;
    /**
     * Filter by whether an open or partially_paid invoice has an outstanding balance after its due
     * date ends in its timezone (UTC when absent). With a schedule, matches when any entry is
     * overdue.
     */
    "is_overdue"?: InputValue<boolean>;
    /** Filter by whether settlement_amounts.outstanding_money is greater than zero. */
    "has_outstanding_balance"?: InputValue<boolean>;
    /**
     * Field to sort by. Defaults to created_at; ties are broken by invoice_id. Default:
     * "created_at". Value enum: "created_at", "updated_at", "due_date", "invoice_number",
     * "settlement_amounts.outstanding_money".
     */
    "sort_by"?: InputValue<"created_at" | "updated_at" | "due_date" | "invoice_number" | "settlement_amounts.outstanding_money">;
    /** Sort direction. Defaults to desc. Default: "desc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
    /**
     * Search across invoice_id, invoice_number, external_reference_id, recipient_email, reference,
     * po_number, and the customer name and email on the invoice. Text fields match any part of the
     * value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and
     * need the type prefix, such as inv_01.
     */
    "query"?: InputValue<string>;
    /**
     * Include related objects in the response. Supported expansions: customer, order. Include the
     * requested related resources using scoped batch reads for this page. Each relationship
     * requires its existing target read scopes. Expansion changes the representation without
     * changing pagination tokens. Limits: at most 10 unique expand paths per request. [] enum:
     * "customer", "order". Value enum: "customer", "order". anyOf[1] (Value): Array of string. []
     * enum: "customer", "order". anyOf[1][] (Value): string. Value enum: "customer", "order".
     * anyOf[2] (Value): string. Value enum: "customer", "order".
     */
    "expand"?: InputValue<("customer" | "order") | readonly ("customer" | "order")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesListPaymentAttemptsParams = CreditNotesListAllocationsParams;
export type InvoicesMarkUncollectibleParams = (InputValue<ResourceVersionRequestInput> | {
    "expected_version"?: never;
})
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesRegeneratePublicLinkParams = InvoicesMarkUncollectibleParams;
export type InvoicesReverseManualPaymentParams = (InputValue<ReverseInvoiceManualPaymentRequestInput>
    | {
    "expected_version"?: never;
    "reversal_note"?: never;
    "reversed_at"?: never;
})
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesSendReminderParams = DisputesAcceptParams;
export type InvoicesUpdateParams = (InputValue<UpdateInvoiceRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type InvoicesVoidParams = InvoicesMarkUncollectibleParams;
export type InvoicesWaiveLateFeeParams = (InputValue<WaiveInvoiceLateFeeRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
/** The request body for: Issue credit note. */
export type IssueCreditNoteRequest = ({
    /**
     * Issue the credit note and apply credit to its invoice atomically. If the allocation fails,
     * the note stays a draft. Omit amount_money to apply the smaller of the credit available after
     * issue and the invoice's outstanding balance. Cannot be combined with refund. Credit to apply
     * to the invoice when issuing a credit note.
     */
    "allocation"?: CreditNoteIssueAllocationRequest;
    /**
     * Credit note version last read. Optional; a stale version returns VERSION_CONFLICT. Format:
     * int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Create a linked refund when the credit note is issued. Requires both credit-note and refund
     * write permissions and a paid invoice. Cannot be combined with allocation. Refund details you
     * supply when issuing a credit note: the reason, an optional message, and an optional amount.
     */
    "refund"?: CreditNoteRefundRequest;
});
/** The request body for: Issue credit note. */
export type IssueCreditNoteRequestInput = ({
    /**
     * Issue the credit note and apply credit to its invoice atomically. If the allocation fails,
     * the note stays a draft. Omit amount_money to apply the smaller of the credit available after
     * issue and the invoice's outstanding balance. Cannot be combined with refund. Credit to apply
     * to the invoice when issuing a credit note.
     */
    "allocation"?: CreditNoteIssueAllocationRequestInput;
    /**
     * Credit note version last read. Optional; a stale version returns VERSION_CONFLICT. Format:
     * int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Create a linked refund when the credit note is issued. Requires both credit-note and refund
     * write permissions and a paid invoice. Cannot be combined with allocation. Refund details you
     * supply when issuing a credit note: the reason, an optional message, and an optional amount.
     */
    "refund"?: CreditNoteRefundRequestInput;
})
    & ({
    "allocation"?: never;
} | {
    "refund"?: never;
});
/** A response containing `IssueCreditNoteResult` data. */
export type IssueCreditNoteResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The issued credit note,
     * its invoice after issue, and the linked allocation or refund when requested.
     */
    "data": IssueCreditNoteResult;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * The issued credit note, its invoice after issue, and the linked allocation or refund when
 * requested.
 */
export type IssueCreditNoteResult = {
    /**
     * The issued credit note. Its version is the target of expected_version. A correction against
     * an issued invoice. Credit notes reduce what is owed; refunds return what was already
     * collected.
     */
    "credit_note": CreditNote;
    /**
     * The linked allocation, present when allocation was requested. Its idempotency_key is the
     * issue request's Idempotency-Key. One application of credit to the invoice. Allocations are
     * append-only: a reversal sets reversed_at rather than removing the row.
     */
    "credit_note_allocation"?: CreditNoteAllocation;
    /** The invoice state after the credit note was issued. A bill issued to a customer. */
    "invoice": Invoice;
    /**
     * The linked refund, present when refund was requested. A pending refund has been accepted but
     * has not completed. Money returned against a collected payment.
     */
    "refund"?: Refund;
};
/** The request body for: Issue invoice. */
export type IssueInvoiceRequest = {
    /**
     * How the invoice reaches its recipient. Omit it to use merchant_default. Default:
     * "merchant_default". Value enum: "merchant_default", "email", "caller_managed".
     */
    "delivery_mode"?: "merchant_default" | "email" | "caller_managed" | (string & {});
    /**
     * Invoice version last read. Optional; a stale version returns VERSION_CONFLICT. Format:
     * int64. minimum: 1.
     */
    "expected_version"?: number;
};
/** The request body for: Issue invoice. */
export type IssueInvoiceRequestInput = {
    /**
     * How the invoice reaches its recipient. Omit it to use merchant_default. Default:
     * "merchant_default". Value enum: "merchant_default", "email", "caller_managed".
     */
    "delivery_mode"?: "merchant_default" | "email" | "caller_managed";
    /**
     * Invoice version last read. Optional; a stale version returns VERSION_CONFLICT. Format:
     * int64. minimum: 1.
     */
    "expected_version"?: number;
};
export type KnownWebhookEvent = ApiKeyCreatedEvent
    | ApiKeyRevokedEvent
    | ApiKeyUpdatedEvent
    | BalanceTransactionCreatedEvent
    | BalanceTransactionUpdatedEvent
    | BalanceUpdatedEvent
    | BundleArchivedEvent
    | BundleCreatedEvent
    | BundleUpdatedEvent
    | CategoryCreatedEvent
    | CategoryDeletedEvent
    | CategoryUpdatedEvent
    | CheckoutSessionClosedEvent
    | CheckoutSessionCreatedEvent
    | CheckoutSessionExpiredEvent
    | CheckoutSessionInvalidatedEvent
    | CheckoutSessionPaidEvent
    | CheckoutSessionPartiallyPaidEvent
    | CheckoutSessionPlacedEvent
    | CheckoutSessionUpdatedEvent
    | CreditNoteAllocationCreatedEvent
    | CreditNoteAllocationReversedEvent
    | CreditNoteBalanceUpdatedEvent
    | CreditNoteCreatedEvent
    | CreditNoteIssuedEvent
    | CreditNoteUpdatedEvent
    | CreditNoteVoidedEvent
    | CustomDomainArchivedEvent
    | CustomDomainUpdatedEvent
    | CustomerDeletionRequestCompletedEvent
    | CustomerDeletionRequestCreatedEvent
    | CustomerDeletionRequestFailedEvent
    | CustomerDeletionRequestProcessingEvent
    | CustomerDeletionRequestRejectedEvent
    | CustomerEmailPreferencesUpdatedEvent
    | CustomerCreatedEvent
    | CustomerDeletedEvent
    | CustomerUpdatedEvent
    | DeliveryLocationSetArchivedEvent
    | DeliveryLocationSetCreatedEvent
    | DeliveryLocationSetUpdatedEvent
    | DeliveryMethodActivatedEvent
    | DeliveryMethodArchivedEvent
    | DeliveryMethodCreatedEvent
    | DeliveryMethodDeactivatedEvent
    | DeliveryMethodUpdatedEvent
    | DeliveryProfileArchivedEvent
    | DeliveryProfileCreatedEvent
    | DeliveryProfileUpdatedEvent
    | DeliveryRateCallbackActivatedEvent
    | DeliveryRateCallbackArchivedEvent
    | DeliveryRateCallbackCreatedEvent
    | DeliveryRateCallbackDeactivatedEvent
    | DeliveryRateCallbackUpdatedEvent
    | DeliveryRevocationCreatedEvent
    | DeliverySelectionCommittedEvent
    | DeliveryZoneArchivedEvent
    | DeliveryZoneCreatedEvent
    | DeliveryZoneUpdatedEvent
    | DisputeCreatedEvent
    | DisputeInquiryClosedEvent
    | DisputeLostEvent
    | DisputeNeedsResponseEvent
    | DisputePreventedEvent
    | DisputeUpdatedEvent
    | DisputeWonEvent
    | EnvironmentGrantCreatedEvent
    | EnvironmentGrantRevokedEvent
    | EnvironmentGrantUpdatedEvent
    | FraudWarningCreatedEvent
    | FraudWarningUpdatedEvent
    | FulfillmentEventCreatedEvent
    | FulfillmentCanceledEvent
    | FulfillmentCompletedEvent
    | FulfillmentCreatedEvent
    | FulfillmentFailedEvent
    | FulfillmentUpdatedEvent
    | GiftCardImportAllowanceCanceledEvent
    | GiftCardImportAllowanceCreatedEvent
    | GiftCardImportAllowanceExpiredEvent
    | GiftCardImportAllowanceUsedUpEvent
    | GiftCardLoadCreatedEvent
    | GiftCardLoadUpdatedEvent
    | GiftCardNotificationCreatedEvent
    | GiftCardNotificationUpdatedEvent
    | GiftCardRedemptionCreatedEvent
    | GiftCardRedemptionUpdatedEvent
    | GiftCardTransactionCreatedEvent
    | GiftCardCreatedEvent
    | GiftCardUpdatedEvent
    | ImportCanceledEvent
    | ImportCompletedEvent
    | InventoryCountAppliedEvent
    | InventoryCountUpdatedEvent
    | InventoryLevelShortageDetectedEvent
    | InventoryLevelUpdatedEvent
    | InventoryReceiptCreatedEvent
    | InventoryReservationActionRequiredEvent
    | InventoryReservationAtRiskEvent
    | InventoryReservationClosedEvent
    | InventoryReservationCommittedEvent
    | InventoryReservationConsumedEvent
    | InventoryReservationCreatedEvent
    | InventoryReservationHoldExpiredEvent
    | InventoryReservationReleasedEvent
    | InventoryReservationUpdatedEvent
    | InventoryTransferClosedEvent
    | InventoryTransferDepartedEvent
    | InventoryTransferLostEvent
    | InventoryTransferReceivedEvent
    | InventoryTransferReturnedEvent
    | InventoryTransferUpdatedEvent
    | InvoiceDeliveryAttemptFailedEvent
    | InvoiceDeliveryAttemptSentEvent
    | InvoiceDeliveryAttemptSuppressedEvent
    | InvoiceManualPaymentCreatedEvent
    | InvoiceManualPaymentReversedEvent
    | InvoicePaymentAttemptCanceledEvent
    | InvoicePaymentAttemptExpiredEvent
    | InvoicePaymentAttemptFailedEvent
    | InvoicePaymentAttemptProcessingEvent
    | InvoicePaymentAttemptSucceededEvent
    | InvoiceCollectionBlockResolvedEvent
    | InvoiceCollectionBlockedEvent
    | InvoiceCreatedEvent
    | InvoiceCreditedEvent
    | InvoiceIssueFailedEvent
    | InvoiceIssuedEvent
    | InvoiceLateFeeAssessedEvent
    | InvoiceLateFeeDueEvent
    | InvoiceLateFeeWaivedEvent
    | InvoiceMarkedUncollectibleEvent
    | InvoiceOverdueEvent
    | InvoicePaidEvent
    | InvoicePartiallyPaidEvent
    | InvoicePartiallyRefundedEvent
    | InvoiceRefundedEvent
    | InvoiceReminderDueEvent
    | InvoiceReopenedEvent
    | InvoiceSentEvent
    | InvoiceUpdatedEvent
    | InvoiceVoidedEvent
    | LicenseKeyActivationCreatedEvent
    | LicenseKeyActivationReleasedEvent
    | LicenseKeyPoolArchivedEvent
    | LicenseKeyPoolCreatedEvent
    | LicenseKeyPoolLowStockEvent
    | LicenseKeyPoolOutOfStockEvent
    | LicenseKeyPoolUpdatedEvent
    | LicenseKeyCreatedEvent
    | LicenseKeyDisabledEvent
    | LicenseKeyExpiredEvent
    | LicenseKeyUpdatedEvent
    | LoyaltyAccountArchivedEvent
    | LoyaltyAccountCreatedEvent
    | LoyaltyAccountUpdatedEvent
    | LoyaltyProgramArchivedEvent
    | LoyaltyProgramCreatedEvent
    | LoyaltyProgramUpdatedEvent
    | LoyaltyRewardArchivedEvent
    | LoyaltyRewardCreatedEvent
    | LoyaltyRewardUpdatedEvent
    | LoyaltyTransactionCreatedEvent
    | MerchantBillingBalanceUpdatedEvent
    | MerchantBillingInvoiceIssuedEvent
    | MerchantBillingInvoiceUpdatedEvent
    | MerchantReadinessUpdatedEvent
    | MerchantUpdatedEvent
    | ModifierGroupArchivedEvent
    | ModifierGroupCreatedEvent
    | ModifierGroupUpdatedEvent
    | ModifierSetArchivedEvent
    | ModifierSetCreatedEvent
    | ModifierSetUpdatedEvent
    | OrderEditCanceledEvent
    | OrderEditCompletedEvent
    | OrderEditCreatedEvent
    | OrderEditUpdatedEvent
    | OrderClosedEvent
    | OrderCreatedEvent
    | OrderInventoryExceptionCreatedEvent
    | OrderInventoryExceptionResolvedEvent
    | OrderPaidEvent
    | OrderPartiallyPaidEvent
    | OrderPartiallyRefundedEvent
    | OrderPlacedOnAccountEvent
    | OrderRefundedEvent
    | OrderUpdatedEvent
    | PackageCreatedEvent
    | PackageUpdatedEvent
    | PartnerAppInstallCreatedEvent
    | PartnerAppInstallPermissionsUpdatedEvent
    | PartnerAppInstallRevokedEvent
    | PartnerAppInstallUpdatedEvent
    | PartnerAppPlatformApprovedEvent
    | PartnerAppPlatformLimitedEvent
    | PartnerAppPlatformRejectedEvent
    | PartnerAppUpdatedEvent
    | PaymentIntentAuthorizationExpiringEvent
    | PaymentIntentCanceledEvent
    | PaymentIntentCreatedEvent
    | PaymentIntentExpiredEvent
    | PaymentIntentFulfillmentHoldUpdatedEvent
    | PaymentIntentPaymentFailedEvent
    | PaymentIntentProcessingEvent
    | PaymentIntentRequiresActionEvent
    | PaymentIntentRequiresCaptureEvent
    | PaymentIntentSucceededEvent
    | PaymentIntentUpdatedEvent
    | PaymentLinkCreatedEvent
    | PaymentLinkUpdatedEvent
    | PaymentMethodActivatedEvent
    | PaymentMethodArchivedEvent
    | PaymentMethodFailedEvent
    | PaymentMethodUpdatedEvent
    | PaymentReviewClosedEvent
    | PaymentReviewOpenedEvent
    | PaymentReviewReopenedEvent
    | PaymentSplitCanceledEvent
    | PaymentSplitCreatedEvent
    | PaymentSplitFailedEvent
    | PaymentSplitSucceededEvent
    | PaymentSplitUpdatedEvent
    | PayoutDestinationArchivedEvent
    | PayoutDestinationCreatedEvent
    | PayoutDestinationDisabledEvent
    | PayoutDestinationUpdatedEvent
    | PayoutSettingsUpdatedEvent
    | PayoutCanceledEvent
    | PayoutCreatedEvent
    | PayoutFailedEvent
    | PayoutReversedEvent
    | PayoutSucceededEvent
    | PayoutUpdatedEvent
    | PlatformFeePayoutCreatedEvent
    | PlatformFeePayoutFailedEvent
    | PlatformFeePayoutSucceededEvent
    | PlatformFeeCanceledEvent
    | PlatformFeeCreatedEvent
    | PlatformFeeSucceededEvent
    | PlatformFeeUpdatedEvent
    | PriceListArchivedEvent
    | PriceListCreatedEvent
    | PriceListUpdatedEvent
    | ProductVariantArchivedEvent
    | ProductVariantCreatedEvent
    | ProductVariantUpdatedEvent
    | ProductArchivedEvent
    | ProductCreatedEvent
    | ProductUpdatedEvent
    | PromotionCodeArchivedEvent
    | PromotionCodeCreatedEvent
    | PromotionCodeUpdatedEvent
    | PromotionArchivedEvent
    | PromotionCreatedEvent
    | PromotionUpdatedEvent
    | ReaderArchivedEvent
    | ReaderCreatedEvent
    | ReaderUpdatedEvent
    | RefundCreatedEvent
    | RefundFailedEvent
    | RefundPartiallySucceededEvent
    | RefundSucceededEvent
    | RefundUpdatedEvent
    | ReportFailedEvent
    | ReportSucceededEvent
    | ReturnDispositionCreatedEvent
    | ReturnDispositionUpdatedEvent
    | ReturnInspectionAcceptanceDecidedEvent
    | ReturnInspectionCreatedEvent
    | ReturnInspectionSupersededEvent
    | ReturnReceiptCreatedEvent
    | ReturnReceiptSupersededEvent
    | ReturnReceiptVerifiedEvent
    | ReturnResolutionCreatedEvent
    | ReturnResolutionUpdatedEvent
    | ReturnCanceledEvent
    | ReturnCompletedEvent
    | ReturnCreatedEvent
    | ReturnDecisionRecordedEvent
    | ReturnReopenedEvent
    | ReturnUpdatedEvent
    | ShipmentCreatedEvent
    | ShipmentUpdatedEvent
    | ShopArchivedEvent
    | ShopCreatedEvent
    | ShopUpdatedEvent
    | SubscriptionDeliveryMigrationCompletedEvent
    | SubscriptionPaymentRetryCreatedEvent
    | SubscriptionPaymentRetryFailedEvent
    | SubscriptionPaymentRetrySucceededEvent
    | SubscriptionActivatedEvent
    | SubscriptionCanceledEvent
    | SubscriptionCancellationScheduledEvent
    | SubscriptionCreatedEvent
    | SubscriptionCycleSkippedEvent
    | SubscriptionDeliveryActionRequiredEvent
    | SubscriptionDeliveryPauseUpcomingEvent
    | SubscriptionDeliveryUpdatedEvent
    | SubscriptionDunningExhaustedEvent
    | SubscriptionEndUpcomingEvent
    | SubscriptionPastDueEvent
    | SubscriptionPausedEvent
    | SubscriptionPaymentSucceededEvent
    | SubscriptionPlanChangeCanceledEvent
    | SubscriptionPlanChangeScheduledEvent
    | SubscriptionPlanChangedEvent
    | SubscriptionReactivatedEvent
    | SubscriptionRenewalUpcomingEvent
    | SubscriptionResumedEvent
    | SubscriptionTrialEndingEvent
    | SubscriptionUpdatedEvent
    | TaxCalculationCallbackActivatedEvent
    | TaxCalculationCallbackArchivedEvent
    | TaxCalculationCallbackCreatedEvent
    | TaxCalculationCallbackDeactivatedEvent
    | TaxCalculationCallbackUpdatedEvent
    | TaxConnectionUpdatedEvent
    | TestClockAdvancingEvent
    | TestClockArchivedEvent
    | TestClockCreatedEvent
    | TestClockFailedEvent
    | TestClockReadyEvent
    | TicketCheckedInEvent
    | TicketCreatedEvent
    | TicketUpdatedEvent
    | TicketVoidedEvent;
/**
 * Merchant legal links and terms settings: contract, refund policy, shipping policy, and terms of
 * service URLs, and whether buyers must accept the terms.
 */
export type LegalSettings = {
    /** An `https://` URL of at most 2,048 bytes. */
    "contract_url"?: string;
    /** An `https://` URL of at most 2,048 bytes. */
    "refund_policy_url"?: string;
    /** Whether the buyer must accept the terms of service before paying. */
    "require_terms_of_service"?: boolean;
    /** An `https://` URL of at most 2,048 bytes. */
    "shipping_policy_url"?: string;
    /** An `https://` URL of at most 2,048 bytes. */
    "terms_of_service_url"?: string;
};
/** Changes to a merchant's legal settings. Send null on a URL to clear it. */
export type LegalSettingsRequest = {
    /**
     * An `https://` URL of at most 2,048 bytes without a username or password. Send null to clear
     * it. minLength: 1.
     */
    "contract_url"?: string | null;
    /**
     * An `https://` URL of at most 2,048 bytes without a username or password. Send null to clear
     * it. minLength: 1.
     */
    "refund_policy_url"?: string | null;
    /** Whether the buyer must accept the terms of service before paying. */
    "require_terms_of_service"?: boolean;
    /**
     * An `https://` URL of at most 2,048 bytes without a username or password. Send null to clear
     * it. minLength: 1.
     */
    "shipping_policy_url"?: string | null;
    /**
     * An `https://` URL of at most 2,048 bytes without a username or password. Send null to clear
     * it. minLength: 1.
     */
    "terms_of_service_url"?: string | null;
};
/** Changes to a merchant's legal settings. Send null on a URL to clear it. */
export type LegalSettingsRequestInput = LegalSettingsRequest;
/** A license key issued to a buyer, with its display suffix. */
export type LicenseKey = {
    /** Maximum active installations. Null when activations are unlimited. Format: int32. */
    "activation_limit": number | null;
    /** Number of currently active installations. Format: int32. */
    "active_activation_count": number;
    /**
     * ID of the component in the order line's bundle_components that this key was issued for. Null
     * when the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id": string | null;
    /** When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The linked customer. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A
     * customer's summary fields, returned in place of a customer ID when the customer is expanded.
     * anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /**
     * The current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string | null;
    /**
     * When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string | null;
    /** Last four characters of the assigned key. Null when the key is awaiting assignment. */
    "key_last4": string | null;
    /** Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
    "license_key_id": string;
    /**
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     */
    "license_key_pool_id": string | null;
    /**
     * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
     * starting with flint_ are reserved for Flint and are not returned. Writes follow the limits
     * on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
     * them.
     */
    "metadata": MetadataMap;
    /**
     * The linked order. Present only when `expand` includes `order`; `null` when expanded and
     * there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's
     * summary fields, including status, payment and refund status, and pricing and settlement
     * amounts, returned when the order is expanded. anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /**
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string | null;
    /**
     * The owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id": string | null;
    /**
     * The product ID. For a bundle key, this identifies the component's product. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id": string;
    /**
     * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One occurrence
     * of a cause keeping the key disabled.
     */
    "restrictions": Array<LicenseKeyRestriction>;
    /** How the key was supplied. Value enum: "generated", "pool". */
    "source": "generated" | "pool" | (string & {});
    /**
     * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
     * "active", "disabled", "expired".
     */
    "status": "pending" | "active" | "disabled" | "expired" | (string & {});
    /**
     * The owning subscription. Null when the key belongs to an order line. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id": string | null;
    /**
     * The owning subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA".
     */
    "subscription_line_item_id": string | null;
    /**
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate". []
     * (Value): string. Value enum: "disable", "reinstate".
     */
    "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
    /**
     * The key's position on the owning line, starting at 1. For a bundle line, keys are numbered
     * in bundle_components order. Use bundle_component_id to identify the component. Format:
     * int32.
     */
    "unit_ordinal": number;
    /**
     * When the license key version last changed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
    /**
     * The product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A top-level child of a license key representing an installation. */
export type LicenseKeyActivation = {
    /** When the activation was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** The identifier supplied by the app. Null when absent or erased. */
    "fingerprint": string | null;
    /**
     * When the activation was last checked, updated at most once an hour. Null when the activation
     * has never been checked. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "last_validated_at": string | null;
    /** The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". */
    "license_key_activation_id": string;
    /** The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
    "license_key_id": string;
    /** The name supplied by the app. Null when erased. */
    "name": string | null;
    /** The product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". */
    "product_id": string;
    /**
     * When the activation was released. Null when it is active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "released_at": string | null;
    /** The activation state. Value enum: "active", "released". */
    "status": "active" | "released" | (string & {});
    /**
     * Actions available for this activation. [] enum: "release". [] (Value): string. Value enum:
     * "release".
     */
    "supported_actions": Array<"release" | (string & {})>;
    /** The variant this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". */
    "variant_id": string;
};
export type LicenseKeyActivationCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "fingerprint": string | null;
            "last_validated_at": string | null;
            "license_key_activation_id": string;
            "license_key_id": string;
            "name": string | null;
            "product_id": string;
            "released_at": string | null;
            "status": "active" | "released" | (string & {});
            "supported_actions": Array<"release" | (string & {})>;
            "variant_id": string;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key_activation.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "fingerprint": string | null;
            "last_validated_at": string | null;
            "license_key_activation_id": string;
            "license_key_id": string;
            "name": string | null;
            "product_id": string;
            "released_at": string | null;
            "status": "active" | "released" | (string & {});
            "supported_actions": Array<"release" | (string & {})>;
            "variant_id": string;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key_activation.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key_activation.created";
});
/**
 * The `license_key_activation.created` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type LicenseKeyActivationCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. When the activation was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.fingerprint (Required): string or
     * null. The identifier supplied by the app. Null when absent or erased.
     * object.last_validated_at (Required): string or null. When the activation was last checked,
     * updated at most once an hour. Null when the activation has never been checked. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.license_key_activation_id (Required):
     * string. The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". object.license_key_id
     * (Required): string. The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * object.name (Required): string or null. The name supplied by the app. Null when erased.
     * object.product_id (Required): string. The product this installation can use. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66". object.released_at (Required): string or null. When the
     * activation was released. Null when it is active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. The activation state. Value enum:
     * "active", "released". object.supported_actions (Required): Array of string. Actions
     * available for this activation. [] enum: "release". object.supported_actions[] (Value):
     * string. Value enum: "release". object.variant_id (Required): string. The variant this
     * installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. When the activation was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". fingerprint (Required): string or null. The identifier
         * supplied by the app. Null when absent or erased. last_validated_at (Required): string or
         * null. When the activation was last checked, updated at most once an hour. Null when the
         * activation has never been checked. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * license_key_activation_id (Required): string. The activation ID. Example:
         * "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". license_key_id (Required): string. The activated
         * license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". name (Required): string or
         * null. The name supplied by the app. Null when erased. product_id (Required): string. The
         * product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
         * released_at (Required): string or null. When the activation was released. Null when it
         * is active. Format: date-time. Example: "2026-08-02T16:00:00Z". status (Required):
         * string. The activation state. Value enum: "active", "released". supported_actions
         * (Required): Array of string. Actions available for this activation. [] enum: "release".
         * supported_actions[] (Value): string. Value enum: "release". variant_id (Required):
         * string. The variant this installation can use. Example:
         * "var_01KEZF7C004GSH2KT8CNYVMHGX".
         */
        "object": {
            /**
             * When the activation was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** The identifier supplied by the app. Null when absent or erased. */
            "fingerprint": string | null;
            /**
             * When the activation was last checked, updated at most once an hour. Null when the
             * activation has never been checked. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "last_validated_at": string | null;
            /** The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". */
            "license_key_activation_id": string;
            /** The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
            "license_key_id": string;
            /** The name supplied by the app. Null when erased. */
            "name": string | null;
            /**
             * The product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
             */
            "product_id": string;
            /**
             * When the activation was released. Null when it is active. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "released_at": string | null;
            /** The activation state. Value enum: "active", "released". */
            "status": "active" | "released" | (string & {});
            /**
             * Actions available for this activation. [] enum: "release". [] (Value): string. Value
             * enum: "release".
             */
            "supported_actions": Array<"release" | (string & {})>;
            /** The variant this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". */
            "variant_id": string;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "license_key_activation.created". */
    "event_type"?: "license_key_activation.created";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `license_key_activation.created` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type LicenseKeyActivationCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. When the activation was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.fingerprint (Required): string or
     * null. The identifier supplied by the app. Null when absent or erased.
     * object.last_validated_at (Required): string or null. When the activation was last checked,
     * updated at most once an hour. Null when the activation has never been checked. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.license_key_activation_id (Required):
     * string. The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". object.license_key_id
     * (Required): string. The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * object.name (Required): string or null. The name supplied by the app. Null when erased.
     * object.product_id (Required): string. The product this installation can use. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66". object.released_at (Required): string or null. When the
     * activation was released. Null when it is active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. The activation state. Value enum:
     * "active", "released". object.supported_actions (Required): Array of string. Actions
     * available for this activation. [] enum: "release". object.supported_actions[] (Value):
     * string. Value enum: "release". object.variant_id (Required): string. The variant this
     * installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. When the activation was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". fingerprint (Required): string or null. The identifier
         * supplied by the app. Null when absent or erased. last_validated_at (Required): string or
         * null. When the activation was last checked, updated at most once an hour. Null when the
         * activation has never been checked. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * license_key_activation_id (Required): string. The activation ID. Example:
         * "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". license_key_id (Required): string. The activated
         * license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". name (Required): string or
         * null. The name supplied by the app. Null when erased. product_id (Required): string. The
         * product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
         * released_at (Required): string or null. When the activation was released. Null when it
         * is active. Format: date-time. Example: "2026-08-02T16:00:00Z". status (Required):
         * string. The activation state. Value enum: "active", "released". supported_actions
         * (Required): Array of string. Actions available for this activation. [] enum: "release".
         * supported_actions[] (Value): string. Value enum: "release". variant_id (Required):
         * string. The variant this installation can use. Example:
         * "var_01KEZF7C004GSH2KT8CNYVMHGX".
         */
        "object": {
            /**
             * When the activation was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** The identifier supplied by the app. Null when absent or erased. */
            "fingerprint": string | null;
            /**
             * When the activation was last checked, updated at most once an hour. Null when the
             * activation has never been checked. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "last_validated_at": string | null;
            /** The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". */
            "license_key_activation_id": string;
            /** The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
            "license_key_id": string;
            /** The name supplied by the app. Null when erased. */
            "name": string | null;
            /**
             * The product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
             */
            "product_id": string;
            /**
             * When the activation was released. Null when it is active. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "released_at": string | null;
            /** The activation state. Value enum: "active", "released". */
            "status": "active" | "released" | (string & {});
            /**
             * Actions available for this activation. [] enum: "release". [] (Value): string. Value
             * enum: "release".
             */
            "supported_actions": Array<"release" | (string & {})>;
            /** The variant this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". */
            "variant_id": string;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "license_key_activation.created". */
    "event_type"?: "license_key_activation.created";
});
/** A page of `LicenseKeyActivation` objects. */
export type LicenseKeyActivationListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * LicenseKeyActivation}. A top-level child of a license key representing an installation.
     */
    "data": Array<LicenseKeyActivation>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
export type LicenseKeyActivationReleasedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "fingerprint": string | null;
            "last_validated_at": string | null;
            "license_key_activation_id": string;
            "license_key_id": string;
            "name": string | null;
            "product_id": string;
            "released_at": string | null;
            "status": "active" | "released" | (string & {});
            "supported_actions": Array<"release" | (string & {})>;
            "variant_id": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "last_validated_at"?: ((string) | (null));
            "license_key_activation_id"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "name"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "released_at"?: ((string) | (null));
            "status"?: (("active" | "released" | (string & {})) | (null));
            "supported_actions"?: ((Array<"release" | (string & {})>) | (null));
            "variant_id"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key_activation.released";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "fingerprint": string | null;
            "last_validated_at": string | null;
            "license_key_activation_id": string;
            "license_key_id": string;
            "name": string | null;
            "product_id": string;
            "released_at": string | null;
            "status": "active" | "released" | (string & {});
            "supported_actions": Array<"release" | (string & {})>;
            "variant_id": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "last_validated_at"?: ((string) | (null));
            "license_key_activation_id"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "name"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "released_at"?: ((string) | (null));
            "status"?: (("active" | "released" | (string & {})) | (null));
            "supported_actions"?: ((Array<"release" | (string & {})>) | (null));
            "variant_id"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key_activation.released";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key_activation.released";
});
/**
 * The `license_key_activation.released` webhook payload for the `installed_merchants` event
 * source. Fields shared by partner webhook payloads.
 */
export type LicenseKeyActivationReleasedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. When the activation was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.fingerprint (Required): string or
     * null. The identifier supplied by the app. Null when absent or erased.
     * object.last_validated_at (Required): string or null. When the activation was last checked,
     * updated at most once an hour. Null when the activation has never been checked. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.license_key_activation_id (Required):
     * string. The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". object.license_key_id
     * (Required): string. The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * object.name (Required): string or null. The name supplied by the app. Null when erased.
     * object.product_id (Required): string. The product this installation can use. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66". object.released_at (Required): string or null. When the
     * activation was released. Null when it is active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. The activation state. Value enum:
     * "active", "released". object.supported_actions (Required): Array of string. Actions
     * available for this activation. [] enum: "release". object.supported_actions[] (Value):
     * string. Value enum: "release". object.variant_id (Required): string. The variant this
     * installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.created_at (Optional):
     * string or null. When the activation was created. previous_attributes.created_at.anyOf[1]
     * (Value): string. When the activation was created. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null.
     * previous_attributes.fingerprint (Optional): string or null. The identifier supplied by the
     * app. Null when absent or erased. previous_attributes.fingerprint.anyOf[1] (Value): string.
     * The identifier supplied by the app. Null when absent or erased.
     * previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.last_validated_at (Optional): string or null. When the activation was
     * last checked, updated at most once an hour. Null when the activation has never been checked.
     * previous_attributes.last_validated_at.anyOf[1] (Value): string. When the activation was last
     * checked, updated at most once an hour. Null when the activation has never been checked.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.last_validated_at.anyOf[2] (Value): null.
     * previous_attributes.license_key_activation_id (Optional): string or null. The activation ID.
     * previous_attributes.license_key_activation_id.anyOf[1] (Value): string. The activation ID.
     * Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ".
     * previous_attributes.license_key_activation_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_id (Optional): string or null. The activated license key ID.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. The activated license key ID.
     * Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". previous_attributes.license_key_id.anyOf[2]
     * (Value): null. previous_attributes.name (Optional): string or null. The name supplied by the
     * app. Null when erased. previous_attributes.name.anyOf[1] (Value): string. The name supplied
     * by the app. Null when erased. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.product_id (Optional): string or null. The product this installation can
     * use. previous_attributes.product_id.anyOf[1] (Value): string. The product this installation
     * can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2]
     * (Value): null. previous_attributes.released_at (Optional): string or null. When the
     * activation was released. Null when it is active. previous_attributes.released_at.anyOf[1]
     * (Value): string. When the activation was released. Null when it is active. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.released_at.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. The activation state.
     * Value enum: "active", "released". previous_attributes.status.anyOf[1] (Value): string. The
     * activation state. Value enum: "active", "released". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Actions available for this activation. [] enum: "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions available
     * for this activation. [] enum: "release". previous_attributes.supported_actions.anyOf[1][]
     * (Value): string. Value enum: "release". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.variant_id (Optional): string or null. The variant this
     * installation can use. previous_attributes.variant_id.anyOf[1] (Value): string. The variant
     * this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     * previous_attributes.variant_id.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. When the activation was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". fingerprint (Required): string or null. The identifier
         * supplied by the app. Null when absent or erased. last_validated_at (Required): string or
         * null. When the activation was last checked, updated at most once an hour. Null when the
         * activation has never been checked. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * license_key_activation_id (Required): string. The activation ID. Example:
         * "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". license_key_id (Required): string. The activated
         * license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". name (Required): string or
         * null. The name supplied by the app. Null when erased. product_id (Required): string. The
         * product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
         * released_at (Required): string or null. When the activation was released. Null when it
         * is active. Format: date-time. Example: "2026-08-02T16:00:00Z". status (Required):
         * string. The activation state. Value enum: "active", "released". supported_actions
         * (Required): Array of string. Actions available for this activation. [] enum: "release".
         * supported_actions[] (Value): string. Value enum: "release". variant_id (Required):
         * string. The variant this installation can use. Example:
         * "var_01KEZF7C004GSH2KT8CNYVMHGX".
         */
        "object": {
            /**
             * When the activation was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** The identifier supplied by the app. Null when absent or erased. */
            "fingerprint": string | null;
            /**
             * When the activation was last checked, updated at most once an hour. Null when the
             * activation has never been checked. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "last_validated_at": string | null;
            /** The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". */
            "license_key_activation_id": string;
            /** The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
            "license_key_id": string;
            /** The name supplied by the app. Null when erased. */
            "name": string | null;
            /**
             * The product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
             */
            "product_id": string;
            /**
             * When the activation was released. Null when it is active. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "released_at": string | null;
            /** The activation state. Value enum: "active", "released". */
            "status": "active" | "released" | (string & {});
            /**
             * Actions available for this activation. [] enum: "release". [] (Value): string. Value
             * enum: "release".
             */
            "supported_actions": Array<"release" | (string & {})>;
            /** The variant this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". */
            "variant_id": string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. created_at (Optional): string or null. When the
         * activation was created. created_at.anyOf[1] (Value): string. When the activation was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. fingerprint (Optional): string or null. The identifier supplied by the
         * app. Null when absent or erased. fingerprint.anyOf[1] (Value): string. The identifier
         * supplied by the app. Null when absent or erased. fingerprint.anyOf[2] (Value): null.
         * last_validated_at (Optional): string or null. When the activation was last checked,
         * updated at most once an hour. Null when the activation has never been checked.
         * last_validated_at.anyOf[1] (Value): string. When the activation was last checked,
         * updated at most once an hour. Null when the activation has never been checked. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". last_validated_at.anyOf[2] (Value): null.
         * license_key_activation_id (Optional): string or null. The activation ID.
         * license_key_activation_id.anyOf[1] (Value): string. The activation ID. Example:
         * "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". license_key_activation_id.anyOf[2] (Value): null.
         * license_key_id (Optional): string or null. The activated license key ID.
         * license_key_id.anyOf[1] (Value): string. The activated license key ID. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_id.anyOf[2] (Value): null. name (Optional):
         * string or null. The name supplied by the app. Null when erased. name.anyOf[1] (Value):
         * string. The name supplied by the app. Null when erased. name.anyOf[2] (Value): null.
         * product_id (Optional): string or null. The product this installation can use.
         * product_id.anyOf[1] (Value): string. The product this installation can use. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. released_at
         * (Optional): string or null. When the activation was released. Null when it is active.
         * released_at.anyOf[1] (Value): string. When the activation was released. Null when it is
         * active. Format: date-time. Example: "2026-08-02T16:00:00Z". released_at.anyOf[2]
         * (Value): null. status (Optional): string or null. The activation state. Value enum:
         * "active", "released". status.anyOf[1] (Value): string. The activation state. Value enum:
         * "active", "released". status.anyOf[2] (Value): null. supported_actions (Optional): Array
         * of string or null. Actions available for this activation. [] enum: "release".
         * supported_actions.anyOf[1] (Value): Array of string. Actions available for this
         * activation. [] enum: "release". supported_actions.anyOf[1][] (Value): string. Value
         * enum: "release". supported_actions.anyOf[2] (Value): null. variant_id (Optional): string
         * or null. The variant this installation can use. variant_id.anyOf[1] (Value): string. The
         * variant this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * When the activation was created. anyOf[1] (Value): string. When the activation was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The identifier supplied by the app. Null when absent or erased. anyOf[1] (Value):
             * string. The identifier supplied by the app. Null when absent or erased. anyOf[2]
             * (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * When the activation was last checked, updated at most once an hour. Null when the
             * activation has never been checked. anyOf[1] (Value): string. When the activation was
             * last checked, updated at most once an hour. Null when the activation has never been
             * checked. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "last_validated_at"?: ((string) | (null));
            /**
             * The activation ID. anyOf[1] (Value): string. The activation ID. Example:
             * "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". anyOf[2] (Value): null.
             */
            "license_key_activation_id"?: ((string) | (null));
            /**
             * The activated license key ID. anyOf[1] (Value): string. The activated license key
             * ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2] (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The name supplied by the app. Null when erased. anyOf[1] (Value): string. The name
             * supplied by the app. Null when erased. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * The product this installation can use. anyOf[1] (Value): string. The product this
             * installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value):
             * null.
             */
            "product_id"?: ((string) | (null));
            /**
             * When the activation was released. Null when it is active. anyOf[1] (Value): string.
             * When the activation was released. Null when it is active. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "released_at"?: ((string) | (null));
            /**
             * The activation state. Value enum: "active", "released". anyOf[1] (Value): string.
             * The activation state. Value enum: "active", "released". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "released" | (string & {})) | (null));
            /**
             * Actions available for this activation. [] enum: "release". anyOf[1] (Value): Array
             * of string. Actions available for this activation. [] enum: "release". anyOf[1][]
             * (Value): string. Value enum: "release". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"release" | (string & {})>) | (null));
            /**
             * The variant this installation can use. anyOf[1] (Value): string. The variant this
             * installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2] (Value):
             * null.
             */
            "variant_id"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "license_key_activation.released". */
    "event_type"?: "license_key_activation.released";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `license_key_activation.released` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type LicenseKeyActivationReleasedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. When the activation was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". object.fingerprint (Required): string or
     * null. The identifier supplied by the app. Null when absent or erased.
     * object.last_validated_at (Required): string or null. When the activation was last checked,
     * updated at most once an hour. Null when the activation has never been checked. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.license_key_activation_id (Required):
     * string. The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". object.license_key_id
     * (Required): string. The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * object.name (Required): string or null. The name supplied by the app. Null when erased.
     * object.product_id (Required): string. The product this installation can use. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66". object.released_at (Required): string or null. When the
     * activation was released. Null when it is active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. The activation state. Value enum:
     * "active", "released". object.supported_actions (Required): Array of string. Actions
     * available for this activation. [] enum: "release". object.supported_actions[] (Value):
     * string. Value enum: "release". object.variant_id (Required): string. The variant this
     * installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.created_at (Optional):
     * string or null. When the activation was created. previous_attributes.created_at.anyOf[1]
     * (Value): string. When the activation was created. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null.
     * previous_attributes.fingerprint (Optional): string or null. The identifier supplied by the
     * app. Null when absent or erased. previous_attributes.fingerprint.anyOf[1] (Value): string.
     * The identifier supplied by the app. Null when absent or erased.
     * previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.last_validated_at (Optional): string or null. When the activation was
     * last checked, updated at most once an hour. Null when the activation has never been checked.
     * previous_attributes.last_validated_at.anyOf[1] (Value): string. When the activation was last
     * checked, updated at most once an hour. Null when the activation has never been checked.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.last_validated_at.anyOf[2] (Value): null.
     * previous_attributes.license_key_activation_id (Optional): string or null. The activation ID.
     * previous_attributes.license_key_activation_id.anyOf[1] (Value): string. The activation ID.
     * Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ".
     * previous_attributes.license_key_activation_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_id (Optional): string or null. The activated license key ID.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. The activated license key ID.
     * Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". previous_attributes.license_key_id.anyOf[2]
     * (Value): null. previous_attributes.name (Optional): string or null. The name supplied by the
     * app. Null when erased. previous_attributes.name.anyOf[1] (Value): string. The name supplied
     * by the app. Null when erased. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.product_id (Optional): string or null. The product this installation can
     * use. previous_attributes.product_id.anyOf[1] (Value): string. The product this installation
     * can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2]
     * (Value): null. previous_attributes.released_at (Optional): string or null. When the
     * activation was released. Null when it is active. previous_attributes.released_at.anyOf[1]
     * (Value): string. When the activation was released. Null when it is active. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.released_at.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. The activation state.
     * Value enum: "active", "released". previous_attributes.status.anyOf[1] (Value): string. The
     * activation state. Value enum: "active", "released". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Actions available for this activation. [] enum: "release".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Actions available
     * for this activation. [] enum: "release". previous_attributes.supported_actions.anyOf[1][]
     * (Value): string. Value enum: "release". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.variant_id (Optional): string or null. The variant this
     * installation can use. previous_attributes.variant_id.anyOf[1] (Value): string. The variant
     * this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     * previous_attributes.variant_id.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. When the activation was created. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". fingerprint (Required): string or null. The identifier
         * supplied by the app. Null when absent or erased. last_validated_at (Required): string or
         * null. When the activation was last checked, updated at most once an hour. Null when the
         * activation has never been checked. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * license_key_activation_id (Required): string. The activation ID. Example:
         * "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". license_key_id (Required): string. The activated
         * license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". name (Required): string or
         * null. The name supplied by the app. Null when erased. product_id (Required): string. The
         * product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
         * released_at (Required): string or null. When the activation was released. Null when it
         * is active. Format: date-time. Example: "2026-08-02T16:00:00Z". status (Required):
         * string. The activation state. Value enum: "active", "released". supported_actions
         * (Required): Array of string. Actions available for this activation. [] enum: "release".
         * supported_actions[] (Value): string. Value enum: "release". variant_id (Required):
         * string. The variant this installation can use. Example:
         * "var_01KEZF7C004GSH2KT8CNYVMHGX".
         */
        "object": {
            /**
             * When the activation was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** The identifier supplied by the app. Null when absent or erased. */
            "fingerprint": string | null;
            /**
             * When the activation was last checked, updated at most once an hour. Null when the
             * activation has never been checked. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "last_validated_at": string | null;
            /** The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". */
            "license_key_activation_id": string;
            /** The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
            "license_key_id": string;
            /** The name supplied by the app. Null when erased. */
            "name": string | null;
            /**
             * The product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
             */
            "product_id": string;
            /**
             * When the activation was released. Null when it is active. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "released_at": string | null;
            /** The activation state. Value enum: "active", "released". */
            "status": "active" | "released" | (string & {});
            /**
             * Actions available for this activation. [] enum: "release". [] (Value): string. Value
             * enum: "release".
             */
            "supported_actions": Array<"release" | (string & {})>;
            /** The variant this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". */
            "variant_id": string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. created_at (Optional): string or null. When the
         * activation was created. created_at.anyOf[1] (Value): string. When the activation was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. fingerprint (Optional): string or null. The identifier supplied by the
         * app. Null when absent or erased. fingerprint.anyOf[1] (Value): string. The identifier
         * supplied by the app. Null when absent or erased. fingerprint.anyOf[2] (Value): null.
         * last_validated_at (Optional): string or null. When the activation was last checked,
         * updated at most once an hour. Null when the activation has never been checked.
         * last_validated_at.anyOf[1] (Value): string. When the activation was last checked,
         * updated at most once an hour. Null when the activation has never been checked. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". last_validated_at.anyOf[2] (Value): null.
         * license_key_activation_id (Optional): string or null. The activation ID.
         * license_key_activation_id.anyOf[1] (Value): string. The activation ID. Example:
         * "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". license_key_activation_id.anyOf[2] (Value): null.
         * license_key_id (Optional): string or null. The activated license key ID.
         * license_key_id.anyOf[1] (Value): string. The activated license key ID. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_id.anyOf[2] (Value): null. name (Optional):
         * string or null. The name supplied by the app. Null when erased. name.anyOf[1] (Value):
         * string. The name supplied by the app. Null when erased. name.anyOf[2] (Value): null.
         * product_id (Optional): string or null. The product this installation can use.
         * product_id.anyOf[1] (Value): string. The product this installation can use. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. released_at
         * (Optional): string or null. When the activation was released. Null when it is active.
         * released_at.anyOf[1] (Value): string. When the activation was released. Null when it is
         * active. Format: date-time. Example: "2026-08-02T16:00:00Z". released_at.anyOf[2]
         * (Value): null. status (Optional): string or null. The activation state. Value enum:
         * "active", "released". status.anyOf[1] (Value): string. The activation state. Value enum:
         * "active", "released". status.anyOf[2] (Value): null. supported_actions (Optional): Array
         * of string or null. Actions available for this activation. [] enum: "release".
         * supported_actions.anyOf[1] (Value): Array of string. Actions available for this
         * activation. [] enum: "release". supported_actions.anyOf[1][] (Value): string. Value
         * enum: "release". supported_actions.anyOf[2] (Value): null. variant_id (Optional): string
         * or null. The variant this installation can use. variant_id.anyOf[1] (Value): string. The
         * variant this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * When the activation was created. anyOf[1] (Value): string. When the activation was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The identifier supplied by the app. Null when absent or erased. anyOf[1] (Value):
             * string. The identifier supplied by the app. Null when absent or erased. anyOf[2]
             * (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * When the activation was last checked, updated at most once an hour. Null when the
             * activation has never been checked. anyOf[1] (Value): string. When the activation was
             * last checked, updated at most once an hour. Null when the activation has never been
             * checked. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "last_validated_at"?: ((string) | (null));
            /**
             * The activation ID. anyOf[1] (Value): string. The activation ID. Example:
             * "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". anyOf[2] (Value): null.
             */
            "license_key_activation_id"?: ((string) | (null));
            /**
             * The activated license key ID. anyOf[1] (Value): string. The activated license key
             * ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2] (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The name supplied by the app. Null when erased. anyOf[1] (Value): string. The name
             * supplied by the app. Null when erased. anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * The product this installation can use. anyOf[1] (Value): string. The product this
             * installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value):
             * null.
             */
            "product_id"?: ((string) | (null));
            /**
             * When the activation was released. Null when it is active. anyOf[1] (Value): string.
             * When the activation was released. Null when it is active. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "released_at"?: ((string) | (null));
            /**
             * The activation state. Value enum: "active", "released". anyOf[1] (Value): string.
             * The activation state. Value enum: "active", "released". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "released" | (string & {})) | (null));
            /**
             * Actions available for this activation. [] enum: "release". anyOf[1] (Value): Array
             * of string. Actions available for this activation. [] enum: "release". anyOf[1][]
             * (Value): string. Value enum: "release". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"release" | (string & {})>) | (null));
            /**
             * The variant this installation can use. anyOf[1] (Value): string. The variant this
             * installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2] (Value):
             * null.
             */
            "variant_id"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "license_key_activation.released". */
    "event_type"?: "license_key_activation.released";
});
/** A response containing `LicenseKeyActivation` data. */
export type LicenseKeyActivationResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A top-level child of a
     * license key representing an installation.
     */
    "data": LicenseKeyActivation;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
export type LicenseKeyActivationsCreateParams = (InputValue<CreateLicenseKeyActivationRequestInput>);
export type LicenseKeyActivationsGetParams = DisputesAcceptParams;
export type LicenseKeyActivationsListParams = {
    /**
     * Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum:
     * 100. Default: 20.
     */
    "page_size"?: InputValue<number>;
    /**
     * Opaque, signed next_page_token from the previous response, bound to the list and caller.
     * Omit on the first request. You may change `page_size` between pages. Reuse it with the same
     * endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered,
     * invalid, expired, or mismatched token returns a validation error.
     */
    "page_token"?: InputValue<string>;
    /**
     * The license key whose activations to list. pattern: ^lk_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     */
    "license_key_id": InputValue<string>;
    /**
     * Filter by one or more activation statuses. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "active", "released". Value enum: "active", "released". anyOf[1]
     * (Value): Array of string. minItems: 1. [] enum: "active", "released". anyOf[1][] (Value):
     * string. Value enum: "active", "released". anyOf[2] (Value): string. Value enum: "active",
     * "released".
     */
    "status"?: InputValue<("active" | "released") | readonly ("active" | "released")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type LicenseKeyActivationsReleaseParams = (InputValue<ReleaseLicenseKeyActivationRequestInput>);
/**
 * License key terms. Null limits mean unlimited activations or no expiry. A null generated key
 * prefix means no prefix.
 */
export type LicenseKeyConfiguration = ({
    /**
     * Maximum active devices per key. Null when activations are unlimited. Format: int32. minimum:
     * 1. maximum: 10000.
     */
    "activation_limit": number | null;
    /** Whether Flint emails keys to the buyer. Defaults to true. Default: true. */
    "email_delivery_enabled": boolean;
    /**
     * Prefix shown before each generated key. Null when no prefix is configured. minLength: 2.
     * maxLength: 8. pattern: ^[A-Z0-9]{2,8}$.
     */
    "key_prefix"?: string | null;
    /**
     * Active pool in this merchant and environment. Required when source is pool. pattern:
     * ^lkp_[0-9A-HJKMNP-TV-Z]{26}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     */
    "license_key_pool_id"?: string;
    /** Source of the license keys. Value enum: "generated", "pool". */
    "source": "generated" | "pool" | (string & {});
    /**
     * Days until expiry, counted from when Flint issues a generated key or assigns a pool key.
     * Null when keys do not expire. Format: int32. minimum: 1. maximum: 36500.
     */
    "validity_period_days": number | null;
})
    & ((Exclude<GeneratedLicenseKeyConfiguration & object, readonly unknown[]>)
    | (Exclude<PoolLicenseKeyConfiguration & object, readonly unknown[]>)
    | (Record<string, unknown>));
export type LicenseKeyConfigurationPreviousAttributes = ({
    /**
     * Maximum active devices per key. Null when activations are unlimited. anyOf[1] (Value):
     * integer. Maximum active devices per key. Null when activations are unlimited. Format: int32.
     * minimum: 1. maximum: 10000. anyOf[2] (Value): null.
     */
    "activation_limit"?: ((number) | (null));
    /**
     * Whether Flint emails keys to the buyer. Defaults to true. anyOf[1] (Value): boolean. Whether
     * Flint emails keys to the buyer. Defaults to true. Default: true. anyOf[2] (Value): null.
     */
    "email_delivery_enabled"?: ((boolean) | (null));
    /**
     * Prefix shown before each generated key. Null when no prefix is configured. anyOf[1] (Value):
     * string. Prefix shown before each generated key. Null when no prefix is configured.
     * minLength: 2. maxLength: 8. pattern: ^[A-Z0-9]{2,8}$. anyOf[2] (Value): null.
     */
    "key_prefix"?: ((string) | (null));
    /**
     * Active pool in this merchant and environment. Required when source is pool. anyOf[1]
     * (Value): string. Active pool in this merchant and environment. Required when source is pool.
     * pattern: ^lkp_[0-9A-HJKMNP-TV-Z]{26}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". anyOf[2]
     * (Value): null.
     */
    "license_key_pool_id"?: ((string) | (null));
    /**
     * Source of the license keys. Value enum: "generated", "pool". anyOf[1] (Value): string.
     * Source of the license keys. Value enum: "generated", "pool". anyOf[2] (Value): null.
     */
    "source"?: (("generated" | "pool" | (string & {})) | (null));
    /**
     * Days until expiry, counted from when Flint issues a generated key or assigns a pool key.
     * Null when keys do not expire. anyOf[1] (Value): integer. Days until expiry, counted from
     * when Flint issues a generated key or assigns a pool key. Null when keys do not expire.
     * Format: int32. minimum: 1. maximum: 36500. anyOf[2] (Value): null.
     */
    "validity_period_days"?: ((number) | (null));
})
    & (((Exclude<GeneratedLicenseKeyConfigurationPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<PoolLicenseKeyConfigurationPreviousAttributes & object, readonly unknown[]>)
    | (Record<string, unknown>)));
/**
 * Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and
 * service products. Payment triggers issuance for one-time orders, independent of delivery.
 * Subscription plans accept generated keys. A pool variant can also track an inventory item. Both
 * sources must have stock for checkout. Send null to clear the setting. Omission preserves it on
 * update.
 */
export type LicenseKeyConfigurationRequest = ({
    /**
     * Maximum active devices per key. Omit or send null for no limit. Format: int32. minimum: 1.
     * maximum: 10000.
     */
    "activation_limit"?: number | null;
    /** Whether Flint emails keys to the buyer. Defaults to true. Default: true. */
    "email_delivery_enabled"?: boolean;
    /**
     * Prefix shown before each generated key. Omit for no prefix. minLength: 2. maxLength: 8.
     * pattern: ^[A-Z0-9]{2,8}$.
     */
    "key_prefix"?: string;
    /**
     * Active pool in this merchant and environment. Required when source is pool. minLength: 1.
     * pattern: ^lkp_[0-9A-HJKMNP-TV-Z]{26}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     */
    "license_key_pool_id"?: string;
    /** Source of the license keys. Value enum: "generated", "pool". */
    "source": "generated" | "pool" | (string & {});
    /**
     * Days until expiry, counted from when Flint issues a generated key or assigns a pool key.
     * Omit or send null for no expiry. Format: int32. minimum: 1. maximum: 36500.
     */
    "validity_period_days"?: number | null;
})
    & ((Exclude<GeneratedLicenseKeyConfigurationRequest & object, readonly unknown[]>)
    | (Exclude<PoolLicenseKeyConfigurationRequest & object, readonly unknown[]>)
    | (Record<string, unknown>));
/**
 * Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and
 * service products. Payment triggers issuance for one-time orders, independent of delivery.
 * Subscription plans accept generated keys. A pool variant can also track an inventory item. Both
 * sources must have stock for checkout. Send null to clear the setting. Omission preserves it on
 * update.
 */
export type LicenseKeyConfigurationRequestInput = ({
    /**
     * Maximum active devices per key. Omit or send null for no limit. Format: int32. minimum: 1.
     * maximum: 10000.
     */
    "activation_limit"?: number | null;
    /** Whether Flint emails keys to the buyer. Defaults to true. Default: true. */
    "email_delivery_enabled"?: boolean;
    /**
     * Prefix shown before each generated key. Omit for no prefix. minLength: 2. maxLength: 8.
     * pattern: ^[A-Z0-9]{2,8}$.
     */
    "key_prefix"?: string;
    /**
     * Active pool in this merchant and environment. Required when source is pool. minLength: 1.
     * pattern: ^lkp_[0-9A-HJKMNP-TV-Z]{26}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     */
    "license_key_pool_id"?: string;
    /** Source of the license keys. Value enum: "generated", "pool". */
    "source": "generated" | "pool";
    /**
     * Days until expiry, counted from when Flint issues a generated key or assigns a pool key.
     * Omit or send null for no expiry. Format: int32. minimum: 1. maximum: 36500.
     */
    "validity_period_days"?: number | null;
})
    & ((Exclude<GeneratedLicenseKeyConfigurationRequestInput & object, readonly unknown[]>)
    | (Exclude<PoolLicenseKeyConfigurationRequestInput & object, readonly unknown[]>));
export type LicenseKeyCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key.created";
});
/**
 * The `license_key.created` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LicenseKeyCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * The owning order line. Null when the key belongs to a subscription line. Example:
             * "li_01KEZF7C008YPRCK7VDKTGWR31".
             */
            "order_line_item_id": string | null;
            /**
             * The product ID. For a bundle key, this identifies the component's product. Example:
             * "prod_01KEZF7C00BVSHCNWVH528HB66".
             */
            "product_id": string;
            /**
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
             */
            "restrictions": Array<LicenseKeyRestriction>;
            /** How the key was supplied. Value enum: "generated", "pool". */
            "source": "generated" | "pool" | (string & {});
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired".
             */
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            /**
             * The owning subscription. Null when the key belongs to an order line. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
             */
            "subscription_id": string | null;
            /**
             * The owning subscription line. Null when the key belongs to an order line. Example:
             * "sli_01KEZF7C00PPWVJ2N321V84ASA".
             */
            "subscription_line_item_id": string | null;
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "license_key.created". */
    "event_type"?: "license_key.created";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `license_key.created` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LicenseKeyCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * The owning order line. Null when the key belongs to a subscription line. Example:
             * "li_01KEZF7C008YPRCK7VDKTGWR31".
             */
            "order_line_item_id": string | null;
            /**
             * The product ID. For a bundle key, this identifies the component's product. Example:
             * "prod_01KEZF7C00BVSHCNWVH528HB66".
             */
            "product_id": string;
            /**
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
             */
            "restrictions": Array<LicenseKeyRestriction>;
            /** How the key was supplied. Value enum: "generated", "pool". */
            "source": "generated" | "pool" | (string & {});
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired".
             */
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            /**
             * The owning subscription. Null when the key belongs to an order line. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
             */
            "subscription_id": string | null;
            /**
             * The owning subscription line. Null when the key belongs to an order line. Example:
             * "sli_01KEZF7C00PPWVJ2N321V84ASA".
             */
            "subscription_line_item_id": string | null;
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "license_key.created". */
    "event_type"?: "license_key.created";
});
export type LicenseKeyDisabledEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "activation_limit"?: ((number) | (null));
            "active_activation_count"?: ((number) | (null));
            "bundle_component_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "key_last4"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_line_item_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            "unit_ordinal"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "variant_id"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key.disabled";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "activation_limit"?: ((number) | (null));
            "active_activation_count"?: ((number) | (null));
            "bundle_component_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "key_last4"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_line_item_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            "unit_ordinal"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "variant_id"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key.disabled";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key.disabled";
});
/**
 * The `license_key.disabled` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type LicenseKeyDisabledInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.activation_limit (Optional): integer or null.
     * Maximum active installations. Null when activations are unlimited.
     * previous_attributes.activation_limit.anyOf[1] (Value): integer. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * previous_attributes.activation_limit.anyOf[2] (Value): null.
     * previous_attributes.active_activation_count (Optional): integer or null. Number of currently
     * active installations. previous_attributes.active_activation_count.anyOf[1] (Value): integer.
     * Number of currently active installations. Format: int32.
     * previous_attributes.active_activation_count.anyOf[2] (Value): null.
     * previous_attributes.bundle_component_id (Optional): string or null. ID of the component in
     * the order line's bundle_components that this key was issued for. Null when the key belongs
     * to a non-bundle order line or a subscription line.
     * previous_attributes.bundle_component_id.anyOf[1] (Value): string. ID of the component in the
     * order line's bundle_components that this key was issued for. Null when the key belongs to a
     * non-bundle order line or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * previous_attributes.bundle_component_id.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the license key was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the license key was issued.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The current customer of
     * the owning order or subscription. Null when the order has no linked customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The current customer of the owning
     * order or subscription. Null when the order has no linked customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.expires_at (Optional): string or null. When the key expires. Null when
     * no expiry is set. previous_attributes.expires_at.anyOf[1] (Value): string. When the key
     * expires. Null when no expiry is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.key_last4
     * (Optional): string or null. Last four characters of the assigned key. Null when the key is
     * awaiting assignment. previous_attributes.key_last4.anyOf[1] (Value): string. Last four
     * characters of the assigned key. Null when the key is awaiting assignment.
     * previous_attributes.key_last4.anyOf[2] (Value): null. previous_attributes.license_key_id
     * (Optional): string or null. Unique license key ID with the lk_ prefix.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. Unique license key ID with the
     * lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * previous_attributes.license_key_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The source pool ID. Null
     * when the key is generated. previous_attributes.license_key_pool_id.anyOf[1] (Value): string.
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". previous_attributes.license_key_pool_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. previous_attributes.order_id.anyOf[1] (Value): string.
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_line_item_id
     * (Optional): string or null. The owning order line. Null when the key belongs to a
     * subscription line. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The
     * owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". previous_attributes.order_line_item_id.anyOf[2] (Value):
     * null. previous_attributes.product_id (Optional): string or null. The product ID. For a
     * bundle key, this identifies the component's product. previous_attributes.product_id.anyOf[1]
     * (Value): string. The product ID. For a bundle key, this identifies the component's product.
     * Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2] (Value):
     * null. previous_attributes.restrictions (Optional): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes} or null. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1] (Value): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1][] (Value): {@link
     * LicenseKeyRestrictionPreviousAttributes}. previous_attributes.restrictions.anyOf[2] (Value):
     * null. previous_attributes.source (Optional): string or null. How the key was supplied. Value
     * enum: "generated", "pool". previous_attributes.source.anyOf[1] (Value): string. How the key
     * was supplied. Value enum: "generated", "pool". previous_attributes.source.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the key is usable. Expiry takes
     * effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The owning subscription. Null when the key belongs to an order
     * line. previous_attributes.subscription_id.anyOf[1] (Value): string. The owning subscription.
     * Null when the key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_line_item_id (Optional): string or null. The owning
     * subscription line. Null when the key belongs to an order line.
     * previous_attributes.subscription_line_item_id.anyOf[1] (Value): string. The owning
     * subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA". previous_attributes.subscription_line_item_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "disable",
     * "reinstate". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.unit_ordinal (Optional): integer or null. The key's position on the
     * owning line, starting at 1. For a bundle line, keys are numbered in bundle_components order.
     * Use bundle_component_id to identify the component. previous_attributes.unit_ordinal.anyOf[1]
     * (Value): integer. The key's position on the owning line, starting at 1. For a bundle line,
     * keys are numbered in bundle_components order. Use bundle_component_id to identify the
     * component. Format: int32. previous_attributes.unit_ordinal.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the license key version last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the license key
     * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.variant_id
     * (Optional): string or null. The product variant ID. For a bundle key, this identifies the
     * component's variant. previous_attributes.variant_id.anyOf[1] (Value): string. The product
     * variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes.variant_id.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * The owning order line. Null when the key belongs to a subscription line. Example:
             * "li_01KEZF7C008YPRCK7VDKTGWR31".
             */
            "order_line_item_id": string | null;
            /**
             * The product ID. For a bundle key, this identifies the component's product. Example:
             * "prod_01KEZF7C00BVSHCNWVH528HB66".
             */
            "product_id": string;
            /**
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
             */
            "restrictions": Array<LicenseKeyRestriction>;
            /** How the key was supplied. Value enum: "generated", "pool". */
            "source": "generated" | "pool" | (string & {});
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired".
             */
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            /**
             * The owning subscription. Null when the key belongs to an order line. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
             */
            "subscription_id": string | null;
            /**
             * The owning subscription line. Null when the key belongs to an order line. Example:
             * "sli_01KEZF7C00PPWVJ2N321V84ASA".
             */
            "subscription_line_item_id": string | null;
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. activation_limit (Optional): integer or null.
         * Maximum active installations. Null when activations are unlimited.
         * activation_limit.anyOf[1] (Value): integer. Maximum active installations. Null when
         * activations are unlimited. Format: int32. activation_limit.anyOf[2] (Value): null.
         * active_activation_count (Optional): integer or null. Number of currently active
         * installations. active_activation_count.anyOf[1] (Value): integer. Number of currently
         * active installations. Format: int32. active_activation_count.anyOf[2] (Value): null.
         * bundle_component_id (Optional): string or null. ID of the component in the order line's
         * bundle_components that this key was issued for. Null when the key belongs to a
         * non-bundle order line or a subscription line. bundle_component_id.anyOf[1] (Value):
         * string. ID of the component in the order line's bundle_components that this key was
         * issued for. Null when the key belongs to a non-bundle order line or a subscription line.
         * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". bundle_component_id.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the license key was issued.
         * created_at.anyOf[1] (Value): string. When the license key was issued. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer (Optional):
         * {@link ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. customer_id.anyOf[1] (Value): string. The current customer of the owning order
         * or subscription. Null when the order has no linked customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. When the key expires. Null when no expiry is set.
         * expires_at.anyOf[1] (Value): string. When the key expires. Null when no expiry is set.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * key_last4 (Optional): string or null. Last four characters of the assigned key. Null
         * when the key is awaiting assignment. key_last4.anyOf[1] (Value): string. Last four
         * characters of the assigned key. Null when the key is awaiting assignment.
         * key_last4.anyOf[2] (Value): null. license_key_id (Optional): string or null. Unique
         * license key ID with the lk_ prefix. license_key_id.anyOf[1] (Value): string. Unique
         * license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
         * license_key_id.anyOf[2] (Value): null. license_key_pool_id (Optional): string or null.
         * The source pool ID. Null when the key is generated. license_key_pool_id.anyOf[1]
         * (Value): string. The source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". license_key_pool_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
         * order.anyOf[2] (Value): null. order_id (Optional): string or null. The owning order or
         * the order that started the subscription. Null when a subscription has no starting order.
         * order_id.anyOf[1] (Value): string. The owning order or the order that started the
         * subscription. Null when a subscription has no starting order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The owning order line. Null when the key belongs to a
         * subscription line. order_line_item_id.anyOf[1] (Value): string. The owning order line.
         * Null when the key belongs to a subscription line. Example:
         * "li_01KEZF7C008YPRCK7VDKTGWR31". order_line_item_id.anyOf[2] (Value): null. product_id
         * (Optional): string or null. The product ID. For a bundle key, this identifies the
         * component's product. product_id.anyOf[1] (Value): string. The product ID. For a bundle
         * key, this identifies the component's product. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. restrictions
         * (Optional): Array of {@link LicenseKeyRestrictionPreviousAttributes} or null.
         * Restrictions currently in force. restrictions.anyOf[1] (Value): Array of {@link
         * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
         * restrictions.anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}.
         * restrictions.anyOf[2] (Value): null. source (Optional): string or null. How the key was
         * supplied. Value enum: "generated", "pool". source.anyOf[1] (Value): string. How the key
         * was supplied. Value enum: "generated", "pool". source.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the key is usable. Expiry takes effect at
         * expires_at. Value enum: "pending", "active", "disabled", "expired". status.anyOf[1]
         * (Value): string. Whether the key is usable. Expiry takes effect at expires_at. Value
         * enum: "pending", "active", "disabled", "expired". status.anyOf[2] (Value): null.
         * subscription_id (Optional): string or null. The owning subscription. Null when the key
         * belongs to an order line. subscription_id.anyOf[1] (Value): string. The owning
         * subscription. Null when the key belongs to an order line. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_line_item_id (Optional): string or null. The owning subscription line. Null
         * when the key belongs to an order line. subscription_line_item_id.anyOf[1] (Value):
         * string. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". subscription_line_item_id.anyOf[2] (Value):
         * null. supported_actions (Optional): Array of string or null. Lifecycle actions currently
         * available for this key. [] enum: "disable", "reinstate". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions currently available for this key. [] enum:
         * "disable", "reinstate". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "disable", "reinstate". supported_actions.anyOf[2] (Value): null. unit_ordinal
         * (Optional): integer or null. The key's position on the owning line, starting at 1. For a
         * bundle line, keys are numbered in bundle_components order. Use bundle_component_id to
         * identify the component. unit_ordinal.anyOf[1] (Value): integer. The key's position on
         * the owning line, starting at 1. For a bundle line, keys are numbered in
         * bundle_components order. Use bundle_component_id to identify the component. Format:
         * int32. unit_ordinal.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the license key version last changed. updated_at.anyOf[1] (Value): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. variant_id (Optional): string or null. The product
         * variant ID. For a bundle key, this identifies the component's variant.
         * variant_id.anyOf[1] (Value): string. The product variant ID. For a bundle key, this
         * identifies the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * version of this resource's owned state. Expanded resources and external observations can
         * change independently. version.anyOf[1] (Value): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Maximum active installations. Null when activations are unlimited. anyOf[1] (Value):
             * integer. Maximum active installations. Null when activations are unlimited. Format:
             * int32. anyOf[2] (Value): null.
             */
            "activation_limit"?: ((number) | (null));
            /**
             * Number of currently active installations. anyOf[1] (Value): integer. Number of
             * currently active installations. Format: int32. anyOf[2] (Value): null.
             */
            "active_activation_count"?: ((number) | (null));
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * anyOf[1] (Value): string. ID of the component in the order line's bundle_components
             * that this key was issued for. Null when the key belongs to a non-bundle order line
             * or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". anyOf[2]
             * (Value): null.
             */
            "bundle_component_id"?: ((string) | (null));
            /**
             * When the license key was issued. anyOf[1] (Value): string. When the license key was
             * issued. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. anyOf[1] (Value): string. The current customer of the owning order
             * or subscription. Null when the order has no linked customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When the key expires. Null when no expiry is set. anyOf[1] (Value): string. When the
             * key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             * anyOf[1] (Value): string. Last four characters of the assigned key. Null when the
             * key is awaiting assignment. anyOf[2] (Value): null.
             */
            "key_last4"?: ((string) | (null));
            /**
             * Unique license key ID with the lk_ prefix. anyOf[1] (Value): string. Unique license
             * key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2]
             * (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The source pool ID. Null when the key is generated. anyOf[1] (Value): string. The
             * source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. anyOf[1] (Value): string. The owning order or
             * the order that started the subscription. Null when a subscription has no starting
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The owning order line. Null when the key belongs to a subscription line. anyOf[1]
             * (Value): string. The owning order line. Null when the key belongs to a subscription
             * line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The product ID. For a bundle key, this identifies the component's product. anyOf[1]
             * (Value): string. The product ID. For a bundle key, this identifies the component's
             * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
             */
            "product_id"?: ((string) | (null));
            /**
             * Restrictions currently in force. anyOf[1] (Value): Array of {@link
             * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
             * anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            /**
             * How the key was supplied. Value enum: "generated", "pool". anyOf[1] (Value): string.
             * How the key was supplied. Value enum: "generated", "pool". anyOf[2] (Value): null.
             */
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired". anyOf[1] (Value): string. Whether the key is
             * usable. Expiry takes effect at expires_at. Value enum: "pending", "active",
             * "disabled", "expired". anyOf[2] (Value): null.
             */
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            /**
             * The owning subscription. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription. Null when the key belongs to an order
             * line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * The owning subscription line. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription line. Null when the key belongs to an order
             * line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". anyOf[2] (Value): null.
             */
            "subscription_line_item_id"?: ((string) | (null));
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * anyOf[1] (Value): Array of string. Lifecycle actions currently available for this
             * key. [] enum: "disable", "reinstate". anyOf[1][] (Value): string. Value enum:
             * "disable", "reinstate". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. anyOf[1] (Value): integer. The key's position on the owning line,
             * starting at 1. For a bundle line, keys are numbered in bundle_components order. Use
             * bundle_component_id to identify the component. Format: int32. anyOf[2] (Value):
             * null.
             */
            "unit_ordinal"?: ((number) | (null));
            /**
             * When the license key version last changed. anyOf[1] (Value): string. When the
             * license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * anyOf[1] (Value): string. The product variant ID. For a bundle key, this identifies
             * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2]
             * (Value): null.
             */
            "variant_id"?: ((string) | (null));
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. anyOf[1] (Value): integer. Persisted version
             * of this resource's owned state. Expanded resources and external observations can
             * change independently. Format: uint64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "license_key.disabled". */
    "event_type"?: "license_key.disabled";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `license_key.disabled` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type LicenseKeyDisabledMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.activation_limit (Required): integer or null. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * object.active_activation_count (Required): integer. Number of currently active
     * installations. Format: int32. object.bundle_component_id (Optional): string or null. ID of
     * the component in the order line's bundle_components that this key was issued for. Null when
     * the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1". object.created_at (Required): string. When the license
     * key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * object.customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary
     * fields, returned in place of a customer ID when the customer is expanded.
     * object.customer.anyOf[2] (Value): null. object.customer_id (Required): string or null. The
     * current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.expires_at (Required): string or
     * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.key_last4 (Required): string or null. Last four characters of
     * the assigned key. Null when the key is awaiting assignment. object.license_key_id
     * (Required): string. Unique license key ID with the lk_ prefix. Example:
     * "lk_01KEZF7C000QD7VJ83G43V0NSN". object.license_key_pool_id (Required): string or null. The
     * source pool ID. Null when the key is generated. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     * object.metadata (Required): {@link MetadataMap}. Merchant-defined key-value pairs.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them. object.order
     * (Optional): {@link ExpandedOrderSummary} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id (Required):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * object.order_line_item_id (Required): string or null. The owning order line. Null when the
     * key belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * object.product_id (Required): string. The product ID. For a bundle key, this identifies the
     * component's product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". object.restrictions
     * (Required): Array of {@link LicenseKeyRestriction}. Restrictions currently in force.
     * object.restrictions[] (Value): {@link LicenseKeyRestriction}. One occurrence of a cause
     * keeping the key disabled. object.source (Required): string. How the key was supplied. Value
     * enum: "generated", "pool". object.status (Required): string. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * object.subscription_id (Required): string or null. The owning subscription. Null when the
     * key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * object.subscription_line_item_id (Required): string or null. The owning subscription line.
     * Null when the key belongs to an order line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     * object.supported_actions (Required): Array of string. Lifecycle actions currently available
     * for this key. [] enum: "disable", "reinstate". object.supported_actions[] (Value): string.
     * Value enum: "disable", "reinstate". object.unit_ordinal (Required): integer. The key's
     * position on the owning line, starting at 1. For a bundle line, keys are numbered in
     * bundle_components order. Use bundle_component_id to identify the component. Format: int32.
     * object.updated_at (Required): string. When the license key version last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.variant_id (Required): string. The
     * product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". object.version (Required): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.activation_limit (Optional): integer or null.
     * Maximum active installations. Null when activations are unlimited.
     * previous_attributes.activation_limit.anyOf[1] (Value): integer. Maximum active
     * installations. Null when activations are unlimited. Format: int32.
     * previous_attributes.activation_limit.anyOf[2] (Value): null.
     * previous_attributes.active_activation_count (Optional): integer or null. Number of currently
     * active installations. previous_attributes.active_activation_count.anyOf[1] (Value): integer.
     * Number of currently active installations. Format: int32.
     * previous_attributes.active_activation_count.anyOf[2] (Value): null.
     * previous_attributes.bundle_component_id (Optional): string or null. ID of the component in
     * the order line's bundle_components that this key was issued for. Null when the key belongs
     * to a non-bundle order line or a subscription line.
     * previous_attributes.bundle_component_id.anyOf[1] (Value): string. ID of the component in the
     * order line's bundle_components that this key was issued for. Null when the key belongs to a
     * non-bundle order line or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     * previous_attributes.bundle_component_id.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. When the license key was issued.
     * previous_attributes.created_at.anyOf[1] (Value): string. When the license key was issued.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The current customer of
     * the owning order or subscription. Null when the order has no linked customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The current customer of the owning
     * order or subscription. Null when the order has no linked customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.expires_at (Optional): string or null. When the key expires. Null when
     * no expiry is set. previous_attributes.expires_at.anyOf[1] (Value): string. When the key
     * expires. Null when no expiry is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.key_last4
     * (Optional): string or null. Last four characters of the assigned key. Null when the key is
     * awaiting assignment. previous_attributes.key_last4.anyOf[1] (Value): string. Last four
     * characters of the assigned key. Null when the key is awaiting assignment.
     * previous_attributes.key_last4.anyOf[2] (Value): null. previous_attributes.license_key_id
     * (Optional): string or null. Unique license key ID with the lk_ prefix.
     * previous_attributes.license_key_id.anyOf[1] (Value): string. Unique license key ID with the
     * lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
     * previous_attributes.license_key_id.anyOf[2] (Value): null.
     * previous_attributes.license_key_pool_id (Optional): string or null. The source pool ID. Null
     * when the key is generated. previous_attributes.license_key_pool_id.anyOf[1] (Value): string.
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". previous_attributes.license_key_pool_id.anyOf[2] (Value):
     * null. previous_attributes.metadata (Optional): {@link MetadataMap} or null. Merchant-defined
     * key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.order (Optional):
     * {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order. Present only when
     * `expand` includes `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. The owning order or the order that started the subscription. Null when a
     * subscription has no starting order. previous_attributes.order_id.anyOf[1] (Value): string.
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_line_item_id
     * (Optional): string or null. The owning order line. Null when the key belongs to a
     * subscription line. previous_attributes.order_line_item_id.anyOf[1] (Value): string. The
     * owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". previous_attributes.order_line_item_id.anyOf[2] (Value):
     * null. previous_attributes.product_id (Optional): string or null. The product ID. For a
     * bundle key, this identifies the component's product. previous_attributes.product_id.anyOf[1]
     * (Value): string. The product ID. For a bundle key, this identifies the component's product.
     * Example: "prod_01KEZF7C00BVSHCNWVH528HB66". previous_attributes.product_id.anyOf[2] (Value):
     * null. previous_attributes.restrictions (Optional): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes} or null. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1] (Value): Array of {@link
     * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
     * previous_attributes.restrictions.anyOf[1][] (Value): {@link
     * LicenseKeyRestrictionPreviousAttributes}. previous_attributes.restrictions.anyOf[2] (Value):
     * null. previous_attributes.source (Optional): string or null. How the key was supplied. Value
     * enum: "generated", "pool". previous_attributes.source.anyOf[1] (Value): string. How the key
     * was supplied. Value enum: "generated", "pool". previous_attributes.source.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. Whether the key is usable.
     * Expiry takes effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[1] (Value): string. Whether the key is usable. Expiry takes
     * effect at expires_at. Value enum: "pending", "active", "disabled", "expired".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id
     * (Optional): string or null. The owning subscription. Null when the key belongs to an order
     * line. previous_attributes.subscription_id.anyOf[1] (Value): string. The owning subscription.
     * Null when the key belongs to an order line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_line_item_id (Optional): string or null. The owning
     * subscription line. Null when the key belongs to an order line.
     * previous_attributes.subscription_line_item_id.anyOf[1] (Value): string. The owning
     * subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA". previous_attributes.subscription_line_item_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * currently available for this key. [] enum: "disable", "reinstate".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "disable",
     * "reinstate". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.unit_ordinal (Optional): integer or null. The key's position on the
     * owning line, starting at 1. For a bundle line, keys are numbered in bundle_components order.
     * Use bundle_component_id to identify the component. previous_attributes.unit_ordinal.anyOf[1]
     * (Value): integer. The key's position on the owning line, starting at 1. For a bundle line,
     * keys are numbered in bundle_components order. Use bundle_component_id to identify the
     * component. Format: int32. previous_attributes.unit_ordinal.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the license key version last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the license key
     * version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.variant_id
     * (Optional): string or null. The product variant ID. For a bundle key, this identifies the
     * component's variant. previous_attributes.variant_id.anyOf[1] (Value): string. The product
     * variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX". previous_attributes.variant_id.anyOf[2] (Value): null.
     * previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * activation_limit (Required): integer or null. Maximum active installations. Null when
         * activations are unlimited. Format: int32. active_activation_count (Required): integer.
         * Number of currently active installations. Format: int32. bundle_component_id (Optional):
         * string or null. ID of the component in the order line's bundle_components that this key
         * was issued for. Null when the key belongs to a non-bundle order line or a subscription
         * line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". created_at (Required): string. When
         * the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". customer
         * (Optional): {@link ExpandedCustomerSummary} or null. The linked customer. Present only
         * when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
         * summary fields, returned in place of a customer ID when the customer is expanded.
         * customer.anyOf[2] (Value): null. customer_id (Required): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". expires_at (Required): string or
         * null. When the key expires. Null when no expiry is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". key_last4 (Required): string or null. Last four characters of
         * the assigned key. Null when the key is awaiting assignment. license_key_id (Required):
         * string. Unique license key ID with the lk_ prefix. Example:
         * "lk_01KEZF7C000QD7VJ83G43V0NSN". license_key_pool_id (Required): string or null. The
         * source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". metadata (Required): {@link MetadataMap}.
         * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
         * starting with flint_ are reserved for Flint and are not returned. Writes follow the
         * limits on MetadataInput and MetadataPatchInput; maps written before those limits may not
         * satisfy them. order (Optional): {@link ExpandedOrderSummary} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
         * fields, including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. The owning order or the order that started the subscription. Null when a
         * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
         * order_line_item_id (Required): string or null. The owning order line. Null when the key
         * belongs to a subscription line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". product_id
         * (Required): string. The product ID. For a bundle key, this identifies the component's
         * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". restrictions (Required): Array of
         * {@link LicenseKeyRestriction}. Restrictions currently in force. restrictions[] (Value):
         * {@link LicenseKeyRestriction}. One occurrence of a cause keeping the key disabled.
         * source (Required): string. How the key was supplied. Value enum: "generated", "pool".
         * status (Required): string. Whether the key is usable. Expiry takes effect at expires_at.
         * Value enum: "pending", "active", "disabled", "expired". subscription_id (Required):
         * string or null. The owning subscription. Null when the key belongs to an order line.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_line_item_id (Required): string
         * or null. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". supported_actions (Required): Array of
         * string. Lifecycle actions currently available for this key. [] enum: "disable",
         * "reinstate". supported_actions[] (Value): string. Value enum: "disable", "reinstate".
         * unit_ordinal (Required): integer. The key's position on the owning line, starting at 1.
         * For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id
         * to identify the component. Format: int32. updated_at (Required): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * variant_id (Required): string. The product variant ID. For a bundle key, this identifies
         * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". version (Required):
         * integer. Persisted version of this resource's owned state. Expanded resources and
         * external observations can change independently. Format: uint64. minimum: 1.
         */
        "object": {
            /** Maximum active installations. Null when activations are unlimited. Format: int32. */
            "activation_limit": number | null;
            /** Number of currently active installations. Format: int32. */
            "active_activation_count": number;
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
             */
            "bundle_component_id"?: string | null;
            /**
             * When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a
             * customer ID when the customer is expanded. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * When the key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "expires_at": string | null;
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             */
            "key_last4": string | null;
            /**
             * Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
             */
            "license_key_id": string;
            /**
             * The source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
             */
            "license_key_pool_id": string | null;
            /**
             * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource.
             * Keys starting with flint_ are reserved for Flint and are not returned. Writes follow
             * the limits on MetadataInput and MetadataPatchInput; maps written before those limits
             * may not satisfy them.
             */
            "metadata": MetadataMap;
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An
             * order's summary fields, including status, payment and refund status, and pricing and
             * settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * The owning order line. Null when the key belongs to a subscription line. Example:
             * "li_01KEZF7C008YPRCK7VDKTGWR31".
             */
            "order_line_item_id": string | null;
            /**
             * The product ID. For a bundle key, this identifies the component's product. Example:
             * "prod_01KEZF7C00BVSHCNWVH528HB66".
             */
            "product_id": string;
            /**
             * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One
             * occurrence of a cause keeping the key disabled.
             */
            "restrictions": Array<LicenseKeyRestriction>;
            /** How the key was supplied. Value enum: "generated", "pool". */
            "source": "generated" | "pool" | (string & {});
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired".
             */
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            /**
             * The owning subscription. Null when the key belongs to an order line. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
             */
            "subscription_id": string | null;
            /**
             * The owning subscription line. Null when the key belongs to an order line. Example:
             * "sli_01KEZF7C00PPWVJ2N321V84ASA".
             */
            "subscription_line_item_id": string | null;
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * [] (Value): string. Value enum: "disable", "reinstate".
             */
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. Format: int32.
             */
            "unit_ordinal": number;
            /**
             * When the license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
             */
            "variant_id": string;
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. Format: uint64. minimum: 1.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. activation_limit (Optional): integer or null.
         * Maximum active installations. Null when activations are unlimited.
         * activation_limit.anyOf[1] (Value): integer. Maximum active installations. Null when
         * activations are unlimited. Format: int32. activation_limit.anyOf[2] (Value): null.
         * active_activation_count (Optional): integer or null. Number of currently active
         * installations. active_activation_count.anyOf[1] (Value): integer. Number of currently
         * active installations. Format: int32. active_activation_count.anyOf[2] (Value): null.
         * bundle_component_id (Optional): string or null. ID of the component in the order line's
         * bundle_components that this key was issued for. Null when the key belongs to a
         * non-bundle order line or a subscription line. bundle_component_id.anyOf[1] (Value):
         * string. ID of the component in the order line's bundle_components that this key was
         * issued for. Null when the key belongs to a non-bundle order line or a subscription line.
         * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". bundle_component_id.anyOf[2] (Value): null.
         * created_at (Optional): string or null. When the license key was issued.
         * created_at.anyOf[1] (Value): string. When the license key was issued. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. customer (Optional):
         * {@link ExpandedCustomerSummaryPreviousAttributes} or null. The linked customer. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The current
         * customer of the owning order or subscription. Null when the order has no linked
         * customer. customer_id.anyOf[1] (Value): string. The current customer of the owning order
         * or subscription. Null when the order has no linked customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. When the key expires. Null when no expiry is set.
         * expires_at.anyOf[1] (Value): string. When the key expires. Null when no expiry is set.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * key_last4 (Optional): string or null. Last four characters of the assigned key. Null
         * when the key is awaiting assignment. key_last4.anyOf[1] (Value): string. Last four
         * characters of the assigned key. Null when the key is awaiting assignment.
         * key_last4.anyOf[2] (Value): null. license_key_id (Optional): string or null. Unique
         * license key ID with the lk_ prefix. license_key_id.anyOf[1] (Value): string. Unique
         * license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN".
         * license_key_id.anyOf[2] (Value): null. license_key_pool_id (Optional): string or null.
         * The source pool ID. Null when the key is generated. license_key_pool_id.anyOf[1]
         * (Value): string. The source pool ID. Null when the key is generated. Example:
         * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". license_key_pool_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Merchant-defined key-value pairs.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. The linked order.
         * Present only when `expand` includes `order`; `null` when expanded and there is no
         * related order. order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
         * order.anyOf[2] (Value): null. order_id (Optional): string or null. The owning order or
         * the order that started the subscription. Null when a subscription has no starting order.
         * order_id.anyOf[1] (Value): string. The owning order or the order that started the
         * subscription. Null when a subscription has no starting order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_line_item_id
         * (Optional): string or null. The owning order line. Null when the key belongs to a
         * subscription line. order_line_item_id.anyOf[1] (Value): string. The owning order line.
         * Null when the key belongs to a subscription line. Example:
         * "li_01KEZF7C008YPRCK7VDKTGWR31". order_line_item_id.anyOf[2] (Value): null. product_id
         * (Optional): string or null. The product ID. For a bundle key, this identifies the
         * component's product. product_id.anyOf[1] (Value): string. The product ID. For a bundle
         * key, this identifies the component's product. Example:
         * "prod_01KEZF7C00BVSHCNWVH528HB66". product_id.anyOf[2] (Value): null. restrictions
         * (Optional): Array of {@link LicenseKeyRestrictionPreviousAttributes} or null.
         * Restrictions currently in force. restrictions.anyOf[1] (Value): Array of {@link
         * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
         * restrictions.anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}.
         * restrictions.anyOf[2] (Value): null. source (Optional): string or null. How the key was
         * supplied. Value enum: "generated", "pool". source.anyOf[1] (Value): string. How the key
         * was supplied. Value enum: "generated", "pool". source.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the key is usable. Expiry takes effect at
         * expires_at. Value enum: "pending", "active", "disabled", "expired". status.anyOf[1]
         * (Value): string. Whether the key is usable. Expiry takes effect at expires_at. Value
         * enum: "pending", "active", "disabled", "expired". status.anyOf[2] (Value): null.
         * subscription_id (Optional): string or null. The owning subscription. Null when the key
         * belongs to an order line. subscription_id.anyOf[1] (Value): string. The owning
         * subscription. Null when the key belongs to an order line. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_line_item_id (Optional): string or null. The owning subscription line. Null
         * when the key belongs to an order line. subscription_line_item_id.anyOf[1] (Value):
         * string. The owning subscription line. Null when the key belongs to an order line.
         * Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". subscription_line_item_id.anyOf[2] (Value):
         * null. supported_actions (Optional): Array of string or null. Lifecycle actions currently
         * available for this key. [] enum: "disable", "reinstate". supported_actions.anyOf[1]
         * (Value): Array of string. Lifecycle actions currently available for this key. [] enum:
         * "disable", "reinstate". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "disable", "reinstate". supported_actions.anyOf[2] (Value): null. unit_ordinal
         * (Optional): integer or null. The key's position on the owning line, starting at 1. For a
         * bundle line, keys are numbered in bundle_components order. Use bundle_component_id to
         * identify the component. unit_ordinal.anyOf[1] (Value): integer. The key's position on
         * the owning line, starting at 1. For a bundle line, keys are numbered in
         * bundle_components order. Use bundle_component_id to identify the component. Format:
         * int32. unit_ordinal.anyOf[2] (Value): null. updated_at (Optional): string or null. When
         * the license key version last changed. updated_at.anyOf[1] (Value): string. When the
         * license key version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. variant_id (Optional): string or null. The product
         * variant ID. For a bundle key, this identifies the component's variant.
         * variant_id.anyOf[1] (Value): string. The product variant ID. For a bundle key, this
         * identifies the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
         * variant_id.anyOf[2] (Value): null. version (Optional): integer or null. Persisted
         * version of this resource's owned state. Expanded resources and external observations can
         * change independently. version.anyOf[1] (Value): integer. Persisted version of this
         * resource's owned state. Expanded resources and external observations can change
         * independently. Format: uint64. minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Maximum active installations. Null when activations are unlimited. anyOf[1] (Value):
             * integer. Maximum active installations. Null when activations are unlimited. Format:
             * int32. anyOf[2] (Value): null.
             */
            "activation_limit"?: ((number) | (null));
            /**
             * Number of currently active installations. anyOf[1] (Value): integer. Number of
             * currently active installations. Format: int32. anyOf[2] (Value): null.
             */
            "active_activation_count"?: ((number) | (null));
            /**
             * ID of the component in the order line's bundle_components that this key was issued
             * for. Null when the key belongs to a non-bundle order line or a subscription line.
             * anyOf[1] (Value): string. ID of the component in the order line's bundle_components
             * that this key was issued for. Null when the key belongs to a non-bundle order line
             * or a subscription line. Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1". anyOf[2]
             * (Value): null.
             */
            "bundle_component_id"?: ((string) | (null));
            /**
             * When the license key was issued. anyOf[1] (Value): string. When the license key was
             * issued. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The linked customer. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The current customer of the owning order or subscription. Null when the order has no
             * linked customer. anyOf[1] (Value): string. The current customer of the owning order
             * or subscription. Null when the order has no linked customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * When the key expires. Null when no expiry is set. anyOf[1] (Value): string. When the
             * key expires. Null when no expiry is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Last four characters of the assigned key. Null when the key is awaiting assignment.
             * anyOf[1] (Value): string. Last four characters of the assigned key. Null when the
             * key is awaiting assignment. anyOf[2] (Value): null.
             */
            "key_last4"?: ((string) | (null));
            /**
             * Unique license key ID with the lk_ prefix. anyOf[1] (Value): string. Unique license
             * key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". anyOf[2]
             * (Value): null.
             */
            "license_key_id"?: ((string) | (null));
            /**
             * The source pool ID. Null when the key is generated. anyOf[1] (Value): string. The
             * source pool ID. Null when the key is generated. Example:
             * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". anyOf[2] (Value): null.
             */
            "license_key_pool_id"?: ((string) | (null));
            /**
             * Merchant-defined key-value pairs. anyOf[1] (Value): {@link MetadataMap}. anyOf[2]
             * (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The linked order. Present only when `expand` includes `order`; `null` when expanded
             * and there is no related order. anyOf[1] (Value): {@link
             * ExpandedOrderSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * The owning order or the order that started the subscription. Null when a
             * subscription has no starting order. anyOf[1] (Value): string. The owning order or
             * the order that started the subscription. Null when a subscription has no starting
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * The owning order line. Null when the key belongs to a subscription line. anyOf[1]
             * (Value): string. The owning order line. Null when the key belongs to a subscription
             * line. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
             */
            "order_line_item_id"?: ((string) | (null));
            /**
             * The product ID. For a bundle key, this identifies the component's product. anyOf[1]
             * (Value): string. The product ID. For a bundle key, this identifies the component's
             * product. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
             */
            "product_id"?: ((string) | (null));
            /**
             * Restrictions currently in force. anyOf[1] (Value): Array of {@link
             * LicenseKeyRestrictionPreviousAttributes}. Restrictions currently in force.
             * anyOf[1][] (Value): {@link LicenseKeyRestrictionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            /**
             * How the key was supplied. Value enum: "generated", "pool". anyOf[1] (Value): string.
             * How the key was supplied. Value enum: "generated", "pool". anyOf[2] (Value): null.
             */
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            /**
             * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
             * "active", "disabled", "expired". anyOf[1] (Value): string. Whether the key is
             * usable. Expiry takes effect at expires_at. Value enum: "pending", "active",
             * "disabled", "expired". anyOf[2] (Value): null.
             */
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            /**
             * The owning subscription. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription. Null when the key belongs to an order
             * line. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * The owning subscription line. Null when the key belongs to an order line. anyOf[1]
             * (Value): string. The owning subscription line. Null when the key belongs to an order
             * line. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA". anyOf[2] (Value): null.
             */
            "subscription_line_item_id"?: ((string) | (null));
            /**
             * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate".
             * anyOf[1] (Value): Array of string. Lifecycle actions currently available for this
             * key. [] enum: "disable", "reinstate". anyOf[1][] (Value): string. Value enum:
             * "disable", "reinstate". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            /**
             * The key's position on the owning line, starting at 1. For a bundle line, keys are
             * numbered in bundle_components order. Use bundle_component_id to identify the
             * component. anyOf[1] (Value): integer. The key's position on the owning line,
             * starting at 1. For a bundle line, keys are numbered in bundle_components order. Use
             * bundle_component_id to identify the component. Format: int32. anyOf[2] (Value):
             * null.
             */
            "unit_ordinal"?: ((number) | (null));
            /**
             * When the license key version last changed. anyOf[1] (Value): string. When the
             * license key version last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * The product variant ID. For a bundle key, this identifies the component's variant.
             * anyOf[1] (Value): string. The product variant ID. For a bundle key, this identifies
             * the component's variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2]
             * (Value): null.
             */
            "variant_id"?: ((string) | (null));
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. anyOf[1] (Value): integer. Persisted version
             * of this resource's owned state. Expanded resources and external observations can
             * change independently. Format: uint64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "license_key.disabled". */
    "event_type"?: "license_key.disabled";
});
export type LicenseKeyExpiredEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "activation_limit"?: ((number) | (null));
            "active_activation_count"?: ((number) | (null));
            "bundle_component_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "key_last4"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_line_item_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            "unit_ordinal"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "variant_id"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "license_key.expired";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "activation_limit": number | null;
            "active_activation_count": number;
            "bundle_component_id"?: string | null;
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "expires_at": string | null;
            "key_last4": string | null;
            "license_key_id": string;
            "license_key_pool_id": string | null;
            "metadata": MetadataMap;
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "order_line_item_id": string | null;
            "product_id": string;
            "restrictions": Array<LicenseKeyRestriction>;
            "source": "generated" | "pool" | (string & {});
            "status": "pending" | "active" | "disabled" | "expired" | (string & {});
            "subscription_id": string | null;
            "subscription_line_item_id": string | null;
            "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
            "unit_ordinal": number;
            "updated_at": string;
            "variant_id": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "activation_limit"?: ((number) | (null));
            "active_activation_count"?: ((number) | (null));
            "bundle_component_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "key_last4"?: ((string) | (null));
            "license_key_id"?: ((string) | (null));
            "license_key_pool_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "order_line_item_id"?: ((string) | (null));
            "product_id"?: ((string) | (null));
            "restrictions"?: ((Array<LicenseKeyRestrictionPreviousAttributes>) | (null));
            "source"?: (("generated" | "pool" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "disabled" | "expired" | (string & {})) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_line_item_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"disable" | "reinstate" | (string & {})>) | (null));
            "unit_ordinal"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "variant_id"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "license_key.expired";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "license_key.expired";
});
