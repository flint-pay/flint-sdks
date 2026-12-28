<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $currencies Currencies of succeeded payments captured in the period, qualifying refunds that succeeded in the period, and the refund, fee return, and dispute balance movements counted in fees_money and disputed_money, regardless of the currency filter. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read string $currency ISO 4217 currency for amounts and payment counts. Defaults to the merchant's default currency. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\SignedMoney $disputed_money Money disputes took from your balance in the period, including dispute fees, minus money that dispute reversals returned in the period, selected by when each balance movement occurred. Negative when reversals returned more than disputes took. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\SignedMoney $fees_money Fees on the payments counted in gross_volume_money, as your balance recorded them: Flint's processing fee, add-on fees such as automatic tax and invoice or subscription collection, a partner app's platform fee, and your processor's fee when it bills your account directly. Fees returned to you in the period, such as a platform fee refunded with a refund, are subtracted, so the value can be negative. Refunds don't return processing fees. Dispute fees are in disputed_money. Flint billing, such as monthly products and event fees, isn't included. A payment whose fees your balance hasn't recorded yet adds nothing; fees_pending_payments_count counts them. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read int $fees_pending_payments_count Payments counted in payments_count whose fees your balance hasn't recorded yet, so fees_money and net_volume_money leave them out. A payment captured moments ago, or one from before your balance history finished importing, can be pending. Usually 0. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\Money $gross_volume_money Sum of captured amounts for succeeded payments captured in the period, in currency. Excludes gift card and store credit redemptions. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\SignedMoney $net_volume_money gross_volume_money minus refunded_money, fees_money, and disputed_money. Amounts you pass to other sellers with payment splits aren't subtracted. Can be negative. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read int $new_customers_count Customers selected by customer created_at in the period, across all currencies. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read int $payments_count Succeeded payments captured in the period, restricted to currency. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read string $period_end_at Exclusive resolved end instant. Omitted or future request ends resolve to the request time truncated to the second. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read string $period_start_at Inclusive start instant. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\Money $refunded_money Amount refunded to original payment methods, in currency, based on when the refund succeeded, regardless of when the payment was captured. Excludes amounts returned as gift card value or store credit. Each qualifying part of a split refund counts once. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 */
class AnalyticsOverview extends \Flint\FlintObject
{
    protected const FIELDS = ['currencies', 'currency', 'disputed_money', 'fees_money', 'fees_pending_payments_count', 'gross_volume_money', 'net_volume_money', 'new_customers_count', 'payments_count', 'period_end_at', 'period_start_at', 'refunded_money'];
    protected const TYPES = [
        'disputed_money' => \Flint\Model\SignedMoney::class,
        'fees_money' => \Flint\Model\SignedMoney::class,
        'gross_volume_money' => \Flint\Model\Money::class,
        'net_volume_money' => \Flint\Model\SignedMoney::class,
        'refunded_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
