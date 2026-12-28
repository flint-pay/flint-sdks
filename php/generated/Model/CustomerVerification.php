<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'email'|string $channel How the code was delivered.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $customer_id ID of the customer whose email this verification proves.
 * @property-read string $customer_verification_id Unique identifier for this customer verification, prefixed `cver_`.
 * @property-read string $email The email address that received the code: the customer's email when the verification was created.
 * @property-read string $expires_at RFC3339 timestamp.
 * @property-read 'link_guest_purchases'|string $purpose What the verification is for.
 * @property-read 'pending'|'confirmed'|'used'|'expired'|string $status pending while the code can be confirmed; confirmed while an unused proof can link purchases; used after linking; expired when the code or proof expires.
 * @property-read list<'confirm'|string> $supported_actions Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains confirm while the code is pending; empty once confirmed, used, expired, or out of attempts. Expiry is evaluated when Flint serves the response.
 */
class CustomerVerification extends \Flint\FlintObject
{
    protected const FIELDS = ['channel', 'created_at', 'customer_id', 'customer_verification_id', 'email', 'expires_at', 'purpose', 'status', 'supported_actions'];
}
