<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type GetOverviewParams array{
 *   period_start_at: string|\DateTimeInterface, // Inclusive period start as an RFC 3339 instant. The period is [period_start_at, period_end_at), at most 400 days, or 32 days for hour granularity.
 *   period_end_at?: string|\DateTimeInterface, // Exclusive period end as an RFC 3339 instant. Omitted or future values resolve to the request time, truncated to the second.
 *   currency?: string, // ISO 4217 currency for every amount and payments_count. Defaults to the merchant's default currency. Customer and subscription counts span currencies. currencies lists the available currencies.
 * }
 * @phpstan-type GetPaymentVolumeTimeseriesParams array{
 *   period_start_at: string|\DateTimeInterface, // Inclusive period start as an RFC 3339 instant. The period is [period_start_at, period_end_at), at most 400 days, or 32 days for hour granularity.
 *   period_end_at?: string|\DateTimeInterface, // Exclusive period end as an RFC 3339 instant. Omitted or future values resolve to the request time, truncated to the second.
 *   currency?: string, // ISO 4217 currency for every amount and payments_count. Defaults to the merchant's default currency. Customer and subscription counts span currencies. currencies lists the available currencies.
 *   granularity?: 'hour'|'day'|'week'|'month', // Bucket size: hour, day (default), week starting Monday, or month. Buckets follow local boundaries, clipped to the period. Repeated hours have two buckets; skipped hours and days have none. Empty buckets are included.
 *   timezone?: string, // IANA timezone for bucket boundaries. Defaults to the merchant's timezone, then UTC.
 * }
 * @phpstan-type ListProductSalesParams array{
 *   period_start_at: string|\DateTimeInterface, // Inclusive period start as an RFC 3339 instant. The period includes the start and excludes the end and can span up to 400 days.
 *   period_end_at?: string|\DateTimeInterface, // Exclusive period end as an RFC 3339 instant. Omitted or future values resolve to the request time, truncated to the second.
 *   currency?: string, // ISO 4217 currency of the completed orders. Defaults to the merchant's default currency.
 *   sort_by?: 'net_sales_money'|'net_quantity', // Largest first. Ties are broken by product_sales_type (product, bundle, custom), then by product_id, bundle_id, or name ascending.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type GetSubscriptionsParams array{
 *   period_start_at: string|\DateTimeInterface, // Inclusive period start as an RFC 3339 instant. The period is [period_start_at, period_end_at), at most 400 days, or 32 days for hour granularity.
 *   period_end_at?: string|\DateTimeInterface, // Exclusive period end as an RFC 3339 instant. Omitted or future values resolve to the request time, truncated to the second.
 *   currency?: string, // ISO 4217 currency for every amount and payments_count. Defaults to the merchant's default currency. Customer and subscription counts span currencies. currencies lists the available currencies.
 * }
 */
final class Analytics extends \Flint\Core\Service
{
    /**
     * Get analytics overview
     *
     * @param GetOverviewParams $params
     * @throws \Flint\FlintException
     */
    public function getOverview(#[\SensitiveParameter] array $params): \Flint\Model\AnalyticsOverview
    {
        return $this->api->call('GET /v1/analytics/overview', [], $params, null);
    }

    /**
     * Get payment volume timeseries
     *
     * @param GetPaymentVolumeTimeseriesParams $params
     * @throws \Flint\FlintException
     */
    public function getPaymentVolumeTimeseries(#[\SensitiveParameter] array $params): \Flint\Model\PaymentVolumeTimeseries
    {
        return $this->api->call('GET /v1/analytics/payment-volume-timeseries', [], $params, null);
    }

    /**
     * List product sales
     *
     * @param ListProductSalesParams $params
     * @return \Flint\Page<\Flint\Model\ProductSales>
     * @throws \Flint\FlintException
     */
    public function listProductSales(#[\SensitiveParameter] array $params): \Flint\Page
    {
        return $this->api->call('GET /v1/analytics/product-sales', [], $params, null);
    }

    /**
     * Get subscription analytics
     *
     * @param GetSubscriptionsParams $params
     * @throws \Flint\FlintException
     */
    public function getSubscriptions(#[\SensitiveParameter] array $params): \Flint\Model\SubscriptionAnalytics
    {
        return $this->api->call('GET /v1/analytics/subscriptions', [], $params, null);
    }
}
