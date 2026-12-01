<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read array{'email': string, 'order_emails'?: string}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class NotificationContactsCreateInput extends Model {
    /** @param array{'body': array{'email': string, 'order_emails'?: string}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('NotificationContactsCreateInput')); }
    /** The request body for: Create a notification contact. Example: {"email":"orders@tidewateryoga.example","order_emails":"daily_summary"}.
     * @return array{'email': string, 'order_emails'?: string}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): array|object { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}
