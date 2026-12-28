<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   sku?: string, // Filter by whole SKU, ignoring surrounding whitespace, case, and accents.
 *   query?: string, // Search across bundle ID, external reference ID, name, description, SKU, and barcode. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as bun_01.
 *   category_handle?: string, // Filter by category handle.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   sort_by?: 'created_at'|'updated_at'|'name', // Field to sort by. Defaults to created_at; ties are broken by bundle_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   delivery_profile_id?: string, // Filter bundles with at least one component assigned to this delivery profile.
 *   delivery_configuration_status?: list<'configured'|'action_required'|'not_applicable'>, // Filter by aggregated delivery readiness across bundle components. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'modifier_set'>, // Include related objects in the response. Supported expansions: modifier_set. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type CreateBundleComponentInput array{
 *   delivery_profile_id?: string|null, // Delivery profile for this component. Omit it to copy the variant's current profile when the component is saved; later changes to the variant's profile don't follow. On update, omitting it on a retained component replaces any override with the variant's current profile, so resend it to keep it. Send null to leave the component without a profile, which makes a physical component `action_required` and a digital or service component `not_applicable` with no delivery requirement. Digital and service components never use defaults; explicit and inherited profiles must be required/manual with allowed_types exactly [digital] or [service], matching the component product type. Existing order delivery snapshots do not change.
 *   position?: int, // Display order among the bundle's components, starting at zero.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   variant_id: string, // Identifier of the product variant included in the bundle.
 * }
 * @phpstan-type ImageInputSourceURL array{
 *   alt?: string, // Alternative text describing the image for accessibility.
 *   file_id?: string, // The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or file_id.
 *   source_reference?: string, // An opaque reference for this attachment, unique within its gallery. Whitespace and case are preserved.
 *   source_url: string, // A public image URL for Flint to fetch, or an untransformed canonical image.url returned by Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without another fetch. Flint doesn't download a source_url again while the image it produced is still in this field.
 * }
 * @phpstan-type ImageInputFile array{
 *   alt?: string, // Alternative text describing the image for accessibility.
 *   file_id: string, // The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or file_id.
 *   source_reference?: string, // An opaque reference for this attachment, unique within its gallery. Whitespace and case are preserved.
 *   source_url?: string, // A public image URL for Flint to fetch, or an untransformed canonical image.url returned by Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without another fetch. Flint doesn't download a source_url again while the image it produced is still in this field.
 * }
 * @phpstan-type ImageInput ImageInputSourceURL|ImageInputFile
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type CreateBundleRequest array{
 *   barcode?: string, // Barcode assigned to this sellable item.
 *   category_handles?: list<string>, // Relationship set of category handles that must already exist. Each handle has 1 to 100 characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does not require expected_version.
 *   components?: list<CreateBundleComponentInput>, // Variants included in the bundle and their quantities. All must share taxable and line_item_tax_category; an unset category equals only another unset category. Components are compared with the first input component, with a NOT_ALLOWED detail at each differing components[index].variant_id. Required when status is active; send status: inactive to create a draft without components.
 *   description?: string, // Description of the bundle shown to buyers.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   images?: list<ImageInput>, // The complete desired gallery in display order. The first image is primary. Send [] to clear the gallery.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_set_id?: string|null, // Attached modifier set. Send null on update to remove it.
 *   name: string, // Bundle name shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   sku?: string, // Stock keeping unit assigned to this sellable item.
 *   status?: 'active'|'inactive', // Whether the bundle is active or inactive. Defaults to active; an active bundle requires components.
 *   unit_price_money: Money, // Price charged for one unit, in the currency's smallest unit.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional bundle version last read by the caller.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'modifier_set'>, // Include related objects in the response. Supported expansions: modifier_set. Expand the attached modifier set. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type UpdateBundleComponentInput array{
 *   bundle_component_id?: string, // Identifier of an existing component to retain. Omit it to add a new component.
 *   delivery_profile_id?: string|null, // Delivery profile for this component. Omit it to copy the variant's current profile when the component is saved; later changes to the variant's profile don't follow. On update, omitting it on a retained component replaces any override with the variant's current profile, so resend it to keep it. Send null to leave the component without a profile, which makes a physical component `action_required` and a digital or service component `not_applicable` with no delivery requirement. Digital and service components never use defaults; explicit and inherited profiles must be required/manual with allowed_types exactly [digital] or [service], matching the component product type. Existing order delivery snapshots do not change.
 *   position?: int, // Display order among the bundle's components, starting at zero.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   variant_id: string, // Identifier of the product variant included in the bundle.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateBundleRequest array{
 *   barcode?: string|null, // Send null to clear it.
 *   category_handles?: list<string>, // Relationship set of category handles that must already exist. Each handle has 1 to 100 characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does not require expected_version.
 *   components?: list<UpdateBundleComponentInput>, // Replaces all bundle components atomically. Include an existing bundle_component_id to retain a member. Omitted members are removed. All must share taxable and line_item_tax_category; an unset category equals only another unset category. Components are compared with the first input component, with a NOT_ALLOWED detail at each differing components[index].variant_id. Null is not accepted.
 *   description?: string|null, // Send null to clear it.
 *   expected_version?: int, // Resource version last read by the caller. Required when components or images is present.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   images?: list<ImageInput>, // The complete desired gallery in display order. The first image is primary. Send [] to clear the gallery.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   modifier_set_id?: string|null, // Attached modifier set. Send null on update to remove it.
 *   name?: string, // Bundle name shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   sku?: string|null, // Send null to clear it.
 *   status?: 'active'|'inactive', // Whether the bundle is active or inactive. An inactive bundle cannot be sold.
 *   unit_price_money?: Money, // Price charged for one unit, in the currency's smallest unit.
 * }
 * @phpstan-type ListComponentsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   delivery_profile_id?: string, // Filter by assigned delivery profile ID.
 *   delivery_configuration_status?: list<'configured'|'action_required'|'not_applicable'>, // Filter by delivery readiness. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 */
final class Bundles extends \Flint\Core\Service
{
    /**
     * List bundles
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Bundle>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/bundles', [], $params, null);
    }

    /**
     * Create bundle
     *
     * @param CreateBundleRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Bundle
    {
        return $this->api->call('POST /v1/bundles', [], $params, $idempotencyKey);
    }

    /**
     * Retire bundle
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $bundleId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Bundle
    {
        return $this->api->call('DELETE /v1/bundles/{bundle_id}', [$bundleId], $params, $idempotencyKey);
    }

    /**
     * Get bundle
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $bundleId, #[\SensitiveParameter] array $params = []): \Flint\Model\Bundle
    {
        return $this->api->call('GET /v1/bundles/{bundle_id}', [$bundleId], $params, null);
    }

    /**
     * Update bundle
     *
     * @param UpdateBundleRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $bundleId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Bundle
    {
        return $this->api->call('PATCH /v1/bundles/{bundle_id}', [$bundleId], $params, $idempotencyKey);
    }

    /**
     * List bundle components
     *
     * @param ListComponentsParams $params
     * @return \Flint\Page<\Flint\Model\BundleComponent>
     * @throws \Flint\FlintException
     */
    public function listComponents(string $bundleId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/bundles/{bundle_id}/components', [$bundleId], $params, null);
    }
}
