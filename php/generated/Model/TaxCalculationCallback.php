<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $circuit_failure_count Consecutive failed requests to the endpoint for the current revision. A valid response resets it.
 * @property-read 'closed'|'open'|'half_open'|string $circuit_state Whether Flint is calling the endpoint, for the current revision. - `closed`: Flint calls the endpoint. - `open`: Flint stopped calling the endpoint after 30 consecutive failed requests. - `half_open`: 30 seconds after opening, the next request is a probe: a valid response closes the circuit, and a failure opens it again.
 * @property-read \Flint\Model\TaxCalculationCallbackConfiguration $configuration The endpoint URL and request limits.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $current_tax_calculation_callback_revision_id ID of the callback's current revision, beginning with `tcbr_`. It changes whenever `configuration` or `signing_methods` changes, and each revision has its own circuit.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string|null $key_id ID of the HMAC signing key that goes with `secret`. Returned only in the response that returns `secret`, so it is omitted on reads, lists, and updates, and for a JWT-only callback.
 * @property-read string $name Your label for the callback.
 * @property-read string|null $secret Initial HMAC shared secret, returned once when hmac is included in signing_methods.
 * @property-read list<'jwt'|'hmac'|string> $signing_methods How Flint signs requests to your endpoint: `jwt` for a bearer JWT you verify with Flint's public keys, `hmac` for a shared secret, or both.
 * @property-read 'inactive'|'active'|'archived'|string $status Whether the callback can be selected in `tax.calculation_callback_id`. - `inactive`: Not selectable in settings. New callbacks start here. Connection checks and test deliveries still run. - `active`: Can be selected in `tax.calculation_callback_id`. - `archived`: Retired with `DELETE`. Still readable by ID, but it can't be changed, activated, or tested again.
 * @property-read string $tax_calculation_callback_id Unique identifier for this tax calculation callback, prefixed `tcb_`.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Advances on every write. Send it as `expected_version` when you update `configuration` or `signing_methods`.
 */
class TaxCalculationCallback extends \Flint\FlintObject
{
    protected const FIELDS = ['circuit_failure_count', 'circuit_state', 'configuration', 'created_at', 'current_tax_calculation_callback_revision_id', 'external_reference_id', 'key_id', 'name', 'secret', 'signing_methods', 'status', 'tax_calculation_callback_id', 'updated_at', 'version'];
    protected const TYPES = [
        'configuration' => \Flint\Model\TaxCalculationCallbackConfiguration::class,
    ] + parent::TYPES;
}
