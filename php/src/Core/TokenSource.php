<?php

declare(strict_types=1);

namespace Flint\Core;

use Flint\{Client, FlintException};

/** @internal Signs in once and shares the token with every request, and through the cache with every PHP process. */
final class TokenSource
{
    use PrivateData;

    private ?\SensitiveParameterValue $held = null;
    private readonly string $name;

    /**
     * @param \Closure(): array<string, mixed> $request
     * @param string $id Everything that decides whose token this is.
     * @param \SensitiveParameterValue|null $secret Seals the cached token when the app has a private key.
     */
    public function __construct(private readonly Client $client, #[\SensitiveParameter] private readonly \Closure $request, private readonly ?object $cache,
        #[\SensitiveParameter] string $id, private readonly ?\SensitiveParameterValue $secret = null)
    {
        $this->name = 'flint_token_' . substr(hash('sha256', $id . $secret?->getValue()), 0, 32);
    }

    public static function isProvider(\Closure $provider): bool
    {
        return (new \ReflectionFunction($provider))->getClosureThis() instanceof self;
    }

    public function get(int $until = PHP_INT_MAX): string
    {
        $now = time();
        $held = $this->held?->getValue();
        if ($held && $now < $held['since']) {
            $held = null; // This process's clock moved back past the sign-in.
        } elseif (!$held || $now >= $held['renew']) {
            $held = self::usable($this->read(), $now) ?? self::usable($held, $now);
        }
        if ($held && $now < $held['renew']) {
            // A peer's clock can be up to a minute ahead. Track rollback against our own clock.
            $held['since'] = min($now, $held['since']);
            $this->held = new \SensitiveParameterValue($held);
            return $held['value'];
        }
        if ($held && $now < $held['until']) {
            // Other processes keep using this token while one renews it, or while Flint can't answer.
            $this->write(['renew' => min($held['until'], $now + 30)] + $held);
        }
        for ($tries = 0; ; $tries++) {
            try {
                $params = ($this->request)();
                // Count from before the request, so a slow answer can't stretch the token's life.
                $now = time();
                $token = $this->signIn($params, max(0, Engine::left($until)));
                $life = $token->expires_in;
                // Leave five minutes for a call that retries, and never hold a token over ten.
                $this->write(['value' => $token->access_token, 'since' => $now, 'until' => $now + $life - 60,
                    'renew' => $now + (int) min(600, max($life / 2, $life - 300))]);
                return $token->access_token;
            } catch (FlintException $e) {
                $now = time();
                if ($held && $now < $held['until'] && $now >= $held['since']) {
                    return $held['value'];
                }
                if ($tries || $e->retry !== 'same_request' || $e->status === 429 || hrtime(true) >= $until) {
                    throw $e;
                }
            }
        }
    }

    private function signIn(#[\SensitiveParameter] array $params, int $remaining): object
    {
        try {
            $token = $this->client->with(deadlineMs: min(10_000, $remaining))->oauth->exchangeToken($params);
        } catch (FlintException $e) {
            if ($e->errorCode === 'deadline_exceeded' && $remaining <= 10_000) {
                throw $e; // Engine reports the outer call's limit, with no API request sent.
            }
            throw self::failed('Flint sign-in failed. ' . $e->getMessage(), $e);
        }
        $matches = isset($params['mode']) ? $token->mode === $params['mode'] && !$token->merchant_id
            : $token->workload_identity_id === $params['workload_identity_id'];
        if (!$matches || !is_string($token->access_token) || !preg_match('/^[!-~]+$/D', $token->access_token)
            || !is_int($token->expires_in) || $token->expires_in <= 0) {
            throw self::failed('Flint sign-in returned no usable token for this identity.');
        }
        return $token;
    }

    /** Every sign-in failure happens before the API call leaves, so nothing was applied. */
    public static function failed(string $message, #[\SensitiveParameter] ?FlintException $cause = null): FlintException
    {
        $transient = $cause && ($cause->status === null || $cause->status === 429 || $cause->status >= 500);
        return new FlintException('credential_error', $message, 'not_applied', $transient ? 'same_request' : 'none',
            $cause?->status, $cause?->requestId, error: $cause?->error, headers: $cause?->headers);
    }

    public static function jwt(#[\SensitiveParameter] \Closure $get, string $label): string
    {
        try {
            $token = $get();
        } catch (\Throwable $e) {
            // Provider messages can contain credentials. Anonymous class names include file paths.
            $class = new \ReflectionClass($e);
            $code = (string) $e->getCode();
            $reason = preg_match('/^E[A-Z]+$/D', $code) ? $code : ($class->isAnonymous() ? 'Error' : $class->getShortName());
            throw self::failed("$label failed with $reason.");
        }
        $token = is_string($token) ? trim($token) : '';
        return strlen($token) <= 8192 && preg_match('/^[\w-]+\.[\w-]+\.[\w-]+$/D', $token) ? $token : throw self::failed("$label didn't return a JWT.");
    }

    private static function usable(#[\SensitiveParameter] mixed $held, int $now): ?array
    {
        return is_array($held) && isset($held['value'], $held['since'], $held['renew'], $held['until'])
            && is_string($held['value']) && preg_match('/^[!-~]+$/D', $held['value'])
            && is_int($held['since']) && is_int($held['until']) && is_int($held['renew'])
            && $now >= $held['since'] - 60 && $now < max($held['until'], $held['renew']) ? $held : null;
    }

    private function read(): mixed
    {
        try {
            $text = $this->cache?->get($this->name);
            if (is_string($text) && $this->secret) {
                $raw = base64_decode($text, true);
                if ($raw === false || strlen($raw) <= 28) {
                    return null;
                }
                $text = openssl_decrypt(substr($raw, 28), 'aes-256-gcm', $this->secret->getValue(), OPENSSL_RAW_DATA,
                    substr($raw, 0, 12), substr($raw, 12, 16), $this->name);
            }
            return is_string($text) ? json_decode($text, true) : null;
        } catch (\Throwable) {
            return null; // A broken cache must not stop a payment. Sign in instead.
        }
    }

    private function write(#[\SensitiveParameter] array $held): void
    {
        $this->held = new \SensitiveParameterValue($held);
        try {
            if (!$this->cache) {
                return;
            }
            $text = json_encode($held, JSON_THROW_ON_ERROR);
            if ($this->secret) {
                $text = openssl_encrypt($text, 'aes-256-gcm', $this->secret->getValue(), OPENSSL_RAW_DATA, $iv = random_bytes(12), $tag, $this->name);
                $text = base64_encode($iv . $tag . $text);
            }
            $this->cache->set($this->name, $text, max(1, $held['until'] - time()));
        } catch (\Throwable) {
            // As above. The next request signs in again.
        }
    }
}
