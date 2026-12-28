<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   shipment_id?: string, // Optional shipment ID filter.
 *   fulfillment_id?: string, // Optional fulfillment ID filter.
 *   order_id?: string, // Optional order ID filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   external_system?: string, // Filter by external system identifier.
 *   external_reference_id?: string, // Exact match on the package's `external_reference_id`.
 *   query?: string, // Search across package ID, external reference ID, and tracking number. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as pkg_01.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   status?: list<'created'|'packed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'>, // Filter by package status. Values within this filter are combined with OR. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   tracking_number?: string, // Byte-sensitive full tracking-number match. Whitespace and commas are literal; combine with carrier to identify a carrier-specific tracking number.
 *   carrier?: string, // Byte-sensitive full carrier match. Whitespace and commas are literal.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type DimensionsInput array{
 *   height: int|float, // Distance along this dimension, in the specified unit.
 *   length: int|float, // Distance along this dimension, in the specified unit.
 *   unit: 'millimeter'|'centimeter'|'inch', // Length unit for length, width, and height. Use millimeter, centimeter, or inch.
 *   width: int|float, // Distance along this dimension, in the specified unit.
 * }
 * @phpstan-type MetadataInput array<string, string>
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
 * @phpstan-type CreatePackageRequestCreated array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging.
 *   carrier?: string, // Carrier that handles the package.
 *   dimensions?: DimensionsInput, // Dimensions of the package.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   expected_fulfillment_version?: int, // Optional version of the owning fulfillment. If the version changed, Flint refuses the request before creating any records.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries.
 *   items?: list<CreatePackageItemRequest>, // Independent package-item collection. Required when status is shipped. Inline creation uses the child-create shape and commits atomically; edit items through the package item routes after creation. Each order line and bundle component pair may appear once. There is no fixed entry limit: to ship a whole fulfillment in one package, list every entry of its line_items at its quantity.
 *   label_url?: string, // HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require external_system for provenance. Flint does not host the label file.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   return_line_items?: list<ReturnShipmentLineItemAllocationRequestInput>, // Required for a package on a return shipment: allocates quantities from the shipment's return_line_items to this parcel. Rejected on outbound shipments.
 *   service_code?: string, // Carrier's code for the shipping service used.
 *   shipment_id: string, // Shipment that owns this package.
 *   shipped_at?: string|\DateTimeInterface, // Package handoff time. Defaults to request time. Only allowed with status shipped.
 *   status: 'created', // Outbound packages can start as created or shipped. Return packages must start as created, omit items, and include return_line_items. Use mark_shipped after the buyer hands over the return package.
 *   status_reason?: string, // Additional explanation of the package's starting status.
 *   tracking_number?: string, // Carrier tracking number for the package.
 *   tracking_url?: string, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected.
 *   weight?: WeightInput, // Weight of the package.
 * }
 * @phpstan-type CreatePackageRequestShipped array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging.
 *   carrier?: string, // Carrier that handles the package.
 *   dimensions?: DimensionsInput, // Dimensions of the package.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   expected_fulfillment_version?: int, // Optional version of the owning fulfillment. If the version changed, Flint refuses the request before creating any records.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries.
 *   items: list<CreatePackageItemRequest>, // Independent package-item collection. Required when status is shipped. Inline creation uses the child-create shape and commits atomically; edit items through the package item routes after creation. Each order line and bundle component pair may appear once. There is no fixed entry limit: to ship a whole fulfillment in one package, list every entry of its line_items at its quantity.
 *   label_url?: string, // HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require external_system for provenance. Flint does not host the label file.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   return_line_items?: list<ReturnShipmentLineItemAllocationRequestInput>, // Required for a package on a return shipment: allocates quantities from the shipment's return_line_items to this parcel. Rejected on outbound shipments.
 *   service_code?: string, // Carrier's code for the shipping service used.
 *   shipment_id: string, // Shipment that owns this package.
 *   shipped_at?: string|\DateTimeInterface, // Package handoff time. Defaults to request time. Only allowed with status shipped.
 *   status: 'shipped', // Outbound packages can start as created or shipped. Return packages must start as created, omit items, and include return_line_items. Use mark_shipped after the buyer hands over the return package.
 *   status_reason?: string, // Additional explanation of the package's starting status.
 *   tracking_number?: string, // Carrier tracking number for the package.
 *   tracking_url?: string, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected.
 *   weight?: WeightInput, // Weight of the package.
 * }
 * @phpstan-type CreatePackageRequest CreatePackageRequestCreated|CreatePackageRequestShipped
 * @phpstan-type GetParams array{
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Expansion requires commerce.orders.read. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdatePackageRequest array{
 *   carrier?: string|null, // Send null to clear it.
 *   dimensions?: DimensionsInput|null, // Dimensions of the package.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   expected_version?: int, // Optional resource version last read by the caller.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries. Send null to clear it.
 *   external_system?: string|null, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries. Send null to clear it.
 *   label_url?: string|null, // HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require external_system for provenance. Flint does not host the label file. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   service_code?: string|null, // Send null to clear it.
 *   status_reason?: string|null, // Send null to clear it.
 *   tracking_number?: string|null, // Send null to clear it.
 *   tracking_url?: string|null, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Send null to clear it.
 *   weight?: WeightInput|null, // Weight of the package.
 * }
 * @phpstan-type ListItemsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type DeleteItemParams array{
 *   expected_version?: int, // Optional item version last read by the caller.
 * }
 * @phpstan-type GetItemParams array{
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Expansion requires commerce.orders.read. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type UpdatePackageItemRequest array{
 *   bundle_component_id?: string|null, // Bundle component to pack on this order line in the fulfillment. Every PATCH of a bundle line requires its component ID, including when the fulfillment has only one component for the line. Send null for a non-bundle line.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 * }
 * @phpstan-type MarkPackageDeliveredRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkPackageDeliveryAttemptedRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkPackageExceptionRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkPackageInTransitRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkPackageOutForDeliveryRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkPackagePackedRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkPackageReturnedRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkPackageShippedRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   carrier?: string, // Carrier handling this package.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 *   service_code?: string, // Carrier service used for this package.
 *   tracking_number?: string, // Carrier tracking number for this package.
 *   tracking_url?: string, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected.
 * }
 * @phpstan-type VoidPackageRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging.
 *   expected_version?: int, // Optional resource version last read by the caller.
 *   occurred_at?: string|\DateTimeInterface, // Void event timestamp.
 *   reason_message?: string, // Your internal note explaining this action. Not included in buyer emails.
 * }
 */
final class Packages extends \Flint\Core\Service
{
    /**
     * List packages
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Package>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/packages', [], $params, null);
    }

    /**
     * Create package
     *
     * @param CreatePackageRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages', [], $params, $idempotencyKey);
    }

    /**
     * Get package
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $packageId, #[\SensitiveParameter] array $params = []): \Flint\Model\Package
    {
        return $this->api->call('GET /v1/packages/{package_id}', [$packageId], $params, null);
    }

    /**
     * Update package
     *
     * @param UpdatePackageRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $packageId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('PATCH /v1/packages/{package_id}', [$packageId], $params, $idempotencyKey);
    }

    /**
     * List package items
     *
     * @param ListItemsParams $params
     * @return \Flint\Page<\Flint\Model\PackageItem>
     * @throws \Flint\FlintException
     */
    public function listItems(string $packageId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/packages/{package_id}/items', [$packageId], $params, null);
    }

    /**
     * Create package item
     *
     * @param CreatePackageItemRequest $params
     * @throws \Flint\FlintException
     */
    public function createItem(string $packageId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PackageItem
    {
        return $this->api->call('POST /v1/packages/{package_id}/items', [$packageId], $params, $idempotencyKey);
    }

    /**
     * Delete package item
     *
     * @param DeleteItemParams $params
     * @throws \Flint\FlintException
     */
    public function deleteItem(string $packageId, string $packageItemId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PackageItem
    {
        return $this->api->call('DELETE /v1/packages/{package_id}/items/{package_item_id}', [$packageId, $packageItemId], $params, $idempotencyKey);
    }

    /**
     * Get package item
     *
     * @param GetItemParams $params
     * @throws \Flint\FlintException
     */
    public function getItem(string $packageId, string $packageItemId, #[\SensitiveParameter] array $params = []): \Flint\Model\PackageItem
    {
        return $this->api->call('GET /v1/packages/{package_id}/items/{package_item_id}', [$packageId, $packageItemId], $params, null);
    }

    /**
     * Update package item
     *
     * @param UpdatePackageItemRequest $params
     * @throws \Flint\FlintException
     */
    public function updateItem(string $packageId, string $packageItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PackageItem
    {
        return $this->api->call('PATCH /v1/packages/{package_id}/items/{package_item_id}', [$packageId, $packageItemId], $params, $idempotencyKey);
    }

    /**
     * Mark package delivered
     *
     * @param MarkPackageDeliveredRequest $params
     * @throws \Flint\FlintException
     */
    public function markDelivered(string $packageId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages/{package_id}/mark-delivered', [$packageId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark package delivery attempted
     *
     * @param MarkPackageDeliveryAttemptedRequest $params
     * @throws \Flint\FlintException
     */
    public function markDeliveryAttempted(string $packageId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages/{package_id}/mark-delivery-attempted', [$packageId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark package exception
     *
     * @param MarkPackageExceptionRequest $params
     * @throws \Flint\FlintException
     */
    public function markException(string $packageId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages/{package_id}/mark-exception', [$packageId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark package in transit
     *
     * @param MarkPackageInTransitRequest $params
     * @throws \Flint\FlintException
     */
    public function markInTransit(string $packageId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages/{package_id}/mark-in-transit', [$packageId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark package out for delivery
     *
     * @param MarkPackageOutForDeliveryRequest $params
     * @throws \Flint\FlintException
     */
    public function markOutForDelivery(string $packageId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages/{package_id}/mark-out-for-delivery', [$packageId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark package packed
     *
     * @param MarkPackagePackedRequest $params
     * @throws \Flint\FlintException
     */
    public function markPacked(string $packageId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages/{package_id}/mark-packed', [$packageId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark package returned
     *
     * @param MarkPackageReturnedRequest $params
     * @throws \Flint\FlintException
     */
    public function markReturned(string $packageId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages/{package_id}/mark-returned', [$packageId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark package shipped
     *
     * @param MarkPackageShippedRequest $params
     * @throws \Flint\FlintException
     */
    public function markShipped(string $packageId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages/{package_id}/mark-shipped', [$packageId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Void package
     *
     * @param VoidPackageRequest $params
     * @throws \Flint\FlintException
     */
    public function void(string $packageId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Package
    {
        return $this->api->call('POST /v1/packages/{package_id}/void', [$packageId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
