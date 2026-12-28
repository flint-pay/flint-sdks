<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Expansion requires commerce.orders.read. Limits: at most 10 unique expand paths per request.
 *   order_id?: string, // Filter by order ID.
 *   customer_id?: string, // Exact match on customer_id.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   query?: string, // Search across fulfillment_id and external_reference_id. Also matches an exact order number. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as ful_01.
 *   status?: list<'pending'|'on_hold'|'in_progress'|'ready'|'completed'|'canceled'|'failed'|'scheduled'|'accepted'|'preparing'|'picked'|'packed'|'dispatched'|'no_show'>, // Filter by exact fulfillment status. Values within this filter are ORed; combined with other filters using AND. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   type?: list<'shipment'|'pickup'|'local_delivery'|'digital'|'service'|'handover'>, // Filter by fulfillment type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   location_id?: string, // Filter by assigned Location ID.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   sort_by?: 'created_at'|'scheduled_start_at'|'terminal_at'|'due_at', // Field to sort by. Defaults to created_at; ties are broken by fulfillment_id. due_at compares scheduled_start_at, the booked service start or pickup, delivery, or shipment window start, with nulls last ascending and first descending. scheduled_start_at and terminal_at put nulls first ascending and last descending. Ties use fulfillment_id in the same direction.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 * }
 * @phpstan-type CreateDigitalFulfillmentDetails array{
 *   delivery_url?: string, // Absolute HTTPS URL where the recipient can access the delivered digital goods. Use at most 2048 characters without credentials or whitespace.
 * }
 * @phpstan-type FulfillmentLineItemInput array{
 *   bundle_component_id?: string|null, // Bundle component to fulfill, from the order line's bundle_components. Omit or send `null` when the line isn't a bundle component. A bundle line requires its component ID.
 *   order_line_item_id: string, // Order line whose quantity is allocated.
 *   quantity: int, // Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported.
 * }
 * @phpstan-type CreateDeliveryFulfillmentDetails array{
 *   carrier?: string, // Carrier or courier handling the local delivery.
 *   courier_pickup_at?: string|\DateTimeInterface, // Time at which the courier collected the order.
 *   courier_pickup_window_duration_seconds?: int, // Width of the promised courier pickup window, from 0 to 86400 seconds.
 *   courier_provider_name?: string, // Delivery network or merchant fleet provider handling the job.
 *   courier_support_phone?: string, // Buyer-safe support number for the courier or merchant fleet.
 *   delivery_due_at?: string|\DateTimeInterface, // Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up.
 *   dispatched_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   dropoff_notes?: string, // Driver-facing notes for the final handoff.
 *   external_delivery_id?: string, // Stable delivery job ID owned by the courier or merchant dispatch system.
 *   instructions?: string, // Instructions for the delivery, such as where to leave the items.
 *   no_contact?: bool, // Whether the buyer requested a no-contact handoff.
 *   prep_time_duration_seconds?: int, // Expected preparation time before courier pickup, from 0 to 86400 seconds.
 *   ready_at?: string|\DateTimeInterface, // Time at which the order became ready for courier pickup.
 *   service_area_id?: string, // Your ID for the service area this delivery covers. Only merchant credentials can read it back.
 *   timezone?: string, // Uses an IANA time zone name.
 *   tracking_url?: string, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected.
 *   window_end_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   window_start_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type CreatePickupFulfillmentDetails array{
 *   address?: AddressInput, // Address where the buyer collects the order.
 *   curbside_instructions?: string, // Instructions specific to curbside handoff.
 *   customer_arrived_at?: string|\DateTimeInterface, // Buyer-reported arrival time for curbside or counter pickup.
 *   instructions?: string, // Pickup instructions for the buyer, such as where to go on arrival.
 *   location_name?: string, // Name of the store or place where the buyer collects the order.
 *   pickup_due_at?: string|\DateTimeInterface, // Time by which the buyer should collect the order. Passing it does not change status or emit an event automatically; the merchant decides how to follow up.
 *   pickup_window_duration_seconds?: int, // Width of the promised pickup window, from 0 to 86400 seconds.
 *   prep_time_duration_seconds?: int, // Expected preparation time for restaurant and made-to-order pickup, from 0 to 86400 seconds.
 *   ready_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   timezone?: string, // Uses an IANA time zone name.
 *   vehicle_description?: string, // Buyer vehicle description used for curbside handoff.
 *   window_end_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   window_start_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 * }
 * @phpstan-type FulfillmentRecipientInput array{
 *   address?: AddressInput, // Postal address where the recipient receives the items.
 *   email?: string, // Recipient's contact email address.
 *   instructions?: string, // Instructions for handling the recipient's order. For a pickup that checkout creates, this is the note the buyer left for the store, such as the car to look for.
 *   name?: string, // Recipient's name for delivery or pickup. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   phone?: string, // Recipient's contact phone number.
 * }
 * @phpstan-type CreateServiceFulfillmentDetails array{
 *   notes?: string, // Additional instructions or notes for performing the service.
 *   scheduled_end_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   scheduled_start_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   timezone?: string, // Uses an IANA time zone name.
 * }
 * @phpstan-type DimensionsInput array{
 *   height: int|float, // Distance along this dimension, in the specified unit.
 *   length: int|float, // Distance along this dimension, in the specified unit.
 *   unit: 'millimeter'|'centimeter'|'inch', // Length unit for length, width, and height. Use millimeter, centimeter, or inch.
 *   width: int|float, // Distance along this dimension, in the specified unit.
 * }
 * @phpstan-type WeightInput array{
 *   unit: 'gram'|'kilogram'|'ounce'|'pound', // Weight unit. Use gram, kilogram, ounce, or pound.
 *   value: int|float, // Weight measured in the specified unit.
 * }
 * @phpstan-type SinglePackageCreateInputCreated array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging.
 *   carrier?: string, // Carrier that handles the package.
 *   dimensions?: DimensionsInput, // Dimensions of the package.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries.
 *   label_url?: string, // HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require external_system for provenance. Flint does not host the label file.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   service_code?: string, // Carrier's code for the shipping service used.
 *   shipped_at?: string|\DateTimeInterface, // Package handoff time. Defaults to request time. Only allowed with status shipped.
 *   status: 'created', // Outbound packages can start as created or shipped. Return packages must start as created, omit items, and include return_line_items. Use mark_shipped after the buyer hands over the return package.
 *   status_reason?: string, // Explanation of the package's status, kept as the package's `status_reason`. At most 500 characters. `null` is the same as omitting the field.
 *   tracking_number?: string, // Carrier tracking number for the package.
 *   tracking_url?: string, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected.
 *   weight?: WeightInput, // Weight of the package.
 * }
 * @phpstan-type SinglePackageCreateInputShipped array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging.
 *   carrier?: string, // Carrier that handles the package.
 *   dimensions?: DimensionsInput, // Dimensions of the package.
 *   expected_delivery_at?: string|\DateTimeInterface|null, // When the carrier or merchant expects this package to arrive. Past dates are allowed. Send null to clear it; omit to leave it unchanged on updates and transitions.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries.
 *   label_url?: string, // HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require external_system for provenance. Flint does not host the label file.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   service_code?: string, // Carrier's code for the shipping service used.
 *   shipped_at?: string|\DateTimeInterface, // Package handoff time. Defaults to request time. Only allowed with status shipped.
 *   status: 'shipped', // Outbound packages can start as created or shipped. Return packages must start as created, omit items, and include return_line_items. Use mark_shipped after the buyer hands over the return package.
 *   status_reason?: string, // Explanation of the package's status, kept as the package's `status_reason` and recorded as the reason on the shipped status change. At most 500 characters. `null` is the same as omitting the field.
 *   tracking_number?: string, // Carrier tracking number for the package.
 *   tracking_url?: string, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected.
 *   weight?: WeightInput, // Weight of the package.
 * }
 * @phpstan-type SinglePackageCreateInput SinglePackageCreateInputCreated|SinglePackageCreateInputShipped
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
 * @phpstan-type FulfillmentSinglePackageInput array{
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that `external_reference_id` belongs to.
 *   metadata?: MetadataInput, // Caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 *   package: SinglePackageCreateInput, // The one package that holds every submitted line quantity.
 *   packages?: list<PackageCreateInput>, // Packages for an itemized shipment, from 1 to 20, each listing the items it holds.
 *   packaging: 'single_package', // How the shipment's packages are described.
 * }
 * @phpstan-type FulfillmentItemizedPackagesInput array{
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 *   external_system?: string, // Name of the external system that `external_reference_id` belongs to.
 *   metadata?: MetadataInput, // Caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 *   package?: SinglePackageCreateInput, // The one package that holds every submitted line quantity.
 *   packages: list<PackageCreateInput>, // Packages for an itemized shipment, from 1 to 20, each listing the items it holds.
 *   packaging: 'itemized', // How the shipment's packages are described.
 * }
 * @phpstan-type FulfillmentPackagingInput FulfillmentSinglePackageInput|FulfillmentItemizedPackagesInput
 * @phpstan-type CreateFulfillmentRequestShipment array{
 *   customer_id?: string, // Customer receiving this fulfillment, when one is set.
 *   device_id?: string, // Device used for this fulfillment. It must be active. When location_id is also set, the device must belong to that Location.
 *   digital_details?: CreateDigitalFulfillmentDetails, // Details of a `digital` fulfillment, such as the download link.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   line_items: list<FulfillmentLineItemInput>, // Order line items, with the quantity of each, that this fulfillment covers.
 *   local_delivery_details?: CreateDeliveryFulfillmentDetails, // Details of a `local_delivery` fulfillment, such as the courier's tracking link.
 *   location_id?: string, // Merchant location responsible for this fulfillment.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id: string, // Order whose quantities this fulfillment delivers.
 *   pickup_details?: CreatePickupFulfillmentDetails, // Details of a `pickup` fulfillment.
 *   recipient?: FulfillmentRecipientInput, // Who receives the fulfillment.
 *   service_details?: CreateServiceFulfillmentDetails, // Details of a `service` fulfillment.
 *   shipment?: FulfillmentPackagingInput, // Creates an outbound shipment and packages atomically with a shipment fulfillment. single_package assigns every submitted line quantity to package; itemized requires explicit items in each of 1 to 20 packages. Set a package's status to shipped to report handoff in the same call.
 *   type: 'shipment', // The kind of fulfillment.
 * }
 * @phpstan-type CreateFulfillmentRequestPickup array{
 *   customer_id?: string, // Customer receiving this fulfillment, when one is set.
 *   device_id?: string, // Device used for this fulfillment. It must be active. When location_id is also set, the device must belong to that Location.
 *   digital_details?: CreateDigitalFulfillmentDetails, // Details of a `digital` fulfillment, such as the download link.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   line_items: list<FulfillmentLineItemInput>, // Order line items, with the quantity of each, that this fulfillment covers.
 *   local_delivery_details?: CreateDeliveryFulfillmentDetails, // Details of a `local_delivery` fulfillment, such as the courier's tracking link.
 *   location_id?: string, // Merchant location responsible for this fulfillment.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id: string, // Order whose quantities this fulfillment delivers.
 *   pickup_details?: CreatePickupFulfillmentDetails, // Details of a `pickup` fulfillment.
 *   recipient?: FulfillmentRecipientInput, // Who receives the fulfillment.
 *   service_details?: CreateServiceFulfillmentDetails, // Details of a `service` fulfillment.
 *   shipment?: FulfillmentPackagingInput, // Creates an outbound shipment and packages atomically with a shipment fulfillment. single_package assigns every submitted line quantity to package; itemized requires explicit items in each of 1 to 20 packages. Set a package's status to shipped to report handoff in the same call.
 *   type: 'pickup', // The kind of fulfillment.
 * }
 * @phpstan-type CreateFulfillmentRequestLocalDelivery array{
 *   customer_id?: string, // Customer receiving this fulfillment, when one is set.
 *   device_id?: string, // Device used for this fulfillment. It must be active. When location_id is also set, the device must belong to that Location.
 *   digital_details?: CreateDigitalFulfillmentDetails, // Details of a `digital` fulfillment, such as the download link.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   line_items: list<FulfillmentLineItemInput>, // Order line items, with the quantity of each, that this fulfillment covers.
 *   local_delivery_details?: CreateDeliveryFulfillmentDetails, // Details of a `local_delivery` fulfillment, such as the courier's tracking link.
 *   location_id?: string, // Merchant location responsible for this fulfillment.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id: string, // Order whose quantities this fulfillment delivers.
 *   pickup_details?: CreatePickupFulfillmentDetails, // Details of a `pickup` fulfillment.
 *   recipient?: FulfillmentRecipientInput, // Who receives the fulfillment.
 *   service_details?: CreateServiceFulfillmentDetails, // Details of a `service` fulfillment.
 *   shipment?: FulfillmentPackagingInput, // Creates an outbound shipment and packages atomically with a shipment fulfillment. single_package assigns every submitted line quantity to package; itemized requires explicit items in each of 1 to 20 packages. Set a package's status to shipped to report handoff in the same call.
 *   type: 'local_delivery', // The kind of fulfillment.
 * }
 * @phpstan-type CreateFulfillmentRequestDigital array{
 *   customer_id?: string, // Customer receiving this fulfillment, when one is set.
 *   device_id?: string, // Device used for this fulfillment. It must be active. When location_id is also set, the device must belong to that Location.
 *   digital_details?: CreateDigitalFulfillmentDetails, // Details of a `digital` fulfillment, such as the download link.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   line_items: list<FulfillmentLineItemInput>, // Order line items, with the quantity of each, that this fulfillment covers.
 *   local_delivery_details?: CreateDeliveryFulfillmentDetails, // Details of a `local_delivery` fulfillment, such as the courier's tracking link.
 *   location_id?: string, // Merchant location responsible for this fulfillment.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id: string, // Order whose quantities this fulfillment delivers.
 *   pickup_details?: CreatePickupFulfillmentDetails, // Details of a `pickup` fulfillment.
 *   recipient?: FulfillmentRecipientInput, // Who receives the fulfillment.
 *   service_details?: CreateServiceFulfillmentDetails, // Details of a `service` fulfillment.
 *   shipment?: FulfillmentPackagingInput, // Creates an outbound shipment and packages atomically with a shipment fulfillment. single_package assigns every submitted line quantity to package; itemized requires explicit items in each of 1 to 20 packages. Set a package's status to shipped to report handoff in the same call.
 *   type: 'digital', // The kind of fulfillment.
 * }
 * @phpstan-type CreateFulfillmentRequestService array{
 *   customer_id?: string, // Customer receiving this fulfillment, when one is set.
 *   device_id?: string, // Device used for this fulfillment. It must be active. When location_id is also set, the device must belong to that Location.
 *   digital_details?: CreateDigitalFulfillmentDetails, // Details of a `digital` fulfillment, such as the download link.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   line_items: list<FulfillmentLineItemInput>, // Order line items, with the quantity of each, that this fulfillment covers.
 *   local_delivery_details?: CreateDeliveryFulfillmentDetails, // Details of a `local_delivery` fulfillment, such as the courier's tracking link.
 *   location_id?: string, // Merchant location responsible for this fulfillment.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id: string, // Order whose quantities this fulfillment delivers.
 *   pickup_details?: CreatePickupFulfillmentDetails, // Details of a `pickup` fulfillment.
 *   recipient?: FulfillmentRecipientInput, // Who receives the fulfillment.
 *   service_details?: CreateServiceFulfillmentDetails, // Details of a `service` fulfillment.
 *   shipment?: FulfillmentPackagingInput, // Creates an outbound shipment and packages atomically with a shipment fulfillment. single_package assigns every submitted line quantity to package; itemized requires explicit items in each of 1 to 20 packages. Set a package's status to shipped to report handoff in the same call.
 *   type: 'service', // The kind of fulfillment.
 * }
 * @phpstan-type CreateFulfillmentRequest CreateFulfillmentRequestShipment|CreateFulfillmentRequestPickup|CreateFulfillmentRequestLocalDelivery|CreateFulfillmentRequestDigital|CreateFulfillmentRequestService
 * @phpstan-type GetParams array{
 *   expand?: list<'order'|'packages'|'shipments'>, // Include related objects in the response. Supported expansions: order, packages, shipments. Expansion requires commerce.orders.read. Limits: at most 10 unique expand paths per request. To-many expansions are capped at 20 related objects per path.
 * }
 * @phpstan-type UpdateDigitalFulfillmentDetails array{
 *   delivered_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   delivery_url?: string|null, // Absolute HTTPS URL where the recipient can access the delivered digital goods. Use at most 2048 characters without credentials or whitespace. Send null to clear it.
 * }
 * @phpstan-type UpdateDeliveryFulfillmentDetails array{
 *   carrier?: string|null, // Send null to clear it.
 *   courier_pickup_at?: string|\DateTimeInterface|null, // Time at which the courier collected the order. Send null to clear it.
 *   courier_pickup_window_duration_seconds?: int|null, // Width of the promised courier pickup window, from 0 to 86400 seconds.
 *   courier_provider_name?: string|null, // Delivery network or merchant fleet provider handling the job. Send null to clear it.
 *   courier_support_phone?: string|null, // Buyer-safe support number for the courier or merchant fleet. Send null to clear it.
 *   delivered_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   delivery_due_at?: string|\DateTimeInterface|null, // Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. Send null to clear it.
 *   dispatched_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   dropoff_notes?: string|null, // Driver-facing notes for the final handoff. Send null to clear it.
 *   external_delivery_id?: string|null, // Stable delivery job ID owned by the courier or merchant dispatch system. Send null to clear it.
 *   instructions?: string|null, // Send null to clear it.
 *   no_contact?: bool|null, // Whether the buyer requested a no-contact handoff.
 *   prep_time_duration_seconds?: int|null, // Expected preparation time before courier pickup, from 0 to 86400 seconds.
 *   ready_at?: string|\DateTimeInterface|null, // Time at which the order became ready for courier pickup. Send null to clear it.
 *   service_area_id?: string|null, // Send null to clear it.
 *   timezone?: string, // Uses an IANA time zone name.
 *   tracking_url?: string|null, // Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Send null to clear it.
 *   window_end_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   window_start_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdatePickupFulfillmentDetails array{
 *   address?: AddressInput|null, // Address where the buyer collects the order.
 *   curbside_instructions?: string|null, // Instructions specific to curbside handoff. Send null to clear it.
 *   customer_arrived_at?: string|\DateTimeInterface|null, // Buyer-reported arrival time for curbside or counter pickup. Send null to clear it.
 *   instructions?: string|null, // Pickup instructions for the buyer, such as where to go on arrival. Send null to clear it.
 *   location_name?: string|null, // Name of the store or place where the buyer collects the order. Send null to clear it.
 *   picked_up_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   pickup_due_at?: string|\DateTimeInterface|null, // Time by which the buyer should collect the order. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. Send null to clear it.
 *   pickup_window_duration_seconds?: int|null, // Width of the promised pickup window, from 0 to 86400 seconds.
 *   prep_time_duration_seconds?: int|null, // Expected preparation time for restaurant and made-to-order pickup, from 0 to 86400 seconds.
 *   ready_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   timezone?: string, // Uses an IANA time zone name.
 *   vehicle_description?: string|null, // Buyer vehicle description used for curbside handoff. Send null to clear it.
 *   window_end_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   window_start_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 * }
 * @phpstan-type UpdateServiceFulfillmentDetails array{
 *   completed_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   notes?: string|null, // Send null to clear it.
 *   scheduled_end_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   scheduled_start_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   timezone?: string, // Uses an IANA time zone name.
 * }
 * @phpstan-type UpdateFulfillmentRequest array{
 *   completed_at?: string|\DateTimeInterface|null, // Completion evidence timestamp. Use only to correct completion evidence on an already completed fulfillment; complete pending fulfillments with POST /v1/fulfillments/{fulfillment_id}/complete. Send null to clear it.
 *   customer_id?: string|null, // Send null to clear it.
 *   device_id?: string|null, // Device used for this fulfillment. It must be active. When location_id is also set, the device must belong to that Location. Send null to clear it.
 *   digital_details?: UpdateDigitalFulfillmentDetails|null, // Details of a `digital` fulfillment, such as the download link.
 *   expected_version?: int, // Optional resource version last read by the caller.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   local_delivery_details?: UpdateDeliveryFulfillmentDetails|null, // Details of a `local_delivery` fulfillment, such as the courier's tracking link.
 *   location_id?: string|null, // Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   pickup_details?: UpdatePickupFulfillmentDetails|null, // Details of a `pickup` fulfillment.
 *   recipient?: FulfillmentRecipientInput|null, // Who receives the fulfillment.
 *   service_details?: UpdateServiceFulfillmentDetails|null, // Details of a `service` fulfillment.
 * }
 * @phpstan-type AcceptFulfillmentRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type CancelFulfillmentRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type CompleteFulfillmentRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type DispatchFulfillmentRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type FailFulfillmentRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 *   release_quantity: bool, // Whether the failed fulfillment releases its quantities for another fulfillment. false keeps the quantities assigned and writes off any stock still committed to them.
 * }
 * @phpstan-type HoldFulfillmentRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason: 'inventory_issue'|'address_issue'|'customer_request'|'provider_issue'|'scheduling_issue'|'fraud_review'|'other', // Why fulfillment work is paused or the service appointment was missed.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkFulfillmentNoShowRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason: 'customer_no_show'|'provider_no_show'|'location_unavailable'|'scheduling_error'|'other', // Why fulfillment work is paused or the service appointment was missed.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkFulfillmentPackedRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkFulfillmentPickedRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkFulfillmentPreparingRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type MarkFulfillmentReadyRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type ReleaseFulfillmentHoldRequest array{
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 * @phpstan-type ScheduleFulfillmentRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 *   scheduled_end_at: string|\DateTimeInterface, // End of the service appointment window, after scheduled_start_at, as an RFC 3339 timestamp.
 *   scheduled_start_at: string|\DateTimeInterface, // Start of the service appointment window, as an RFC 3339 timestamp.
 *   timezone?: string, // IANA timezone of the service appointment. Required if the fulfillment has no stored timezone.
 * }
 * @phpstan-type StartFulfillmentRequest array{
 *   buyer_notification_behavior?: 'send'|'suppress', // Whether to send or suppress the buyer notification for this action.
 *   expected_version?: int, // Resource version the caller last read.
 *   occurred_at?: string|\DateTimeInterface, // When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.
 *   reason_message?: string, // Your internal note explaining this transition. Not included in buyer emails.
 * }
 */
