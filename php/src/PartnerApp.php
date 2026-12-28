<?php

declare(strict_types=1);

namespace Flint;

use Flint\Core\TokenSource;

/**
 * @phpstan-type Attempt array{state: string, startedAt: int, code_verifier: string, redirect_uri: string, mode: 'test'|'live', merchant_id?: string, sandbox_id?: string}
 * @phpstan-type Install array{merchant_id: string, partner_app_id: string, partner_app_install_id: string, environment_grant_id: string, mode: 'test'|'live', sandbox_id?: string, scope?: string}
 */
final class PartnerApp
{
    use Core\PrivateData;

    private readonly Client $client;
    private readonly ?\SensitiveParameterValue $seal;
    private readonly ?\OpenSSLAsymmetricKey $key;
    /** @var array<string, TokenSource> */
    private array $tokens = [];

    /**
     * @param string|null $privateKey The PEM of your P-256 key.
     * @param string|null $keyId Set it if you publish several keys at a JWKS URL.
     * @param (\Closure(): string)|null $assertion Instead of a key: returns your platform's OIDC token, or an assertion your key service signs.
     * @param object|null $cache A PSR-16 cache. Under PHP-FPM, pass one, or every page load signs in again.
     */
    public function __construct(private readonly string $clientId, #[\SensitiveParameter] ?string $privateKey = null,
        private readonly ?string $keyId = null, #[\SensitiveParameter] private readonly ?\Closure $assertion = null, private readonly ?object $cache = null,
        private readonly string $baseUrl = 'https://api.withflintpay.com', ?\Closure $transport = null)
    {
        if ($clientId === '' || !$privateKey === !$assertion) {
            throw TokenSource::failed('Pass clientId, and either privateKey or assertion.');
        }
        // Settings pages and .env files often turn line breaks into a literal \n.
        $pem = str_replace(['\r\n', '\n'], "\n", $privateKey ?? '');
        $key = null;
        $pkcs8 = '~^\s*-----BEGIN PRIVATE KEY-----([A-Za-z0-9+/=\s]+)-----END PRIVATE KEY-----\s*$~';
        if (function_exists('openssl_pkey_get_private') && preg_match($pkcs8, $pem, $match)) {
            $body = chunk_split(preg_replace('/\s+/', '', $match[1]), 64, "\n");
            $pem = "-----BEGIN PRIVATE KEY-----\n{$body}-----END PRIVATE KEY-----\n";
            $key = openssl_pkey_get_private($pem);
        }
        if (!$assertion && (!$key || (openssl_pkey_get_details($key)['ec']['curve_name'] ?? '') !== 'prime256v1')) {
            throw TokenSource::failed('privateKey must be an unencrypted P-256 key in PEM, starting with BEGIN PRIVATE KEY.');
        }
        $this->key = $key;
        $this->seal = $key ? new \SensitiveParameterValue(hash_hmac('sha256', 'Flint partner token cache', $pem, true)) : null;
        $this->client = Client::withoutKey($baseUrl, $transport, $cache);
    }

    /**
     * Send the merchant's browser to `url`. Save `attempt` in that browser's session.
     *
     * @param array{redirect_uri: string, mode: 'test'|'live', scope?: string, sandbox_id?: string, merchant_id?: string} $params
     * @return array{url: string, state: string, attempt: Attempt}
     */
    public function startInstall(array $params): array
    {
        $attempt = ['state' => self::random(), 'startedAt' => time(), 'code_verifier' => self::random(),
            'redirect_uri' => $params['redirect_uri'] ?? '', 'mode' => self::mode($params['mode'] ?? null)]
            + array_intersect_key($params, ['merchant_id' => true, 'sandbox_id' => true]);
        return ['state' => $attempt['state'], 'attempt' => $attempt, 'url' => $this->client->oauth->authorizeUrl([
            'response_type' => 'code', 'client_id' => $this->clientId, 'state' => $attempt['state'], 'code_challenge_method' => 'S256',
            'code_challenge' => self::base64url(hash('sha256', $attempt['code_verifier'], true)),
        ] + $params)];
    }

