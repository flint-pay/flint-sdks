<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'verified'|'unverified'|'needs_review'|'unverifiable'|string $state How far verification of the address got. Each value says what it means.
 */
class SubscriptionAddressVerification extends \Flint\FlintObject
{
    protected const FIELDS = ['state'];
}
