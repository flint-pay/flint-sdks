<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $mount_secret
 * @property-read string $page_url
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateCheckoutSessionMountTokenRequestInput extends Model {
    /** @param array{'mount_secret': string, 'page_url'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateCheckoutSessionMountTokenRequestInput')); }
    /** The mount secret returned when the embedded checkout session was created. minLength: 1.
     * @return string
     * @throws SdkError When mount_secret is omitted; use hasMountSecret() or valueOrDefault().
     */
    public function getMountSecret(): string { return $this->get('mount_secret'); }
    public function hasMountSecret(): bool { return $this->has('mount_secret'); }
    /** The page opening Checkout. Use the session's page_origin and omit credentials, query parameters, and fragments. Format: uri. minLength: 1. Example: "https://example.com/receipt".
     * @return string
     * @throws SdkError When page_url is omitted; use hasPageUrl() or valueOrDefault().
     */
    public function getPageUrl(): string { return $this->get('page_url'); }
    public function hasPageUrl(): bool { return $this->has('page_url'); }
}
