<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $delay_seconds Seconds to wait after the buyer last changed their email or phone before sending the reminder. Must be a multiple of 60. Defaults to 3600.
 * @property-read bool|null $enabled Whether Flint sends checkout reminders. Turning them on requires a business address on the merchant, which the reminder prints; without one the update returns ACTION_NOT_ALLOWED with reason configuration_required and the merchant reference.
 */
class CheckoutRecoveryEmailSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['delay_seconds', 'enabled'];
}
