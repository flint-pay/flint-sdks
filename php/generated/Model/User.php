<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $default_merchant_id ID of the merchant Flint treats as the user's default, which it sets when it provisions the user's merchant. Omitted when no default is set.
 * @property-read string $email Email address the user signs in with.
 * @property-read string $first_name The user's first name.
 * @property-read string $last_name The user's last name.
 * @property-read 'active'|'deactivated'|string $status Whether the user's account can sign in and access Flint.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read string $user_id Unique identifier for this user, prefixed `usr_`.
 */
class User extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'default_merchant_id', 'email', 'first_name', 'last_name', 'status', 'updated_at', 'user_id'];
}
