<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $import_type
 * @property-read string $name
 * @property-read bool $send_webhook_events
 * Presence-aware input; omitted fields throw when accessed. */
final class ImportsCreateParams extends Model {
    /** @param array{'import_type': string, 'name'?: string, 'send_webhook_events'?: bool, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportsCreateParams')); }
    /** The type of records to create. Value enum: "customers", "products", "gift_cards".
     * @return string
     * @throws SdkError When import_type is omitted; use hasImportType() or valueOrDefault().
     */
    public function getImportType(): string { return $this->get('import_type'); }
    public function hasImportType(): bool { return $this->has('import_type'); }
    /** A label for the import, such as the source file name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Send ordinary events for records created or removed by this import. Default: true.
     * @return bool
     * @throws SdkError When send_webhook_events is omitted; use hasSendWebhookEvents() or valueOrDefault().
     */
    public function getSendWebhookEvents(): bool { return $this->get('send_webhook_events'); }
    public function hasSendWebhookEvents(): bool { return $this->has('send_webhook_events'); }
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
}
