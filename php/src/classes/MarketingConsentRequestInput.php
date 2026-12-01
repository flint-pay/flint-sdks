<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $consent_text
 * @property-read string|\DateTimeInterface $granted_at
 * @property-read string $status
 * Presence-aware input; omitted fields throw when accessed. */
final class MarketingConsentRequestInput extends Model {
    /** @param array{'consent_text': string, 'granted_at'?: string|\DateTimeInterface, 'status': string}|object|array{'status': string}|object $values */
    public function __construct(mixed $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MarketingConsentRequestInput')); }
    /** The exact words the buyer agreed to. minLength: 1. maxLength: 500.
     * @return string
     * @throws SdkError When consent_text is omitted; use hasConsentText() or valueOrDefault().
     */
    public function getConsentText(): string { return $this->get('consent_text'); }
    public function hasConsentText(): bool { return $this->has('consent_text'); }
    /** When the buyer gave consent. Defaults to the current time. Future timestamps are invalid. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When granted_at is omitted; use hasGrantedAt() or valueOrDefault().
     */
    public function getGrantedAt(): string|\DateTimeInterface { return $this->get('granted_at'); }
    public function hasGrantedAt(): bool { return $this->has('granted_at'); }
    /** Whether to record a grant or withdraw the current grant. Value enum: "granted", "withdrawn".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
