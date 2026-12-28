<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $checkout_auth_token Checkout credential. Send it as Authorization: Bearer <checkout_auth_token>. Present on headless checkout launch and customer binding confirmation. Omitted on hosted checkout launch and when a saved-card confirmation keeps the current credential.
 * @property-read string|null $remembered_buyer_token One-time identity token returned only when a successful code confirmation remembered the buyer. Store it on your backend or in an HttpOnly cookie. It never opens saved cards.
 */
class BuyerCheckoutSessionWithSecret extends \Flint\Model\BuyerCheckoutSession
{
    protected const FIELDS = ['checkout_auth_token', 'remembered_buyer_token'];
}
