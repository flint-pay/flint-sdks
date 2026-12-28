<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $can_use_email_code Whether an emailed code would open saved details for this buyer in this checkout: cards saved by email at this merchant, or a Flint wallet where the checkout offers one. Offer the emailed code only when true. Set only for channel sms with purpose use_saved_payment_methods.
 * @property-read 'email'|'sms'|string $channel How the code reached the buyer: email or sms.
 * @property-read string $checkout_session_customer_verification_id ID to confirm the code with.
 * @property-read string $checkout_session_id The checkout session the code belongs to.
 * @property-read 'store'|'flint_wallet'|string|null $code_route Whose saved number the text used. Present only for channel sms. flint_wallet means the request used the buyer's enrolled Flint wallet number, including when the store has the same number; store means it used a number saved at this business. Describes the request, not a guarantee of access after confirmation. Clients must tolerate unrecognized values.
 * @property-read string $created_at When the code was requested.
 * @property-read string|null $email The address the code is for, lowercased: the email the buyer typed, or for pay_to_new_address and emailed confirm_saved_payment_method codes, the customer's email masked to its first character and domain, such as a•••@example.com. Omitted for a texted confirm_saved_payment_method code. Only the create response carries the email as typed. Reads mask every email this way.
 * @property-read string $expires_at When the code stops working: 15 minutes after the request for an emailed code, and 10 minutes after the text provider first sent a texted code, which a new request within them texts again.
 * @property-read string|null $phone_last_digits Last two digits of the number a texted code went to, so the buyer knows which phone to check. Set only for channel sms.
 * @property-read 'gift_card_purchase'|'identify_customer'|'save_payment_method'|'use_saved_payment_methods'|'confirm_saved_payment_method'|'pay_to_new_address'|string $purpose Why the buyer asked for the code, as sent in the request.
 * @property-read list<'confirm'|string> $supported_actions Lifecycle actions available on this code request. Contains confirm before expires_at; empty once the code expires. A wrong code is refused without revealing whether a code was sent.
 */
class CheckoutSessionCustomerVerification extends \Flint\FlintObject
{
    protected const FIELDS = ['can_use_email_code', 'channel', 'checkout_session_customer_verification_id', 'checkout_session_id', 'code_route', 'created_at', 'email', 'expires_at', 'phone_last_digits', 'purpose', 'supported_actions'];
}
