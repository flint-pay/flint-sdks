<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $authorization_codes_expire_at When the codes in this response expire, 5 minutes after they were minted. Present with them.
 * @property-read string|null $live_authorization_code Exchange it at POST /v1/oauth/token for the live grant's tokens, with the code_verifier for the signup's code_challenge and without redirect_uri. Present when the signup installed in live mode and the code was minted by this request. Single use. An idempotent replay withholds it: mint new codes with rotate-authorization-codes.
 * @property-read string|null $test_authorization_code Exchange it at POST /v1/oauth/token for the test grant's tokens, with the code_verifier for the signup's code_challenge and without redirect_uri. Present when the signup installed in test mode and the code was minted by this request. Single use. An idempotent replay withholds it: mint new codes with rotate-authorization-codes.
 */
class MerchantSignupWithAuthorizationCodes extends \Flint\Model\MerchantSignup
{
    protected const FIELDS = ['authorization_codes_expire_at', 'live_authorization_code', 'test_authorization_code'];
}
