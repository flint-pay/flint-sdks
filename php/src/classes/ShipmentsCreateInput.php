<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read array{'allow_refunded_units'?: bool, 'direction': string, 'expected_fulfillment_version'?: int, 'external_reference_id'?: string, 'external_system'?: string, 'fulfillment_id': string, 'metadata'?: mixed, 'packages'?: list<mixed>, 'return_id'?: string, 'return_line_items'?: list<mixed>}|object|array{'allow_refunded_units'?: bool, 'direction': string, 'expected_fulfillment_version'?: int, 'external_reference_id'?: string, 'external_system'?: string, 'fulfillment_id'?: string, 'metadata'?: mixed, 'packages'?: list<mixed>, 'return_id': string, 'return_line_items': list<mixed>}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class ShipmentsCreateInput extends Model {
    /** @param array{'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string, 'body': array{'allow_refunded_units'?: bool, 'direction': string, 'expected_fulfillment_version'?: int, 'external_reference_id'?: string, 'external_system'?: string, 'fulfillment_id': string, 'metadata'?: mixed, 'packages'?: list<mixed>, 'return_id'?: string, 'return_line_items'?: list<mixed>}|object|array{'allow_refunded_units'?: bool, 'direction': string, 'expected_fulfillment_version'?: int, 'external_reference_id'?: string, 'external_system'?: string, 'fulfillment_id'?: string, 'metadata'?: mixed, 'packages'?: list<mixed>, 'return_id': string, 'return_line_items': list<mixed>}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ShipmentsCreateInput')); }
    /** Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Merchant-Id is omitted; use hasFlintMerchantId() or valueOrDefault().
     */
    public function getFlintMerchantId(): string { return $this->get('Flint-Merchant-Id'); }
    public function hasFlintMerchantId(): bool { return $this->has('Flint-Merchant-Id'); }
    /** Mode of the request context, live or test. Optional; it must match the credential's mode. Value enum: "test", "live".
     * @return string
     * @throws SdkError When Flint-Mode is omitted; use hasFlintMode() or valueOrDefault().
     */
    public function getFlintMode(): string { return $this->get('Flint-Mode'); }
    public function hasFlintMode(): bool { return $this->has('Flint-Mode'); }
    /** Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Sandbox-Id is omitted; use hasFlintSandboxId() or valueOrDefault().
     */
    public function getFlintSandboxId(): string { return $this->get('Flint-Sandbox-Id'); }
    public function hasFlintSandboxId(): bool { return $this->has('Flint-Sandbox-Id'); }
    /** The request body for: Create shipment. Example: {"direction":"outbound","external_reference_id":"ship_789","external_system":"merchant_wms","fulfillment_id":"ful_01KEZF7C009TD0XN8YPHHHXQFR","metadata":{"warehouse":"east"}}.
     * @return array{'allow_refunded_units'?: bool, 'direction': string, 'expected_fulfillment_version'?: int, 'external_reference_id'?: string, 'external_system'?: string, 'fulfillment_id': string, 'metadata'?: mixed, 'packages'?: list<mixed>, 'return_id'?: string, 'return_line_items'?: list<mixed>}|object|array{'allow_refunded_units'?: bool, 'direction': string, 'expected_fulfillment_version'?: int, 'external_reference_id'?: string, 'external_system'?: string, 'fulfillment_id'?: string, 'metadata'?: mixed, 'packages'?: list<mixed>, 'return_id': string, 'return_line_items': list<mixed>}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): mixed { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}
