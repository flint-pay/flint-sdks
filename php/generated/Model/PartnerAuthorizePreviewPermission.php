<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $description What the permission lets the app do, from the app's permission manifest.
 * @property-read bool|null $optional Whether the merchant can decline this permission when they approve the install. Defaults to false: the permission is required and is always granted.
 * @property-read string $permission_id ID of the permission in the app's permission manifest. Send it in the scope parameter to request this permission.
 * @property-read list<string> $required_scopes Flint API scopes this permission grants, sorted. Flint defines them; the title and description come from the partner app.
 * @property-read string $title Short name of the permission, from the app's permission manifest.
 */
class PartnerAuthorizePreviewPermission extends \Flint\FlintObject
{
    protected const FIELDS = ['description', 'optional', 'permission_id', 'required_scopes', 'title'];
}
