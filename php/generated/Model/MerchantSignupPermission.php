<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $description The permission's description.
 * @property-read string $permission_id The manifest permission ID.
 * @property-read list<string> $required_scopes The Flint scopes the permission grants.
 * @property-read string $title The permission's title, as the code email showed it.
 */
class MerchantSignupPermission extends \Flint\FlintObject
{
    protected const FIELDS = ['description', 'permission_id', 'required_scopes', 'title'];
}
