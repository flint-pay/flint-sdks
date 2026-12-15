<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read CheckoutSession $checkout_session
 * @property-read ?string $frame_url
 * @property-read ?string $mount_token
 * @property-read string $mount_token_expires_at
 * @property-read string $mount_url
 * Presence-aware response; omitted optional fields return null. */
final class CreateCheckoutSessionMountTokenResult extends Model {
    /** @param array{'checkout_session': mixed, 'frame_url'?: string, 'mount_token'?: string, 'mount_token_expires_at': string, 'mount_url': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateCheckoutSessionMountTokenResult')); }
    /** The checkout session as it appears in a merchant read. A session in which a buyer completes an order's payment.
     * @return CheckoutSession
     */
    public function getCheckoutSession(): CheckoutSession { return $this->get('checkout_session'); }
    public function hasCheckoutSession(): bool { return $this->has('checkout_session'); }
    /** The Checkout frame URL, when frame presentation is available. Format: uri.
     * @return ?string
     */
    public function getFrameUrl(): ?string { return $this->get('frame_url'); }
    public function hasFrameUrl(): bool { return $this->has('frame_url'); }
    /** The single-use token to give to Checkout. Omitted on an idempotent replay.
     * @return ?string
     */
    public function getMountToken(): ?string { return $this->get('mount_token'); }
    public function hasMountToken(): bool { return $this->has('mount_token'); }
    /** When the mount token expires. Format: date-time.
     * @return string
     */
    public function getMountTokenExpiresAt(): string { return $this->get('mount_token_expires_at'); }
    public function hasMountTokenExpiresAt(): bool { return $this->has('mount_token_expires_at'); }
    /** The Checkout page URL. Its path grants no access without the mount token. Format: uri.
     * @return string
     */
    public function getMountUrl(): string { return $this->get('mount_url'); }
    public function hasMountUrl(): bool { return $this->has('mount_url'); }
}
