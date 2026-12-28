<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $statement_descriptor Static text shown on buyers' statements for new payments. `null` when the provider default is used. Changing it does not change past payments. Once this setting has been applied, changes made directly in the processor are overwritten by Flint's applied value.
 * @property-read \Flint\Model\StatementDescriptorStatus|null $statement_descriptor_status Stripe's current decision, returned by GET /v1/settings and GET /v1/settings/effective. A successful save does not guarantee Stripe will accept the name.
 */
class PaymentSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['statement_descriptor', 'statement_descriptor_status'];
    protected const TYPES = [
        'statement_descriptor_status' => \Flint\Model\StatementDescriptorStatus::class,
    ] + parent::TYPES;
}
