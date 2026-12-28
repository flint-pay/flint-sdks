<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search across delivery_profile_id, name, and external_reference_id. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as dprof_01.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   is_default?: bool, // Filter by whether the profile is the current physical catalog default. Accepts a single true or false value.
 *   resolution_mode?: list<'quote'|'manual'>, // Filter by profile resolution mode. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   include_diagnostics?: bool, // Compute catalog and delivery-configuration diagnostics for every profile returned.
 * }
 * @phpstan-type DeliveryProfileOriginPolicyInputFixedLocation array{
 *   location_id: string, // ID of the Location items leave from. Required for `fixed_location` and not allowed otherwise.
 *   type: 'fixed_location', // Where items under the profile leave from.
 * }
 * @phpstan-type DeliveryProfileOriginPolicyInputInventoryRouting array{
 *   location_id?: string, // ID of the Location items leave from. Required for `fixed_location` and not allowed otherwise.
 *   type: 'inventory_routing', // Where items under the profile leave from.
 * }
 * @phpstan-type DeliveryProfileOriginPolicyInputMethodOrigin array{
 *   location_id?: string, // ID of the Location items leave from. Required for `fixed_location` and not allowed otherwise.
 *   type: 'method_origin', // Where items under the profile leave from.
 * }
 * @phpstan-type DeliveryProfileOriginPolicyInput DeliveryProfileOriginPolicyInputFixedLocation|DeliveryProfileOriginPolicyInputInventoryRouting|DeliveryProfileOriginPolicyInputMethodOrigin
 * @phpstan-type DeliveryProfileConfigurationInputNone array{
 *   allowed_types?: list<'shipment'|'pickup'|'local_delivery'|'digital'|'service'>, // Required as a non-empty unique list when requirement is required. quote accepts shipment, pickup, and local_delivery. manual accepts digital and service.
 *   combination_policy?: 'combine_when_compatible'|'separate_profile'|'separate_line_item'|'fulfill_alone', // Required for quote resolution and forbidden when requirement is none or resolution_mode is manual. Controls which delivery obligations can share a choice group.
 *   origin_policy?: DeliveryProfileOriginPolicyInput, // Required for quote resolution and forbidden for none or manual resolution. fixed_location requires location_id. inventory_routing forbids location_id and applies only to tracked inventory. method_origin forbids location_id.
 *   requirement: 'none', // Whether delivery planning applies. none forbids every other configuration field. required also requires resolution_mode and allowed_types, plus the fields required by that resolution mode.
 *   resolution_mode?: 'quote'|'manual', // Required when requirement is required. quote plans physical delivery and requires origin_policy, combination_policy, and splitting_policy. manual supports digital and service items and forbids physical planning fields.
 *   splitting_policy?: 'whole_line_item'|'quantity_split_allowed', // Required for quote resolution and forbidden when requirement is none or resolution_mode is manual. Controls whether a line item quantity can be split across delivery assignments.
 * }
 * @phpstan-type DeliveryProfileConfigurationInputQuote array{
 *   allowed_types: list<'shipment'|'pickup'|'local_delivery'|'digital'|'service'>, // Required as a non-empty unique list when requirement is required. quote accepts shipment, pickup, and local_delivery. manual accepts digital and service.
 *   combination_policy: 'combine_when_compatible'|'separate_profile'|'separate_line_item'|'fulfill_alone', // Required for quote resolution and forbidden when requirement is none or resolution_mode is manual. Controls which delivery obligations can share a choice group.
 *   origin_policy: DeliveryProfileOriginPolicyInput, // Required for quote resolution and forbidden for none or manual resolution. fixed_location requires location_id. inventory_routing forbids location_id and applies only to tracked inventory. method_origin forbids location_id.
 *   requirement: 'required', // Whether delivery planning applies. none forbids every other configuration field. required also requires resolution_mode and allowed_types, plus the fields required by that resolution mode.
 *   resolution_mode: 'quote', // Required when requirement is required. quote plans physical delivery and requires origin_policy, combination_policy, and splitting_policy. manual supports digital and service items and forbids physical planning fields.
 *   splitting_policy: 'whole_line_item'|'quantity_split_allowed', // Required for quote resolution and forbidden when requirement is none or resolution_mode is manual. Controls whether a line item quantity can be split across delivery assignments.
 * }
 * @phpstan-type DeliveryProfileConfigurationInputManual array{
 *   allowed_types: list<'shipment'|'pickup'|'local_delivery'|'digital'|'service'>, // Required as a non-empty unique list when requirement is required. quote accepts shipment, pickup, and local_delivery. manual accepts digital and service.
 *   combination_policy?: 'combine_when_compatible'|'separate_profile'|'separate_line_item'|'fulfill_alone', // Required for quote resolution and forbidden when requirement is none or resolution_mode is manual. Controls which delivery obligations can share a choice group.
 *   origin_policy?: DeliveryProfileOriginPolicyInput, // Required for quote resolution and forbidden for none or manual resolution. fixed_location requires location_id. inventory_routing forbids location_id and applies only to tracked inventory. method_origin forbids location_id.
 *   requirement: 'required', // Whether delivery planning applies. none forbids every other configuration field. required also requires resolution_mode and allowed_types, plus the fields required by that resolution mode.
 *   resolution_mode: 'manual', // Required when requirement is required. quote plans physical delivery and requires origin_policy, combination_policy, and splitting_policy. manual supports digital and service items and forbids physical planning fields.
 *   splitting_policy?: 'whole_line_item'|'quantity_split_allowed', // Required for quote resolution and forbidden when requirement is none or resolution_mode is manual. Controls whether a line item quantity can be split across delivery assignments.
 * }
 * @phpstan-type DeliveryProfileConfigurationInputRequired DeliveryProfileConfigurationInputQuote|DeliveryProfileConfigurationInputManual
 * @phpstan-type DeliveryProfileConfigurationInput DeliveryProfileConfigurationInputNone|DeliveryProfileConfigurationInputRequired
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateDeliveryProfileRequest array{
 *   configuration: DeliveryProfileConfigurationInput, // The settings that define this resource. Changing them publishes a new revision.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Merchant-facing name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional current resource version. The delete is rejected if the resource changed after this version was read.
 * }
 * @phpstan-type GetParams array{
 *   include_diagnostics?: bool, // Compute catalog and delivery-configuration diagnostics for this profile.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateDeliveryProfileRequest array{
 *   configuration?: DeliveryProfileConfigurationInput, // Replaced as a whole: send every field you want to keep. Send the whole profile configuration; leave configuration out to keep it. requirement none allows no other keys, and quote profiles require origin_policy, combination_policy, and splitting_policy. Null and an empty object are invalid. Publishes a new immutable revision, even when the values are unchanged, and requires expected_version.
 *   expected_version?: int, // Current resource version. Required when the request carries a revision field: configuration. A revision field publishes a new immutable revision even when its value is unchanged. Optional for other fields, which advance version and keep the current revision.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   is_default?: true, // Send true to make this active profile the physical catalog default. Can be combined with other mutable fields in one atomic update. Send expected_version to fence the update against this profile's current version. Sending only is_default true for the current default is a no-op: its version stays unchanged and no events are emitted. False is invalid; make another profile the default instead.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Merchant-facing name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type AssignToUnconfiguredDeliveryProfileRequest array{
 *   expected_version?: int, // Current version of the delivery profile.
 * }
 */
