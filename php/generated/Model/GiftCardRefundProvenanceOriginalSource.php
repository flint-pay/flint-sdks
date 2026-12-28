<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'external_payment'|'flint_payment'|'flint_manual_payment'|'import'|'adjustment'|'store_credit'|string|null $funding_source_type
 */
class GiftCardRefundProvenanceOriginalSource extends \Flint\FlintObject
{
    protected const FIELDS = ['funding_source_type'];
}
