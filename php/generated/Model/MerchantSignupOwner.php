<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $email The owner's email address, lowercased, at most 254 characters. Flint emails the code here, and it becomes the new merchant's account email and the owner's Flint login. Use the business owner's own address for their signup. To test before Flint approves your app, use an active team member's verified Flint sign-in email.
 * @property-read string $first_name The owner's first name, 1 to 100 characters. It becomes the Flint user's first name when Flint creates the user.
 * @property-read string $last_name The owner's last name, 1 to 100 characters. It becomes the Flint user's last name when Flint creates the user.
 */
class MerchantSignupOwner extends \Flint\FlintObject
{
    protected const FIELDS = ['email', 'first_name', 'last_name'];

    /** @return array{email: string, first_name: string, last_name: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
