<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $description What the permission lets the app do, shown to merchants when they approve the install.
 * @property-read bool|null $optional Whether the merchant can decline this permission when they approve the install. Defaults to false: the permission is required and is always granted.
 * @property-read string $permission_id The permission's ID, which you choose and which must be unique within the manifest. Authorization requests name permissions by this ID in scope, and the code exchange returns the granted IDs as its scope.
 * @property-read list<string> $required_scopes The Flint API scopes the permission grants, at least one. Each must be a scope partner installs allow; the scope catalog lists them. Duplicates are dropped.
 * @property-read string $title A short name for the permission, shown to merchants when they approve the install. It can't contain a link or an email address.
 */
class PartnerAppPermissionManifestEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['description', 'optional', 'permission_id', 'required_scopes', 'title'];
}
