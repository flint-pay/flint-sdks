<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\MerchantAccountSessionStripeCollectionOptions|null $collection_options Collection instructions for a policy-aware component. Omitted for other components. Map future_requirements to futureRequirements when calling setCollectionOptions.
 * @property-read 'account_onboarding'|'account_management'|'payouts'|'balances'|'documents'|'notification_banner'|'payments'|string $component Stripe component name authorized by this session. tax_documents uses the Stripe name documents. Convert underscores to hyphens when calling Connect.create.
 */
class MerchantAccountSessionStripeComponent extends \Flint\FlintObject
{
    protected const FIELDS = ['collection_options', 'component'];
    protected const TYPES = [
        'collection_options' => \Flint\Model\MerchantAccountSessionStripeCollectionOptions::class,
    ] + parent::TYPES;
}