final class DeliveryProfiles extends \Flint\Core\Service
{
    /**
     * List delivery profiles
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\DeliveryProfile>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/delivery-profiles', [], $params, null);
    }

    /**
     * Create delivery profile
     *
     * @param CreateDeliveryProfileRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryProfile
    {
        return $this->api->call('POST /v1/delivery-profiles', [], $params, $idempotencyKey);
    }

    /**
     * Delete delivery profile
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $deliveryProfileId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\DeliveryProfile
    {
        return $this->api->call('DELETE /v1/delivery-profiles/{delivery_profile_id}', [$deliveryProfileId], $params, $idempotencyKey);
    }

    /**
     * Get delivery profile
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $deliveryProfileId, #[\SensitiveParameter] array $params = []): \Flint\Model\DeliveryProfile
    {
        return $this->api->call('GET /v1/delivery-profiles/{delivery_profile_id}', [$deliveryProfileId], $params, null);
    }

    /**
     * Update delivery profile
     *
     * @param UpdateDeliveryProfileRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $deliveryProfileId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryProfile
    {
        return $this->api->call('PATCH /v1/delivery-profiles/{delivery_profile_id}', [$deliveryProfileId], $params, $idempotencyKey);
    }

    /**
     * Assign unconfigured catalog entries
     *
     * @param AssignToUnconfiguredDeliveryProfileRequest $params
     * @throws \Flint\FlintException
     */
    public function assignToUnconfigured(string $deliveryProfileId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\DeliveryProfileAssignment
    {
        return $this->api->call('POST /v1/delivery-profiles/{delivery_profile_id}/assign-to-unconfigured', [$deliveryProfileId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
