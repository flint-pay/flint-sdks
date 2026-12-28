<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $approved_at When the merchant approved receiving split funds. Authorizing again with the same seller terms keeps it; approving other seller terms, or approving again after the approval ended, sets a new one.
 * @property-read string $seller_terms_url The seller terms the merchant approved: the app's seller_terms_url when the merchant authorized it. Changing the app's seller_terms_url doesn't change it.
 */
class PartnerEnvironmentGrantPaymentSplits extends \Flint\FlintObject
{
    protected const FIELDS = ['approved_at', 'seller_terms_url'];

    /** @return array{approved_at: string, seller_terms_url: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
