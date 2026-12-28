<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $cancel_url Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
 * @property-read string|null $expired_url Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
 * @property-read string|null $success_url Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
 */
class CheckoutRedirects extends \Flint\FlintObject
{
    protected const FIELDS = ['cancel_url', 'expired_url', 'success_url'];
}