    /**
     * Check the callback and activate the install. Works once per attempt.
     *
     * @param array<array-key, mixed> $query The callback's query, such as $_GET.
     * @param Attempt|null $attempt
     * @return Install The IDs to save. Never a token.
     */
    public function finishInstall(#[\SensitiveParameter] array $query, #[\SensitiveParameter] mixed $attempt): array
    {
        if (!is_array($attempt) || !is_string($attempt['state'] ?? null) || $attempt['state'] === ''
            || !is_string($query['state'] ?? null) || !hash_equals($attempt['state'], $query['state'])
            || !is_int($attempt['startedAt'] ?? null) || time() - $attempt['startedAt'] > 3600
            || !is_string($attempt['code_verifier'] ?? null) || $attempt['code_verifier'] === ''
            || !is_string($attempt['redirect_uri'] ?? null) || $attempt['redirect_uri'] === ''
            || !in_array($attempt['mode'] ?? null, ['test', 'live'], true)
            || (array_key_exists('merchant_id', $attempt) && !is_string($attempt['merchant_id']))
            || (array_key_exists('sandbox_id', $attempt) && !is_string($attempt['sandbox_id']))) {
            throw new FlintException('state_mismatch', "This callback doesn't belong to an install this browser started.");
        }
        if (isset($query['error']) || !is_string($query['code'] ?? null) || $query['code'] === '') {
            $reason = $query['error'] ?? '';
            $reasons = ['access_denied', 'invalid_request', 'invalid_scope', 'unsupported_response_type', 'server_error'];
            throw new FlintException(in_array($reason, $reasons, true) ? $reason : 'invalid_callback',
                "The merchant didn't install the app.");
        }
        $token = $this->client->oauth->exchangeToken(['grant_type' => 'authorization_code', 'code' => $query['code'],
            'code_verifier' => $attempt['code_verifier'], 'redirect_uri' => $attempt['redirect_uri']] + $this->clientAuthentication());
        if (!$token->merchant_id || ($token->mode === 'test' && !$token->sandbox_id)
            || $attempt['mode'] !== $token->mode || (isset($attempt['merchant_id']) && $attempt['merchant_id'] !== $token->merchant_id)
            || (isset($attempt['sandbox_id']) && $attempt['sandbox_id'] !== $token->sandbox_id)) {
            throw new FlintException('invalid_callback', 'The install did not match this attempt.', 'unknown');
        }
        return array_intersect_key($token->toArray(), array_flip(['merchant_id', 'mode', 'sandbox_id', 'scope',
            'partner_app_id', 'partner_app_install_id', 'environment_grant_id']));
    }

    /**
     * A Flint client that acts for one merchant and nobody else. Never take the ID from a request.
     *
     * @param array{merchant_id: string, mode: string, sandbox_id?: string|null}|FlintObject $install A saved install, or a webhook's `source`.
     */
    public function merchant(array|FlintObject $install): Client
    {
        $install = is_array($install) ? $install : $install->toArray();
        $mode = self::mode($install['mode'] ?? null);
        $merchant = $install['merchant_id'] ?? '';
        if (!is_string($merchant) || !preg_match('/^mer_[\w-]+$/D', $merchant)) {
            FlintException::invalid('merchant_id must be a Flint merchant ID.');
        }
        $sandbox = $mode === 'test' ? ($install['sandbox_id'] ?? null) : null;
        if ($mode === 'test' && (!is_string($sandbox) || !preg_match('/^[\w-]+$/D', $sandbox))) {
            FlintException::invalid("Pass the install's sandbox_id in test mode.");
        }
        $source = $this->tokens[$mode] ??= new TokenSource($this->client->with(timeoutMs: 10_000, deadlineMs: 10_000),
            fn () => ['grant_type' => 'client_credentials', 'mode' => $mode] + $this->clientAuthentication(),
            $this->cache, "$this->baseUrl $this->clientId $mode", $this->seal);
        return $this->client->forInstall($source, $merchant, $mode, $sandbox);
    }

    /**
     * Fields for `$flint->oauth->exchangeToken()` and `revokeToken()`. Each result works once.
     *
     * @return array{client_id: string, client_assertion_type: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer', client_assertion: string}
     */
    public function clientAuthentication(): array
    {
        return ['client_id' => $this->clientId, 'client_assertion_type' => 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
            'client_assertion' => $this->assertion ? TokenSource::jwt($this->assertion, 'The assertion function') : $this->sign()];
    }

    private function sign(): string
    {
        // No iat: Flint refuses one from a clock slightly ahead of its own. Half of the five-minute limit
        // accepts a clock up to two and a half minutes off either way.
        $claims = ['iss' => $this->clientId, 'sub' => $this->clientId, 'jti' => self::random(), 'exp' => time() + 150,
            'aud' => preg_replace('~^(https?://[^/]+).*~', '$1', $this->baseUrl)];
        $header = ['alg' => 'ES256', 'typ' => 'JWT'] + ($this->keyId ? ['kid' => $this->keyId] : []);
        $input = self::base64url(json_encode($header, JSON_THROW_ON_ERROR)) . '.' . self::base64url(json_encode($claims, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES));
        openssl_sign($input, $der, $this->key, OPENSSL_ALGO_SHA256) || throw TokenSource::failed('The private key could not sign.');
        // OpenSSL returns two DER integers. A JWT needs two 32-byte numbers.
        for ($at = 2, $raw = ''; $at < strlen($der); $at += 2 + ord($der[$at + 1])) {
            $raw .= str_pad(ltrim(substr($der, $at + 2, ord($der[$at + 1])), "\0"), 32, "\0", STR_PAD_LEFT);
        }
        return $input . '.' . self::base64url($raw);
    }

    /** @return 'test'|'live' */
    private static function mode(mixed $mode): string
    {
        return in_array($mode, ['test', 'live'], true) ? $mode : FlintException::invalid('mode must be test or live.');
    }

    private static function random(): string
    {
        return self::base64url(random_bytes(32));
    }

    private static function base64url(string $bytes): string
    {
        return rtrim(strtr(base64_encode($bytes), '+/', '-_'), '=');
    }
}
