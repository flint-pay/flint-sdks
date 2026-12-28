<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $device_code Secret code the CLI sends to the token endpoint with the device_code grant to collect the tokens once the user approves. It stops working after expires_in seconds.
 * @property-read int $expires_in Seconds until device_code and user_code expire. Flint issues 600, which is 10 minutes.
 * @property-read int $interval Minimum seconds between the CLI's polls of the token endpoint. Flint issues 5. Polling faster returns slow_down and adds five seconds to the interval.
 * @property-read string $user_code Short code, such as `ABCD-EFGH`, that the user checks against the browser approval page. It stops working after expires_in seconds.
 * @property-read string $verification_uri The page where the user enters user_code and approves or denies the login.
 * @property-read string $verification_uri_complete The verification_uri with user_code already filled in, for opening directly or showing as a QR code.
 */
class CLIDeviceResponse extends \Flint\FlintObject
{
    protected const FIELDS = ['device_code', 'expires_in', 'interval', 'user_code', 'verification_uri', 'verification_uri_complete'];

    /** @return array{device_code: string, expires_in: int, interval: int, user_code: string, verification_uri: string, verification_uri_complete: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
