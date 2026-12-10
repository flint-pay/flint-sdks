<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $import_type
 * @property-read string $name
 * @property-read bool $send_webhook_events
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateImportRequestInput extends Model {
    /** @param array{'import_type': string, 'name'?: string, 'send_webhook_events'?: bool}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateImportRequestInput')); }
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
}
