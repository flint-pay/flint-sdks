<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, mixed> $jwk The public JSON Web Key Flint verifies the app's client assertions against.
 * @property-read string $jwk_thumbprint RFC 7638 SHA-256 JWK thumbprint.
 */
class PartnerAppCredentialPublicKey extends \Flint\FlintObject
{
    protected const FIELDS = ['jwk', 'jwk_thumbprint'];
    protected const TYPES = [
        'jwk' => ['*' => null],
    ] + parent::TYPES;
}
