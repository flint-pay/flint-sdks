<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address $address The seller-supplied delivery address.
 * @property-read \Flint\Model\OrderDeliveryDestinationRecipient|null $recipient Recipient name and phone supplied with the delivery address.
 */
class QuoteDeliveryDestination extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'recipient'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
        'recipient' => \Flint\Model\OrderDeliveryDestinationRecipient::class,
    ] + parent::TYPES;
}
