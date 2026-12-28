<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $blocks_completion Whether the checkout cannot complete until the problem is resolved.
 * @property-read 'delivery_selection_stale'|'delivery_selection_invalid'|'delivery_unreadable'|'payment_in_progress'|'processor_payments_paused'|'payment_account_disconnected'|'out_of_stock'|string $code Which condition affects the checkout.
 * @property-read \Flint\Model\BuyerErrorRemediation|null $remediation What the caller can do about the problem, and whether retrying the same request can help.
 * @property-read 'error'|string $severity How serious the problem is.
 */
class BuyerCheckoutProblemResource extends \Flint\FlintObject
{
    protected const FIELDS = ['blocks_completion', 'code', 'remediation', 'severity'];
    protected const TYPES = [
        'remediation' => \Flint\Model\BuyerErrorRemediation::class,
    ] + parent::TYPES;
}
