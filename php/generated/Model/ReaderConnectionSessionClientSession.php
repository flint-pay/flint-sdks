<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\ReaderConnectionSessionStripe $stripe Inputs for the Stripe Terminal SDK.
 */
class ReaderConnectionSessionClientSession extends \Flint\FlintObject
{
    protected const FIELDS = ['stripe'];
    protected const TYPES = [
        'stripe' => \Flint\Model\ReaderConnectionSessionStripe::class,
    ] + parent::TYPES;
}
