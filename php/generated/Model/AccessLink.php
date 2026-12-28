<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $expires_at When the link stops opening what its purpose describes.
 * @property-read 'order_view'|'subscription_view'|'subscription_manage'|'return_view'|'customer_account'|'merchant_onboarding'|'payment_method_setup'|string $purpose What the link opens and how long it works. New purposes may be added; treat one you don't recognize as opening its resource.
 * @property-read string|null $return_url The destination supplied when creating a customer, subscription, or onboarding access link. Null when omitted, always null for order and Return links, and always set for onboarding links.
 * @property-read string|null $url The link to send the person to. It carries a bearer credential, so anyone with it can open what its purpose describes until expires_at or until it reaches its open limit. Customer account links use the merchant's customer account host; onboarding links use Flint's dashboard host and carry the credential in the URL fragment. Returned only to the credential that created it, and omitted when another credential replays the request.
 */
class AccessLink extends \Flint\FlintObject
{
    protected const FIELDS = ['expires_at', 'purpose', 'return_url', 'url'];
}