final class Fulfillments extends \Flint\Core\Service
{
    /**
     * List fulfillments
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Fulfillment>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/fulfillments', [], $params, null);
    }

    /**
     * Create fulfillment
     *
     * @param CreateFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments', [], $params, $idempotencyKey);
    }

    /**
     * Get fulfillment
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $fulfillmentId, #[\SensitiveParameter] array $params = []): \Flint\Model\Fulfillment
    {
        return $this->api->call('GET /v1/fulfillments/{fulfillment_id}', [$fulfillmentId], $params, null);
    }

    /**
     * Update fulfillment
     *
     * @param UpdateFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $fulfillmentId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('PATCH /v1/fulfillments/{fulfillment_id}', [$fulfillmentId], $params, $idempotencyKey);
    }

    /**
     * Accept fulfillment
     *
     * @param AcceptFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function accept(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/accept', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Cancel fulfillment
     *
     * @param CancelFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/cancel', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Complete fulfillment
     *
     * @param CompleteFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function complete(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/complete', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Dispatch fulfillment
     *
     * @param DispatchFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function dispatch(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/dispatch', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Fail fulfillment
     *
     * @param FailFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function fail(string $fulfillmentId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/fail', [$fulfillmentId], $params, $idempotencyKey);
    }

    /**
     * Hold fulfillment
     *
     * @param HoldFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function hold(string $fulfillmentId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/hold', [$fulfillmentId], $params, $idempotencyKey);
    }

    /**
     * Mark fulfillment no show
     *
     * @param MarkFulfillmentNoShowRequest $params
     * @throws \Flint\FlintException
     */
    public function markNoShow(string $fulfillmentId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/mark-no-show', [$fulfillmentId], $params, $idempotencyKey);
    }

