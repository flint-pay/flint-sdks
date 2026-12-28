<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

final class AuthContext extends \Flint\Core\Service
{
    /**
     * Get the current authentication context
     *
     * @return \Flint\Model\APIKeyAuthContext|\Flint\Model\AssistantConnectionAuthContext|\Flint\Model\CLILoginAuthContext|\Flint\Model\OnboardingSessionAuthContext|\Flint\Model\PartnerAppAuthContext|\Flint\Model\WorkloadIdentityAuthContext
     * @throws \Flint\FlintException
     */
    public function get(): \Flint\FlintObject
    {
        return $this->api->call('GET /v1/auth-context', [], null, null);
    }
}
