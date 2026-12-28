<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $country Two-letter ISO 3166-1 alpha-2 country code.
 * @property-read string|null $document_tax_id Server-generated identity of an existing entry. Omit when adding an entry.
 * @property-read string $identifier_type Provider-independent identifier type, for example vat, gst, or ein. This is an open vocabulary.
 * @property-read string|null $region State or province of the country, when the ID applies to one region only. Omitted for IDs that apply to the whole country.
 * @property-read string $value Full identifier printed on documents. Not verified by Flint.
 */
class DocumentTaxID extends \Flint\FlintObject
{
    protected const FIELDS = ['country', 'document_tax_id', 'identifier_type', 'region', 'value'];
}
