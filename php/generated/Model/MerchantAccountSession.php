<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\MerchantAccountSessionClientSession|null $client_session Browser initialization data required to mount embedded account-management components. These instructions are not merchant account resource state. Returned only to the credential that created it, and omitted when another credential replays the request.
 * @property-read list<'account_onboarding'|'account_management'|'payouts'|'balances'|'tax_documents'|'notification_banner'|'payments'|string> $components The components the session authorizes, in catalog order.
 * @property-read \Flint\Model\MerchantAccountSessionEffectivePolicy $effective_policy The collection policy Flint applied to the session.
 * @property-read string|null $launch_token Signed Flint token to exchange at POST /v1/merchant-account-session-refreshes. Each new refresh operation rotates this token; a same-key retry replays the original token. The caller must still authenticate and authorize the human using the session. Returned only to the credential that created it, and omitted when another credential replays the request.
 * @property-read string $launch_token_expires_at Expiry of launch_token in UTC. After expiry, create a new merchant account session.
 */
class MerchantAccountSession extends \Flint\FlintObject
{
    protected const FIELDS = ['client_session', 'components', 'effective_policy', 'launch_token', 'launch_token_expires_at'];
    protected const TYPES = [
        'client_session' => \Flint\Model\MerchantAccountSessionClientSession::class,
        'effective_policy' => \Flint\Model\MerchantAccountSessionEffectivePolicy::class,
    ] + parent::TYPES;
}
