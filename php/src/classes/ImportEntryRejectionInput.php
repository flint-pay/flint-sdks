<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $message
 * @property-read string $reason
 * Presence-aware input; omitted fields throw when accessed. */
final class ImportEntryRejectionInput extends Model {
    /** @param array{'message': string, 'reason': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportEntryRejectionInput')); }
    /** A plain-text explanation for the person importing the row. minLength: 1. maxLength: 500.
     * @return string
     * @throws SdkError When message is omitted; use hasMessage() or valueOrDefault().
     */
    public function getMessage(): string { return $this->get('message'); }
    public function hasMessage(): bool { return $this->has('message'); }
    /** The caller's lowercase snake_case reason for rejecting the row. minLength: 1. maxLength: 64. pattern: ^[a-z][a-z0-9]*(_[a-z0-9]+)*$.
     * @return string
     * @throws SdkError When reason is omitted; use hasReason() or valueOrDefault().
     */
    public function getReason(): string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
}
