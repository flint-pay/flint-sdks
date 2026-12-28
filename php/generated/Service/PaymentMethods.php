<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   customer_id?: string, // Optional Flint customer ID filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   type?: list<'card'>, // Filter by payment method type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'pending'|'active'|'expired'|'archived'|'failed'|'locked'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   usage?: list<'on_session'|'off_session'>, // Filter by usage: off_session payment methods can be charged without the buyer; on_session ones were saved by buyers for faster checkout. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   expand?: list<'customer'>, // Include related objects in the response. Supported expansions: customer. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request. Checkout session credentials cannot use expand on this route.
 * }
 * @phpstan-type PaymentSourceCredentialStripePaymentMethod array{
 *   credential_type: 'stripe_payment_method', // Selects the credential supplied for this payment.
 *   stripe: array{
 *   payment_method: string, // A Stripe PaymentMethod your app created with createPaymentMethod. For sandbox payments, see the supported test payment methods in the [testing guide](/docs/guides/testing).
 * }, // Stripe credential collected for this payment.
 * }
 * @phpstan-type SavePaymentMethodRequest array{
 *   customer_id: string, // The customer to save the payment method for.
 *   payment_source?: PaymentSourceCredentialStripePaymentMethod, // A card collected on the merchant's Stripe account. Send credential_type stripe_payment_method and the ID returned by stripe.createPaymentMethod in stripe.payment_method. Flint refuses Stripe test aliases such as pm_card_visa on this route, including in a sandbox. Omit to get Stripe.js collection configuration.
 *   return_url?: string, // HTTPS URL to return the buyer to after issuer authentication.
 *   type?: 'card', // Kind of payment method to save. card is the only value and the default.
 * }
 * @phpstan-type SimulatePaymentMethodRequest array{
 *   card_brand?: 'visa'|'mastercard'|'amex'|'discover', // Brand of the test card. Omit for Visa.
 *   customer_id: string, // ID of an active customer with an email address in this sandbox.
 *   outcome: 'imported', // Use `imported` to create a saved test card as if it had been imported.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'>, // Include related objects in the response. Supported expansions: customer. Expansion requires payments.payment_methods.read plus customers.read. Limits: at most 10 unique expand paths per request. Checkout session credentials cannot use expand on this route.
 * }
 */
final class PaymentMethods extends \Flint\Core\Service
{
    /**
     * List payment methods
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PaymentMethod>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/payment-methods', [], $params, null);
    }

    /**
     * Create a payment method
     *
     * @param SavePaymentMethodRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PaymentMethodWithSetup
    {
        return $this->api->call('POST /v1/payment-methods', [], $params, $idempotencyKey);
    }

    /**
     * Simulate an imported payment method
     *
     * @param SimulatePaymentMethodRequest $params
     * @throws \Flint\FlintException
     */
    public function simulate(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PaymentMethod
    {
        return $this->api->call('POST /v1/payment-methods/simulate', [], $params, $idempotencyKey);
    }

    /**
     * Delete a payment method
     *
     * @throws \Flint\FlintException
     */
    public function delete(string $paymentMethodId, ?string $idempotencyKey = null): \Flint\Model\PaymentMethod
    {
        return $this->api->call('DELETE /v1/payment-methods/{payment_method_id}', [$paymentMethodId], null, $idempotencyKey);
    }

    /**
     * Get payment method
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $paymentMethodId, #[\SensitiveParameter] array $params = []): \Flint\Model\PaymentMethod
    {
        return $this->api->call('GET /v1/payment-methods/{payment_method_id}', [$paymentMethodId], $params, null);
    }
}