    /**
     * Mark fulfillment packed
     *
     * @param MarkFulfillmentPackedRequest $params
     * @throws \Flint\FlintException
     */
    public function markPacked(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/mark-packed', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark fulfillment picked
     *
     * @param MarkFulfillmentPickedRequest $params
     * @throws \Flint\FlintException
     */
    public function markPicked(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/mark-picked', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark fulfillment preparing
     *
     * @param MarkFulfillmentPreparingRequest $params
     * @throws \Flint\FlintException
     */
    public function markPreparing(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/mark-preparing', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark fulfillment ready
     *
     * @param MarkFulfillmentReadyRequest $params
     * @throws \Flint\FlintException
     */
    public function markReady(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/mark-ready', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Release fulfillment hold
     *
     * @param ReleaseFulfillmentHoldRequest $params
     * @throws \Flint\FlintException
     */
    public function releaseHold(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/release-hold', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Schedule fulfillment
     *
     * @param ScheduleFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function schedule(string $fulfillmentId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/schedule', [$fulfillmentId], $params, $idempotencyKey);
    }

    /**
     * Start fulfillment
     *
     * @param StartFulfillmentRequest $params
     * @throws \Flint\FlintException
     */
    public function start(string $fulfillmentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Fulfillment
    {
        return $this->api->call('POST /v1/fulfillments/{fulfillment_id}/start', [$fulfillmentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
