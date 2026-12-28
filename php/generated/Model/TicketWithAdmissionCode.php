<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $admission_code The new bearer admission code, formatted as XXXX-XXXX-XXXX-XXXX. Returned only by the rotation that minted it, and by a retry of that rotation within 24 hours while the ticket is unchanged; omitted otherwise. Encode it in a QR code without hyphens, and treat it like a password.
 */
class TicketWithAdmissionCode extends \Flint\Model\Ticket
{
    protected const FIELDS = ['admission_code'];
}
