<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $canceled_at When a person canceled this request or a newer request replaced it. Null when it has not been canceled or replaced.
 * @property-read string|null $confirmed_at When the customer email changed. Null when the request has not been confirmed.
 * @property-read string $created_at When Flint recorded the request.
 * @property-read bool $current_email_confirmation_required Whether the customer must also confirm a code sent to their current address. False for requests started by store staff or integrations.
 * @property-read string $customer_id Flint ID of the customer whose email would change.
 * @property-read string $email_change_request_id Flint ID of this customer's email change request.
 * @property-read string $expires_at When the request expires if it has not been confirmed or canceled.
 * @property-read 'moved'|'kept'|'new_email_has_wallet'|string|null $flint_wallet_outcome Returned only by confirm, to customer sessions that can access cards saved with Flint after a live email-code sign-in at a Flint-hosted account. Omitted when the previous email had no saved cards. Never returned to merchant credentials.
 * @property-read string|null $new_email The proposed email address. Null when the request is confirmed, canceled, or expired.
 * @property-read 'buyer'|'merchant'|'integration'|string $requested_by Who started this email change request.
 * @property-read 'pending'|'confirmed'|'canceled'|'expired'|string $status The request's current confirmation state.
 * @property-read list<'cancel'|string> $supported_actions Actions available for this request in its current state. Empty when the request is final.
 */
class EmailChangeRequest extends \Flint\FlintObject
{
    protected const FIELDS = ['canceled_at', 'confirmed_at', 'created_at', 'current_email_confirmation_required', 'customer_id', 'email_change_request_id', 'expires_at', 'flint_wallet_outcome', 'new_email', 'requested_by', 'status', 'supported_actions'];
}
