<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

final class MerchantBillingBalances extends \Flint\Core\Service
{
    /**
     * List merchant billing balances
     *
     * @return \Flint\Page<\Flint\Model\MerchantBillingBalance>
     * @throws \Flint\FlintException
     */
    public function list(): \Flint\Page
    {
        return $this->api->call('GET /v1/merchant-billing-balances', [], null, null);
    }

    /**
     * Get a merchant billing balance
     *
     * @throws \Flint\FlintException
     */
    public function get(string $merchantBillingBalanceId): \Flint\Model\MerchantBillingBalance
    {
        return $this->api->call('GET /v1/merchant-billing-balances/{merchant_billing_balance_id}', [$merchantBillingBalanceId], null, null);
    }
}
