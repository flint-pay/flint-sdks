<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   order_id?: string, // Optional order ID filter.
 *   fulfillment_id?: string, // Optional fulfillment ID filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   external_system?: string, // Filter by external system identifier.
 *   external_reference_id?: string, // Exact match on the shipment's `external_reference_id`.
 *   query?: string, // Search across shipment ID and external reference ID. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as shp_01.
 *   return_id?: string, // Filter by linked Return ID.
 *   handed_off_after?: string|\DateTimeInterface, // Inclusive lower bound on handed_off_at.
 *   handed_off_before?: string|\DateTimeInterface, // Exclusive upper bound on handed_off_at.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   status?: list<'created'|'packed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'>, // Filter by package-derived shipment status. Values within this filter are combined with OR. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   direction?: list<'outbound'|'return'>, // Filter by shipment direction. Values within this filter are combined with OR. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type DimensionsInput array{
 *   height: int|float, // Distance along this dimension, in the specified unit.
 *   length: int|float, // Distance along this dimension, in the specified unit.
 *   unit: 'millimeter'|'centimeter'|'inch', // Length unit for length, width, and height. Use millimeter, centimeter, or inch.
 *   width: int|float, // Distance along this dimension, in the specified unit.
 * }
 * @phpstan-type CreatePackageItemRequest array{
 *   bundle_component_id?: string|null, // Bundle component to pack, from the order line's bundle_components. Required for every bundle line, including a line with only one component in the fulfillment. Send null for a non-bundle line.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_line_item_id: string, // Order line whose quantity is allocated.
 *   quantity: int, // Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported.
 * }
 * @phpstan-type ReturnShipmentLineItemAllocationRequestInput array{
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_line_item_id: string, // Return line whose quantity is allocated to the shipment or package.
 * }
 * @phpstan-type WeightInput array{
 *   unit: 'gram'|'kilogram'|'ounce'|'pound', // Weight unit. Use gram, kilogram, ounce, or pound.
 *   value: int|float, // Weight measured in the specified unit.
 * }
 * @phpstan-type PackageCreateInputCreated array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging.
 *   carrier?: string, // Carrier that handles the package.
 *   dimensions?: DimensionsInput, // Dimensions of the package.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries.
 *   items?: list<CreatePackageItemRequest>, // Independent package-item collection. Required when status is shipped. Inline creation uses the child-create shape and commits atomically; edit items through the package item routes after creation. Each order line and bundle component pair may appear once. There is no fixed entry limit: to ship a whole fulfillment in one package, list every entry of its line_items at its quantity.
 *   label_url?: string, // HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require external_system for provenance. Flint does not host the label file.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   return_line_items?: list<ReturnShipmentLineItemAllocationRequestInput>, // Required for a package on a return shipment: allocates quantities from the shipment's return_line_items to this parcel. Rejected on outbound shipments.
 *   service_code?: string, // Carrier's code for the shipping service used.
 *   shipped_at?: string|\DateTimeInterface, // Package handoff time. Defaults to request time. Only allowed with status shipped.
 *   status: 'created', // Outbound packages can start as created or shipped. Return packages must start as created, omit items, and include return_line_items. Use mark_shipped after the buyer hands over the return package.
 *   status_reason?: string, // Explanation of the package's status, kept as the package's `status_reason`. At most 500 characters. `null` is the same as omitting the field.
 *   tracking_number?: string, // Carrier tracking number for the package.
 *   tracking_url?: string, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected.
 *   weight?: WeightInput, // Weight of the package.
 * }
 * @phpstan-type PackageCreateInputShipped array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging.
 *   carrier?: string, // Carrier that handles the package.
 *   dimensions?: DimensionsInput, // Dimensions of the package.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries.
 *   items: list<CreatePackageItemRequest>, // Independent package-item collection. Required when status is shipped. Inline creation uses the child-create shape and commits atomically; edit items through the package item routes after creation. Each order line and bundle component pair may appear once. There is no fixed entry limit: to ship a whole fulfillment in one package, list every entry of its line_items at its quantity.
 *   label_url?: string, // HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require external_system for provenance. Flint does not host the label file.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   return_line_items?: list<ReturnShipmentLineItemAllocationRequestInput>, // Required for a package on a return shipment: allocates quantities from the shipment's return_line_items to this parcel. Rejected on outbound shipments.
 *   service_code?: string, // Carrier's code for the shipping service used.
 *   shipped_at?: string|\DateTimeInterface, // Package handoff time. Defaults to request time. Only allowed with status shipped.
 *   status: 'shipped', // Outbound packages can start as created or shipped. Return packages must start as created, omit items, and include return_line_items. Use mark_shipped after the buyer hands over the return package.
 *   status_reason?: string, // Explanation of the package's status, kept as the package's `status_reason` and recorded as the reason on the shipped status change. At most 500 characters. `null` is the same as omitting the field.
 *   tracking_number?: string, // Carrier tracking number for the package.
 *   tracking_url?: string, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected.
 *   weight?: WeightInput, // Weight of the package.
 * }
 * @phpstan-type PackageCreateInput PackageCreateInputCreated|PackageCreateInputShipped
 * @phpstan-type CreateShipmentRequestOutbound array{
 *   direction: 'outbound', // Whether the shipment sends items to the buyer or returns items to the merchant.
 *   expected_fulfillment_version?: int, // Optional version of the fulfillment that owns an outbound shipment. If the version changed, Flint refuses the request before creating any records. Not accepted when direction is return.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries.
 *   fulfillment_id: string, // Shipment fulfillment that owns an outbound shipment. Required when direction is outbound; forbidden when direction is return.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   packages?: list<PackageCreateInput>, // Creates packages atomically with an outbound shipment. Items are optional per package. Created packages are included in the response.
 *   return_id?: string, // Return associated with this shipment, when its direction is return.
 *   return_line_items?: list<ReturnShipmentLineItemAllocationRequestInput>, // Return lines and quantities the shipment carries.
 * }
 * @phpstan-type CreateShipmentRequestReturn array{
 *   direction: 'return', // Whether the shipment sends items to the buyer or returns items to the merchant.
 *   expected_fulfillment_version?: int, // Optional version of the fulfillment that owns an outbound shipment. If the version changed, Flint refuses the request before creating any records. Not accepted when direction is return.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries.
 *   fulfillment_id?: string, // Shipment fulfillment that owns an outbound shipment. Required when direction is outbound; forbidden when direction is return.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   packages?: list<PackageCreateInput>, // Creates packages atomically with an outbound shipment. Items are optional per package. Created packages are included in the response.
 *   return_id: string, // Return associated with this shipment, when its direction is return.
 *   return_line_items: list<ReturnShipmentLineItemAllocationRequestInput>, // Return lines and quantities the shipment carries.
 * }
 * @phpstan-type CreateShipmentRequest CreateShipmentRequestOutbound|CreateShipmentRequestReturn
 * @phpstan-type GetParams array{
 *   expand?: list<'order'|'packages'>, // Include related objects in the response. Supported expansions: order, packages. Expansion requires commerce.orders.read. Limits: at most 10 unique expand paths per request. To-many expansions are capped at 20 related objects per path.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateShipmentRequest array{
 *   expected_version?: int, // Optional resource version last read by the caller.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries. Send null to clear it.
 *   external_system?: string|null, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * }
 * @phpstan-type VoidShipmentRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging.
 *   expected_version?: int, // Optional resource version last read by the caller.
 *   occurred_at?: string|\DateTimeInterface, // Void event timestamp.
 *   reason_message?: string, // Your internal note explaining this action. Not included in buyer emails.
 * }
 */
final class Shipments extends \Flint\Core\Service
{
    /**
     * List shipments
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Shipment>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/shipments', [], $params, null);
    }

    /**
     * Create shipment
     *
     * @param CreateShipmentRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Shipment
    {
        return $this->api->call('POST /v1/shipments', [], $params, $idempotencyKey);
    }

    /**
     * Get shipment
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $shipmentId, #[\SensitiveParameter] array $params = []): \Flint\Model\Shipment
    {
        return $this->api->call('GET /v1/shipments/{shipment_id}', [$shipmentId], $params, null);
    }

    /**
     * Update shipment
     *
     * @param UpdateShipmentRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $shipmentId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Shipment
    {
        return $this->api->call('PATCH /v1/shipments/{shipment_id}', [$shipmentId], $params, $idempotencyKey);
    }

    /**
     * Void shipment
     *
     * @param VoidShipmentRequest $params
     * @throws \Flint\FlintException
     */
    public function void(string $shipmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\VoidShipmentResult
    {
        return $this->api->call('POST /v1/shipments/{shipment_id}/void', [$shipmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
