<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $code Stable code for this failure, as an error response would carry it.
 * @property-read list<\Flint\Model\ErrorDetail>|null $details Individual failures behind this error, as an error response would list them. Omitted when there are none.
 * @property-read string $message What is wrong with the proposed subscription.
 * @property-read string|null $param Request field the failure applies to, as a path in the preview request, such as `subscription.terms.billing_interval`. Omitted when the failure isn't tied to one field.
 */
class SubscriptionPreviewError extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'details', 'message', 'param'];
    protected const TYPES = [
        'details' => [\Flint\Model\ErrorDetail::class],
    ] + parent::TYPES;
}
