<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint;

/**
 * @property-read Service\Analytics $analytics
 * @property-read Service\ApiKeys $apiKeys
 * @property-read Service\ApiRequestLogs $apiRequestLogs
 * @property-read Service\AuthContext $authContext
 * @property-read Service\BalanceTransactions $balanceTransactions
 * @property-read Service\Balances $balances
 * @property-read Service\Bundles $bundles
 * @property-read Service\Categories $categories
 * @property-read Service\CheckoutSessions $checkoutSessions
 * @property-read Service\CreditNotes $creditNotes
 * @property-read Service\CustomDomains $customDomains
 * @property-read Service\CustomerDeletionRequests $customerDeletionRequests
 * @property-read Service\CustomerSessions $customerSessions
 * @property-read Service\CustomerVerifications $customerVerifications
 * @property-read Service\Customers $customers
 * @property-read Service\DeliveryLocationSets $deliveryLocationSets
 * @property-read Service\DeliveryMethods $deliveryMethods
 * @property-read Service\DeliveryPreviews $deliveryPreviews
 * @property-read Service\DeliveryProfiles $deliveryProfiles
 * @property-read Service\DeliveryQuotes $deliveryQuotes
 * @property-read Service\DeliveryRateCallbacks $deliveryRateCallbacks
 * @property-read Service\DeliveryRevocations $deliveryRevocations
 * @property-read Service\DeliverySelections $deliverySelections
 * @property-read Service\DeliveryZones $deliveryZones
 * @property-read Service\DemoSessions $demoSessions
 * @property-read Service\Devices $devices
 * @property-read Service\DiscountPreviews $discountPreviews
 * @property-read Service\Disputes $disputes
 * @property-read Service\EmailPreferenceLinks $emailPreferenceLinks
 * @property-read Service\EmailPreferences $emailPreferences
 * @property-read Service\Files $files
 * @property-read Service\FraudWarnings $fraudWarnings
 * @property-read Service\FulfillmentEvents $fulfillmentEvents
 * @property-read Service\FulfillmentNotifications $fulfillmentNotifications
 * @property-read Service\Fulfillments $fulfillments
 * @property-read Service\GiftCardFundingDispositions $giftCardFundingDispositions
 * @property-read Service\GiftCardImportAllowances $giftCardImportAllowances
 * @property-read Service\GiftCardLoads $giftCardLoads
 * @property-read Service\GiftCardNotifications $giftCardNotifications
 * @property-read Service\GiftCardRedemptions $giftCardRedemptions
 * @property-read Service\GiftCardTransactions $giftCardTransactions
 * @property-read Service\GiftCards $giftCards
 * @property-read Service\Imports $imports
 * @property-read Service\InventoryAdjustments $inventoryAdjustments
 * @property-read Service\InventoryAllocationPolicies $inventoryAllocationPolicies
 * @property-read Service\InventoryCounts $inventoryCounts
 * @property-read Service\InventoryItems $inventoryItems
 * @property-read Service\InventoryLevels $inventoryLevels
 * @property-read Service\InventoryMovements $inventoryMovements
 * @property-read Service\InventoryReceipts $inventoryReceipts
 * @property-read Service\InventoryReservations $inventoryReservations
 * @property-read Service\InventoryTransfers $inventoryTransfers
 * @property-read Service\InvoicePaymentTerms $invoicePaymentTerms
 * @property-read Service\Invoices $invoices
 * @property-read Service\LicenseKeyActivations $licenseKeyActivations
 * @property-read Service\LicenseKeyPools $licenseKeyPools
 * @property-read Service\LicenseKeys $licenseKeys
 * @property-read Service\Locations $locations
 * @property-read Service\LoyaltyAccounts $loyaltyAccounts
 * @property-read Service\LoyaltyPrograms $loyaltyPrograms
 * @property-read Service\LoyaltyRewardPreviews $loyaltyRewardPreviews
 * @property-read Service\LoyaltyRewards $loyaltyRewards
 * @property-read Service\LoyaltyTransactions $loyaltyTransactions
 * @property-read Service\Me $me
 * @property-read Service\Merchant $merchant
 * @property-read Service\MerchantAccountSessions $merchantAccountSessions
 * @property-read Service\MerchantBillingBalances $merchantBillingBalances
 * @property-read Service\MerchantBillingEntries $merchantBillingEntries
 * @property-read Service\MerchantBillingInvoices $merchantBillingInvoices
 * @property-read Service\MerchantSignups $merchantSignups
 * @property-read Service\ModifierGroups $modifierGroups
 * @property-read Service\ModifierSets $modifierSets
 * @property-read Service\NotificationContacts $notificationContacts
 * @property-read Service\Oauth $oauth
 * @property-read Service\Onboarding $onboarding
 * @property-read Service\Openapi $openapi
 * @property-read Service\OrderEditPreviews $orderEditPreviews
 * @property-read Service\Orders $orders
 * @property-read Service\Packages $packages
 * @property-read Service\PartnerAppInstalls $partnerAppInstalls
 * @property-read Service\PartnerApps $partnerApps
 * @property-read Service\PaymentIntents $paymentIntents
 * @property-read Service\PaymentLinks $paymentLinks
 * @property-read Service\PaymentMethodDomains $paymentMethodDomains
 * @property-read Service\PaymentMethods $paymentMethods
 * @property-read Service\PaymentReviews $paymentReviews
 * @property-read Service\PaymentSplits $paymentSplits
 * @property-read Service\PayoutDestinations $payoutDestinations
 * @property-read Service\PayoutSettings $payoutSettings
 * @property-read Service\Payouts $payouts
 * @property-read Service\PlatformFeeBalanceTransactions $platformFeeBalanceTransactions
 * @property-read Service\PlatformFeeBalances $platformFeeBalances
 * @property-read Service\PlatformFeePayouts $platformFeePayouts
 * @property-read Service\PlatformFees $platformFees
 * @property-read Service\PriceLists $priceLists
 * @property-read Service\PricePreviews $pricePreviews
 * @property-read Service\Products $products
 * @property-read Service\PromotionCodes $promotionCodes
 * @property-read Service\Promotions $promotions
 * @property-read Service\Quotes $quotes
 * @property-read Service\Readers $readers
 * @property-read Service\RefundPreviews $refundPreviews
 * @property-read Service\Refunds $refunds
 * @property-read Service\RememberedBuyers $rememberedBuyers
 * @property-read Service\ReportDownloads $reportDownloads
 * @property-read Service\Reports $reports
 * @property-read Service\ResourceTimelines $resourceTimelines
 * @property-read Service\ReturnDispositions $returnDispositions
 * @property-read Service\ReturnInspections $returnInspections
 * @property-read Service\ReturnPolicies $returnPolicies
 * @property-read Service\ReturnPreviews $returnPreviews
 * @property-read Service\ReturnReasons $returnReasons
 * @property-read Service\ReturnReceipts $returnReceipts
 * @property-read Service\ReturnResolutions $returnResolutions
 * @property-read Service\Returns $returns
 * @property-read Service\RiskLists $riskLists
 * @property-read Service\RiskPreviews $riskPreviews
 * @property-read Service\RiskRules $riskRules
 * @property-read Service\Sandboxes $sandboxes
 * @property-read Service\Settings $settings
 * @property-read Service\Shipments $shipments
 * @property-read Service\Shops $shops
 * @property-read Service\SubscriptionDeliveryMigrations $subscriptionDeliveryMigrations
 * @property-read Service\SubscriptionOffers $subscriptionOffers
 * @property-read Service\SubscriptionPlans $subscriptionPlans
 * @property-read Service\SubscriptionPreviews $subscriptionPreviews
 * @property-read Service\Subscriptions $subscriptions
 * @property-read Service\TaxCalculationCallbacks $taxCalculationCallbacks
 * @property-read Service\TaxConnection $taxConnection
 * @property-read Service\TestClocks $testClocks
 * @property-read Service\Tickets $tickets
 * @property-read Service\WebhookDeliveries $webhookDeliveries
 * @property-read Service\WebhookEndpoints $webhookEndpoints
 * @property-read Service\WebhookEventTypes $webhookEventTypes
 * @property-read Service\WebhookEvents $webhookEvents
 * @property-read Service\WorkloadIdentities $workloadIdentities
 * @property-read Webhooks $webhooks
 */
