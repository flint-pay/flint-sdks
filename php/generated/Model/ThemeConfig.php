<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $accent_color Accent color of the checkout, such as #1A73E8.
 * @property-read string|null $primary_color Primary color of the checkout, such as #1A73E8.
 * @property-read string|null $title Title shown in place of the merchant’s business name. Use one line without line breaks, tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike spellings.
 */
class ThemeConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['accent_color', 'primary_color', 'title'];
}
