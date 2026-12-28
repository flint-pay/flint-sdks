<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $active_payment_intent_id The payment intent presented on the reader now. Omitted while the reader is idle. It follows the payment, so it doesn't advance the reader's `version` or send a reader event.
 * @property-read \Flint\Model\ReaderConnectivity|null $connectivity Smart readers only, and omitted once the reader is archived. Observed reader state: it changes without a write, doesn't advance `version`, and sends no event. Don't gate a sale on it: Flint checks the reader itself before it sends a payment.
 * @property-read string $created_at When the reader was registered.
 * @property-read string|null $device_id The register, kiosk or phone the reader takes payments for; on a Tap to Pay reader, the phone it runs on. Omitted when none is set.
 * @property-read bool $is_simulated `true` for a sandbox simulated reader, registered with `registration_code: simulated-s700`.
 * @property-read string $location_id The location the reader is at. Set at registration and never changed: to move a reader, archive it and register it again.
 * @property-read array<string, string> $metadata Your key-value pairs for the reader.
 * @property-read 'stripe_reader_s700'|'stripe_reader_s710'|'other'|string|null $model The smart reader's model, read from the reader at registration. Smart readers only.
 * @property-read string $name Your label for the reader.
 * @property-read string $reader_id Unique identifier for the reader.
 * @property-read string|null $serial_number The smart reader's serial number, read from the reader at registration. Smart readers only.
 * @property-read 'active'|'archived'|string $status Whether the reader can take payments.
 * @property-read 'smart_reader'|'tap_to_pay'|string $type What kind of reader it is. A smart reader is driven from your server; a Tap to Pay reader is a phone driven by the Stripe Terminal SDK in your app.
 * @property-read string $updated_at When the reader last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class Reader extends \Flint\FlintObject
{
    protected const FIELDS = ['active_payment_intent_id', 'connectivity', 'created_at', 'device_id', 'is_simulated', 'location_id', 'metadata', 'model', 'name', 'reader_id', 'serial_number', 'status', 'type', 'updated_at', 'version'];
    protected const TYPES = [
        'connectivity' => \Flint\Model\ReaderConnectivity::class,
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
