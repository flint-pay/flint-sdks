<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read CheckoutSessionInput|array<array-key, mixed>|\stdClass $checkout_session
 * @property-read string $frame_url
 * @property-read string $mount_token
 * @property-read string|\DateTimeInterface $mount_token_expires_at
 * @property-read string $mount_url
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateCheckoutSessionMountTokenResultInput extends Model {
    /** @param array{'checkout_session': CheckoutSessionInput|array<array-key, mixed>|\stdClass, 'frame_url'?: string, 'mount_token'?: string, 'mount_token_expires_at': string|\DateTimeInterface, 'mount_url': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateCheckoutSessionMountTokenResultInput')); }
    /** The checkout session as it appears in a merchant read. A session in which a buyer completes an order's payment.
     * @return CheckoutSessionInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When checkout_session is omitted; use hasCheckoutSession() or valueOrDefault().
     */
    public function getCheckoutSession(): mixed { return $this->get('checkout_session'); }
    public function hasCheckoutSession(): bool { return $this->has('checkout_session'); }
    /** The Checkout frame URL, when frame presentation is available. Format: uri. Example: "https://example.com/receipt".
     * @return string
     * @throws SdkError When frame_url is omitted; use hasFrameUrl() or valueOrDefault().
     */
    public function getFrameUrl(): string { return $this->get('frame_url'); }
    public function hasFrameUrl(): bool { return $this->has('frame_url'); }
    /** The single-use token to give to Checkout. Omitted on an idempotent replay.
     * @return string
     * @throws SdkError When mount_token is omitted; use hasMountToken() or valueOrDefault().
     */
    public function getMountToken(): string { return $this->get('mount_token'); }
    public function hasMountToken(): bool { return $this->has('mount_token'); }
    /** When the mount token expires. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When mount_token_expires_at is omitted; use hasMountTokenExpiresAt() or valueOrDefault().
     */
    public function getMountTokenExpiresAt(): string|\DateTimeInterface { return $this->get('mount_token_expires_at'); }
    public function hasMountTokenExpiresAt(): bool { return $this->has('mount_token_expires_at'); }
    /** The Checkout page URL. Its path grants no access without the mount token. Format: uri. Example: "https://example.com/receipt".
     * @return string
     * @throws SdkError When mount_url is omitted; use hasMountUrl() or valueOrDefault().
     */
    public function getMountUrl(): string { return $this->get('mount_url'); }
    public function hasMountUrl(): bool { return $this->has('mount_url'); }
}
