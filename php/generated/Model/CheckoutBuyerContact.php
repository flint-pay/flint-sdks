<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $accepts_marketing Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false.
 * @property-read string|null $company_name Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it.
 * @property-read string|null $email Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear.
 * @property-read bool $is_email_cleared True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true.
 * @property-read bool $is_phone_cleared True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true.
 * @property-read string|null $phone Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear.
 * @property-read string|null $updated_at When the buyer last changed the saved checkout contact. Omitted on order buyer contact.
 */
class CheckoutBuyerContact extends \Flint\FlintObject
{
    protected const FIELDS = ['accepts_marketing', 'company_name', 'email', 'is_email_cleared', 'is_phone_cleared', 'phone', 'updated_at'];
}
