<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'textarea'|string $custom_field_type
 * @property-read string $key The field's `key` when checkout started.
 * @property-read string $label The question the buyer saw: the field's `label` when checkout started.
 * @property-read string|null $payment_link_custom_field_id Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed.
 * @property-read string $value The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible.
 */
class CustomFieldAnswerTextarea extends \Flint\FlintObject
{
    protected const FIELDS = ['custom_field_type', 'key', 'label', 'payment_link_custom_field_id', 'value'];
}
