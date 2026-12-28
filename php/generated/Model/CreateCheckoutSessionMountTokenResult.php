<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CheckoutSession $checkout_session The checkout session as it appears in a merchant read.
 * @property-read string|null $frame_url The Checkout frame URL, when frame presentation is available.
 * @property-read string|null $mount_token The single-use token to give to Checkout. Omitted on an idempotent replay.
 * @property-read string $mount_token_expires_at When the mount token expires.
 * @property-read string $mount_url The Checkout page URL. Its path grants no access without the mount token.
 */
class CreateCheckoutSessionMountTokenResult extends \Flint\FlintObject
{
    protected const FIELDS = ['checkout_session', 'frame_url', 'mount_token', 'mount_token_expires_at', 'mount_url'];
    protected const TYPES = [
        'checkout_session' => \Flint\Model\CheckoutSession::class,
    ] + parent::TYPES;
}
