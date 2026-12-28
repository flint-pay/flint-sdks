<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $account_name Name shown at the top of the Flint-hosted customer account, up to 100 characters. `null` when none is set, so the account shows your business name. Send null to clear it.
 */
class CustomerAccountPresentation extends \Flint\FlintObject
{
    protected const FIELDS = ['account_name'];
}