final class Client extends Core\BaseClient
{
    public const API_VERSION = '2026-12-14';
    public const SDK_VERSION = '10.0.0-beta.2';
    protected const SERVICES = [
        'analytics' => Service\Analytics::class,
        'apiKeys' => Service\ApiKeys::class,
        'apiRequestLogs' => Service\ApiRequestLogs::class,
        'authContext' => Service\AuthContext::class,
        'balanceTransactions' => Service\BalanceTransactions::class,
        'balances' => Service\Balances::class,
        'bundles' => Service\Bundles::class,
        'categories' => Service\Categories::class,
        'checkoutSessions' => Service\CheckoutSessions::class,
        'creditNotes' => Service\CreditNotes::class,
        'customDomains' => Service\CustomDomains::class,
        'customerDeletionRequests' => Service\CustomerDeletionRequests::class,
        'customerSessions' => Service\CustomerSessions::class,
        'customerVerifications' => Service\CustomerVerifications::class,
        'customers' => Service\Customers::class,
        'deliveryLocationSets' => Service\DeliveryLocationSets::class,
        'deliveryMethods' => Service\DeliveryMethods::class,
        'deliveryPreviews' => Service\DeliveryPreviews::class,
        'deliveryProfiles' => Service\DeliveryProfiles::class,
        'deliveryQuotes' => Service\DeliveryQuotes::class,
        'deliveryRateCallbacks' => Service\DeliveryRateCallbacks::class,
        'deliveryRevocations' => Service\DeliveryRevocations::class,
        'deliverySelections' => Service\DeliverySelections::class,
        'deliveryZones' => Service\DeliveryZones::class,
        'demoSessions' => Service\DemoSessions::class,
        'devices' => Service\Devices::class,
        'discountPreviews' => Service\DiscountPreviews::class,
        'disputes' => Service\Disputes::class,
        'emailPreferenceLinks' => Service\EmailPreferenceLinks::class,
        'emailPreferences' => Service\EmailPreferences::class,
        'files' => Service\Files::class,
        'fraudWarnings' => Service\FraudWarnings::class,
        'fulfillmentEvents' => Service\FulfillmentEvents::class,
        'fulfillmentNotifications' => Service\FulfillmentNotifications::class,
        'fulfillments' => Service\Fulfillments::class,
        'giftCardFundingDispositions' => Service\GiftCardFundingDispositions::class,
        'giftCardImportAllowances' => Service\GiftCardImportAllowances::class,
        'giftCardLoads' => Service\GiftCardLoads::class,
        'giftCardNotifications' => Service\GiftCardNotifications::class,
        'giftCardRedemptions' => Service\GiftCardRedemptions::class,
        'giftCardTransactions' => Service\GiftCardTransactions::class,
        'giftCards' => Service\GiftCards::class,
        'imports' => Service\Imports::class,
        'inventoryAdjustments' => Service\InventoryAdjustments::class,
        'inventoryAllocationPolicies' => Service\InventoryAllocationPolicies::class,
        'inventoryCounts' => Service\InventoryCounts::class,
        'inventoryItems' => Service\InventoryItems::class,
        'inventoryLevels' => Service\InventoryLevels::class,
        'inventoryMovements' => Service\InventoryMovements::class,
        'inventoryReceipts' => Service\InventoryReceipts::class,
        'inventoryReservations' => Service\InventoryReservations::class,
        'inventoryTransfers' => Service\InventoryTransfers::class,
        'invoicePaymentTerms' => Service\InvoicePaymentTerms::class,
        'invoices' => Service\Invoices::class,
        'licenseKeyActivations' => Service\LicenseKeyActivations::class,
        'licenseKeyPools' => Service\LicenseKeyPools::class,
        'licenseKeys' => Service\LicenseKeys::class,
        'locations' => Service\Locations::class,
        'loyaltyAccounts' => Service\LoyaltyAccounts::class,
        'loyaltyPrograms' => Service\LoyaltyPrograms::class,
        'loyaltyRewardPreviews' => Service\LoyaltyRewardPreviews::class,
        'loyaltyRewards' => Service\LoyaltyRewards::class,
        'loyaltyTransactions' => Service\LoyaltyTransactions::class,
        'me' => Service\Me::class,
        'merchant' => Service\Merchant::class,
        'merchantAccountSessions' => Service\MerchantAccountSessions::class,
        'merchantBillingBalances' => Service\MerchantBillingBalances::class,
        'merchantBillingEntries' => Service\MerchantBillingEntries::class,
        'merchantBillingInvoices' => Service\MerchantBillingInvoices::class,
        'merchantSignups' => Service\MerchantSignups::class,
        'modifierGroups' => Service\ModifierGroups::class,
        'modifierSets' => Service\ModifierSets::class,
        'notificationContacts' => Service\NotificationContacts::class,
        'oauth' => Service\Oauth::class,
        'onboarding' => Service\Onboarding::class,
        'openapi' => Service\Openapi::class,
        'orderEditPreviews' => Service\OrderEditPreviews::class,
        'orders' => Service\Orders::class,
        'packages' => Service\Packages::class,
        'partnerAppInstalls' => Service\PartnerAppInstalls::class,
        'partnerApps' => Service\PartnerApps::class,
        'paymentIntents' => Service\PaymentIntents::class,
        'paymentLinks' => Service\PaymentLinks::class,
        'paymentMethodDomains' => Service\PaymentMethodDomains::class,
        'paymentMethods' => Service\PaymentMethods::class,
        'paymentReviews' => Service\PaymentReviews::class,
        'paymentSplits' => Service\PaymentSplits::class,
        'payoutDestinations' => Service\PayoutDestinations::class,
        'payoutSettings' => Service\PayoutSettings::class,
        'payouts' => Service\Payouts::class,
        'platformFeeBalanceTransactions' => Service\PlatformFeeBalanceTransactions::class,
        'platformFeeBalances' => Service\PlatformFeeBalances::class,
        'platformFeePayouts' => Service\PlatformFeePayouts::class,
        'platformFees' => Service\PlatformFees::class,
        'priceLists' => Service\PriceLists::class,
        'pricePreviews' => Service\PricePreviews::class,
        'products' => Service\Products::class,
        'promotionCodes' => Service\PromotionCodes::class,
        'promotions' => Service\Promotions::class,
        'quotes' => Service\Quotes::class,
        'readers' => Service\Readers::class,
        'refundPreviews' => Service\RefundPreviews::class,
        'refunds' => Service\Refunds::class,
        'rememberedBuyers' => Service\RememberedBuyers::class,
        'reportDownloads' => Service\ReportDownloads::class,
        'reports' => Service\Reports::class,
        'resourceTimelines' => Service\ResourceTimelines::class,
        'returnDispositions' => Service\ReturnDispositions::class,
        'returnInspections' => Service\ReturnInspections::class,
        'returnPolicies' => Service\ReturnPolicies::class,
        'returnPreviews' => Service\ReturnPreviews::class,
        'returnReasons' => Service\ReturnReasons::class,
        'returnReceipts' => Service\ReturnReceipts::class,
        'returnResolutions' => Service\ReturnResolutions::class,
        'returns' => Service\Returns::class,
        'riskLists' => Service\RiskLists::class,
        'riskPreviews' => Service\RiskPreviews::class,
        'riskRules' => Service\RiskRules::class,
        'sandboxes' => Service\Sandboxes::class,
        'settings' => Service\Settings::class,
        'shipments' => Service\Shipments::class,
        'shops' => Service\Shops::class,
        'subscriptionDeliveryMigrations' => Service\SubscriptionDeliveryMigrations::class,
        'subscriptionOffers' => Service\SubscriptionOffers::class,
        'subscriptionPlans' => Service\SubscriptionPlans::class,
        'subscriptionPreviews' => Service\SubscriptionPreviews::class,
        'subscriptions' => Service\Subscriptions::class,
        'taxCalculationCallbacks' => Service\TaxCalculationCallbacks::class,
        'taxConnection' => Service\TaxConnection::class,
        'testClocks' => Service\TestClocks::class,
        'tickets' => Service\Tickets::class,
        'webhookDeliveries' => Service\WebhookDeliveries::class,
        'webhookEndpoints' => Service\WebhookEndpoints::class,
        'webhookEventTypes' => Service\WebhookEventTypes::class,
        'webhookEvents' => Service\WebhookEvents::class,
        'workloadIdentities' => Service\WorkloadIdentities::class,
    ];
}
