<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'checkbox'|string $custom_field_type
 * @property-read string $key The field's `key` when checkout started.
 * @property-read string $label The question the buyer saw: the field's `label` when checkout started.
 * @property-read string|null $payment_link_custom_field_id Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed.
 * @property-read bool $value `true` when the buyer checked the box, `false` when they left an optional box unchecked.
 */
class CustomFieldAnswerCheckbox extends \Flint\FlintObject
{
    protected const FIELDS = ['custom_field_type', 'key', 'label', 'payment_link_custom_field_id', 'value'];
}
