<?php

declare(strict_types=1);

namespace Flint;

use Flint\Core\{Engine, Events, SigningKeys};

final class Webhooks
{
    /** @internal */
    public function __construct(private readonly Engine $api) {}

    /**
     * @param string|list<string>|null $endpointId
     * @param string|list<string>|null $secret
     * @param array<string, string|list<string>>|null $headers
     */
    public function verify(
        #[\SensitiveParameter] ?object $request = null,
        string|array|null $endpointId = null,
        #[\SensitiveParameter] string|array|null $secret = null,
        #[\SensitiveParameter] ?string $body = null,
        #[\SensitiveParameter] ?array $headers = null,
    ): WebhookEvent {
        try {
            if (($endpointId === null) === ($secret === null)) {
                self::invalid();
            }
            if ($request && method_exists($request, 'getContent')) {
                $body = $request->getContent();
                $headers = $request->headers->all();
            } elseif ($request && method_exists($request, 'getBody')) {
                $body = (string) $request->getBody();
                $headers = $request->getHeaders();
            } elseif ($request) {
                $body = $request->get_body();
                $headers = $request->get_headers();
            } elseif ($body === null && $headers === null) {
                $body = file_get_contents('php://input');
                $headers = function_exists('getallheaders') ? getallheaders() : [];
                if (!$headers) {
                    foreach ($_SERVER as $name => $value) {
                        if (str_starts_with($name, 'HTTP_')) {
                            $headers[substr($name, 5)] = $value;
                        }
                    }
                }
            }
            $h = [];
            foreach ($headers ?? [] as $key => $values) {
                $key = strtolower(str_replace('_', '-', $key));
                $h[$key] = implode(' ', [...(isset($h[$key]) ? [$h[$key]] : []), ...(array) $values]);
            }
            $id = $h['webhook-id'] ?? '';
            if (!is_string($body) || !preg_match('/^whev_[^\s,]+$/D', $id)) {
                self::invalid();
            }
            if ($secret !== null) {
                self::hmac($h, $body, (array) $secret);
            } else {
                $this->jwt($h, $body, (array) $endpointId);
            }
            $raw = json_decode($body);
            if (($raw->webhook_event_id ?? null) !== $id || !is_string($raw->event_type ?? null) || $raw->event_type === ''
                || !is_string($raw->api_version ?? null) || !preg_match('/^\d{4}-\d\d-\d\d$/D', $raw->api_version)) {
                self::invalid();
            }
        } catch (FlintException $error) {
            throw $error;
        } catch (\Throwable) {
            self::invalid();
        }
        $event = new WebhookEvent($raw);
        if (!array_key_exists($raw->event_type, Events::TYPES) || self::compatible($raw)) {
            if (is_object($raw->data->object ?? null)) {
                return $event;
            }
        } else {
            try {
                $read = $this->api->readEvent($id);
                $current = $read->jsonSerialize();
            } catch (\Throwable $error) {
                throw new FlintException('webhook_read_failed', 'The verified event could not be read from Flint.',
                    error: $event, event: $event, headers: $error instanceof FlintException ? $error->headers : null);
            }
            if (($current->webhook_event_id ?? null) === $id && ($current->event_type ?? null) === $raw->event_type
                && !empty($raw->event_source) && ($current->event_source ?? null) === $raw->event_source
                && is_object($current->data->object ?? null) && self::compatible($current)) {
                return new WebhookEvent($current);
            }
        }
        throw new FlintException('webhook_version_mismatch', "The verified event is unavailable in this SDK's shape.",
            error: $event, event: $event, headers: isset($read) ? $read->response()->headers : null);
    }

    private static function compatible(object $event): bool
    {
        $date = $event->api_version ?? null;
        if ($date === Client::API_VERSION) {
            return true;
        }
        if (!is_string($date) || !isset(Events::RELEASES[$date])) {
            return false;
        }
        foreach (Events::RELEASES as $release => $changes) {
            if ($release > min($date, Client::API_VERSION) && $release <= max($date, Client::API_VERSION)
                && in_array($event->event_type, $changes, true)) {
                return false;
            }
        }
        return true;
    }

