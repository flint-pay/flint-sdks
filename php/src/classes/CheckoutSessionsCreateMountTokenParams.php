<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $mount_secret
 * @property-read string $page_url
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutSessionsCreateMountTokenParams extends Model {
    /** @param array{'mount_secret': string, 'page_url'?: string, 'Flint-Buyer-Ip-Address'?: string, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutSessionsCreateMountTokenParams')); }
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
    /** The buyer's IPv4 or IPv6 address for rate limiting. Send it from your server with a secret API key, partner app token, or workload identity token. IPv6 zone identifiers are invalid. minLength: 1. maxLength: 64.
     * @return string
     * @throws SdkError When Flint-Buyer-Ip-Address is omitted; use hasFlintBuyerIpAddress() or valueOrDefault().
     */
    public function getFlintBuyerIpAddress(): string { return $this->get('Flint-Buyer-Ip-Address'); }
    public function hasFlintBuyerIpAddress(): bool { return $this->has('Flint-Buyer-Ip-Address'); }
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
