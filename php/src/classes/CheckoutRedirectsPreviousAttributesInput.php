<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $cancel_url
 * @property-read string|null $expired_url
 * @property-read string|null $success_url
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutRedirectsPreviousAttributesInput extends Model {
    /** @param array{'cancel_url'?: string|null, 'expired_url'?: string|null, 'success_url'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutRedirectsPreviousAttributesInput')); }
    /** Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. anyOf[1] (Value): string. Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When cancel_url is omitted; use hasCancelUrl() or valueOrDefault().
     */
    public function getCancelUrl(): mixed { return $this->get('cancel_url'); }
    public function hasCancelUrl(): bool { return $this->has('cancel_url'); }
    /** Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. anyOf[1] (Value): string. Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When expired_url is omitted; use hasExpiredUrl() or valueOrDefault().
     */
    public function getExpiredUrl(): mixed { return $this->get('expired_url'); }
    public function hasExpiredUrl(): bool { return $this->has('expired_url'); }
    /** Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. anyOf[1] (Value): string. Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When success_url is omitted; use hasSuccessUrl() or valueOrDefault().
     */
    public function getSuccessUrl(): mixed { return $this->get('success_url'); }
    public function hasSuccessUrl(): bool { return $this->has('success_url'); }
}