    private static function hmac(#[\SensitiveParameter] array $h, #[\SensitiveParameter] string $body, #[\SensitiveParameter] array $secrets): void
    {
        $at = $h['webhook-timestamp'] ?? '';
        if (!preg_match('/^\d+$/D', $at) || abs(time() - (int) $at) > 300) {
            self::invalid();
        }
        foreach ($secrets as $secret) {
            if (!preg_match('/^whsec_([a-zA-Z0-9+\/]+={0,2})$/D', $secret, $m) || !($key = base64_decode($m[1], true))) {
                self::invalid();
            }
            $expected = hash_hmac('sha256', $h['webhook-id'] . ".$at." . $body, $key, true);
            foreach (preg_split('/\s+/', $h['webhook-signature'] ?? '') as $candidate) {
                if (str_starts_with($candidate, 'v1,') && hash_equals($expected, base64_decode(substr($candidate, 3), true) ?: '')) {
                    return;
                }
            }
        }
        self::invalid();
    }

    private function jwt(#[\SensitiveParameter] array $h, #[\SensitiveParameter] string $body, array $endpoints): void
    {
        if (!isset($h['authorization'])) {
            throw new FlintException('webhook_invalid', 'The Authorization header did not reach PHP. On Apache CGI, enable CGIPassAuth On.');
        }
        if (!preg_match('/^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/iD', $h['authorization'], $m)) {
            self::invalid();
        }
        $decode = static fn ($part) => base64_decode(strtr($part, '-_', '+/'), true);
        $head = json_decode($decode($m[1]));
        $signature = $decode($m[3]);
        if (($head->alg ?? null) !== 'ES256' || ($head->typ ?? null) !== 'flint-webhook+jwt'
            || !is_string($head->kid ?? null) || $head->kid === '' || property_exists($head, 'crit')
            || property_exists($head, 'b64') || strlen($signature) !== 64) {
            self::invalid();
        }
        $key = (new SigningKeys($this->api))->get($head->kid);
        // OpenSSL expects a DER sequence of two positive integers. JWT uses fixed-width R || S.
        $der = '';
        foreach (str_split($signature, 32) as $integer) {
            $integer = ltrim($integer, "\0");
            if ($integer === '' || ord($integer[0]) >= 128) {
                $integer = "\0" . $integer;
            }
            $der .= "\x02" . chr(strlen($integer)) . $integer;
        }
        if (!$key || openssl_verify("$m[1].$m[2]", "\x30" . chr(strlen($der)) . $der, $key, OPENSSL_ALGO_SHA256) !== 1) {
            self::invalid();
        }
        $claims = json_decode($decode($m[2]));
        $endpoint = $h['flint-webhook-endpoint-id'] ?? $h['x-flint-webhook-endpoint-id'] ?? null;
        $iat = $claims->iat ?? null;
        $exp = $claims->exp ?? null;
        $digest = rtrim(strtr(base64_encode(hash('sha256', $body, true)), '+/', '-_'), '=');
        if (($claims->iss ?? null) !== $this->api->issuer || !is_string($endpoint) || $endpoint === ''
            || ($claims->aud ?? null) !== $endpoint || !in_array($endpoint, $endpoints, true)
            || !is_int($iat) || $iat <= 0 || $iat > time() + 60 || ($h['webhook-timestamp'] ?? null) !== (string) $iat
            || !is_int($exp) || $exp <= time() - 60 || $exp <= $iat || $exp - $iat > 300
            || (property_exists($claims, 'nbf') && (!is_int($claims->nbf) || $claims->nbf > time() + 60))
            || !str_starts_with($claims->jti ?? '', 'watt_') || property_exists($claims, 'sub')
            || !hash_equals($digest, $claims->body_sha256 ?? '')) {
            self::invalid();
        }
    }

    private static function invalid(): never
    {
        throw new FlintException('webhook_invalid', 'The webhook delivery could not be verified.');
    }
}
