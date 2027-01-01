<?php

declare(strict_types=1);

namespace Flint\Core;

use Flint\FlintException;
use Flint\Http\Request;

/** @internal */
final class SigningKeys
{
    use PrivateData;

    public function __construct(private Engine $api) {}

    public function get(string $kid): ?string
    {
        $issuer = $this->api->issuer;
        $cache = $this->api->cache;
        $now = time();
        $entry = $seal = null;
        try {
            // Public keys need no sign-in, and a token that changes every few minutes would leave a new file behind each time.
            if (!$cache && $this->api->apiKey && !TokenSource::isProvider($this->api->apiKey)) {
                $key = Wire::header(($this->api->apiKey)());
                $seal = preg_match('/^f[cpwm]at_/', $key) ? null : hash_hmac('sha256', "Flint webhook keys: $issuer", $key, true);
            }
            $name = 'flint_jwks_' . substr(hash('sha256', $seal ?? $issuer), 0, 32);
            $path = sys_get_temp_dir() . '/' . $name;
            if ($cache) {
                $entry = $cache->get($name);
            } elseif ($seal && is_file($path) && !is_link($path)) {
                $text = file_get_contents($path, length: 1_048_576);
                if ($text && hash_equals(hash_hmac('sha256', substr($text, 64), $seal), substr($text, 0, 64))) {
                    $entry = json_decode(substr($text, 64), true);
                }
            }
        } catch (\Throwable) {
            // A broken cache must not prevent verification with fresh keys.
        }
        if (isset($entry['keys'][$kid]) && $entry['expires'] > $now) {
            return $entry['keys'][$kid];
        }
        if ($entry && !isset($entry['keys'][$kid]) && $entry['fetched'] > $now - 60) {
            if (!empty($entry['failed'])) {
                self::unavailable();
            }
            return null;
        }
        try {
            $reply = ($this->api->transport)(new Request('GET', "$issuer/.well-known/jwks.json",
                ['user-agent' => Engine::USER_AGENT], null, 3000));
            $keys = [];
            $set = $reply->status === 200 ? json_decode($reply->text()) : null;
            foreach ($set->keys ?? [] as $jwk) {
                if (($jwk->kty ?? '') !== 'EC' || ($jwk->crv ?? '') !== 'P-256' || ($jwk->alg ?? 'ES256') !== 'ES256'
                    || ($jwk->use ?? 'sig') !== 'sig' || !is_string($jwk->kid ?? null) || $jwk->kid === '') {
                    continue;
                }
                if (isset($keys[$jwk->kid])) {
                    self::unavailable();
                }
                // SubjectPublicKeyInfo for an uncompressed P-256 point.
                $point = hex2bin('3059301306072a8648ce3d020106082a8648ce3d03010703420004');
                foreach (['x', 'y'] as $axis) {
                    $value = base64_decode(strtr($jwk->$axis ?? '', '-_', '+/'), true);
                    if (strlen($value) !== 32) {
                        self::unavailable();
                    }
                    $point .= $value;
                }
                $pem = "-----BEGIN PUBLIC KEY-----\n" . chunk_split(base64_encode($point), 64, "\n") . "-----END PUBLIC KEY-----\n";
                if (openssl_pkey_get_public($pem)) {
                    $keys[$jwk->kid] = $pem;
                }
            }
            if (!$keys) {
                self::unavailable();
            }
            $control = $reply->headers['cache-control'] ?? '';
            $life = preg_match('/(?:^|,)\s*max-age=(\d+)/i', $control, $m) && !preg_match('/no-store|no-cache/i', $control)
                ? max(0, min(86400, (int) $m[1]) - max(0, (int) ($reply->headers['age'] ?? 0))) : 0;
            $entry = ['keys' => $keys, 'expires' => $now + $life, 'fetched' => $now];
        } catch (\Throwable) {
            $entry = ['failed' => true, 'keys' => $entry['keys'] ?? [], 'expires' => $entry['expires'] ?? 0, 'fetched' => $now];
        }
        try {
            if ($cache) {
                $cache->set($name, $entry, max(60, $entry['expires'] - $now));
            } elseif ($seal && ($draft = tempnam(sys_get_temp_dir(), 'flint'))) {
                $json = json_encode($entry, JSON_THROW_ON_ERROR);
                file_put_contents($draft, hash_hmac('sha256', $json, $seal) . $json);
                rename($draft, $path);
            }
        } catch (\Throwable) {
            // A read-only temp directory only costs an extra download.
        }
        if (isset($entry['failed'])) {
            self::unavailable($reply->headers ?? null);
        }
        return $keys[$kid] ?? null;
    }

    private static function unavailable(#[\SensitiveParameter] ?array $headers = null): never
    {
        throw new FlintException('webhook_keys_unavailable', "Flint's webhook signing keys could not be loaded.", headers: $headers);
    }
}
