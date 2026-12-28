<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $footer_text Merchant-provided plain text on payment receipt emails and PDFs. Null when no text is set.
 */
class ReceiptSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['footer_text'];
}
