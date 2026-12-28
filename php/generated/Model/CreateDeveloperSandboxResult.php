<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\APIKey|null $api_key The newly issued test API key. Present exactly when issue_test_key is true.
 * @property-read \Flint\Model\Sandbox $sandbox The sandbox Flint created.
 * @property-read string|null $secret_key The one-time secret for api_key. Present exactly when issue_test_key is true.
 */
class CreateDeveloperSandboxResult extends \Flint\FlintObject
{
    protected const FIELDS = ['api_key', 'sandbox', 'secret_key'];
    protected const TYPES = [
        'api_key' => \Flint\Model\APIKey::class,
        'sandbox' => \Flint\Model\Sandbox::class,
    ] + parent::TYPES;
}
