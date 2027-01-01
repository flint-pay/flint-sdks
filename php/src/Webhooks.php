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
     * @param string|\Stringable|null $body
     * @param array<string, string|list<string>>|null $headers
     */
    public function verify(
        #[\SensitiveParameter] ?object $request = null,
        string|array|null $endpointId = null,
        #[\SensitiveParameter] string|array|null $secret = null,
        #[\SensitiveParameter] mixed $body = null,
        #[\SensitiveParameter] ?array $headers = null,
    ): WebhookEvent {
        try {
            ($endpointId === null) !== ($secret === null) || self::invalid('Pass either endpointId or secret.');
            $body = $body instanceof \Stringable ? (string) $body : $body;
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
            is_string($body) || self::invalid('Pass the raw request body as a string or bytes, before parsing it.');
            preg_match('/^whev_[^\s,]+$/D', $id) || self::invalid("The webhook-id header is missing or isn't a Flint event ID.");
            $secret !== null ? self::hmac($h, $body, (array) $secret) : $this->jwt($h, $body, (array) $endpointId);
            $raw = json_decode($body);
            if (($raw->webhook_event_id ?? null) !== $id || !is_string($raw->event_type ?? null) || $raw->event_type === ''
                || !is_string($raw->api_version ?? null) || !preg_match('/^\d{4}-\d\d-\d\d$/D', $raw->api_version)) {
                self::invalid("The signed body isn't the Flint event named in webhook-id.");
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
                $message = !$error instanceof FlintException ? 'The verified event could not be read from Flint.'
                    : (preg_match('/^[A-Z]/', $error->errorCode)
                        ? "The verified event could not be read from Flint: {$error->getMessage()} ($error->errorCode)" : $error->getMessage());
                throw new FlintException('webhook_read_failed', $message,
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
        preg_match('/^\d+$/D', $at) || self::invalid();
        $age = time() - (int) $at;
        abs($age) <= 300 || self::invalidAge($age);
        foreach ($secrets as $secret) {
            if (!preg_match('/^whsec_([a-zA-Z0-9+\/]+={0,2})$/D', $secret, $m) || !($key = base64_decode($m[1], true))) {
                self::invalid("The webhook secret isn't complete. Copy the whole value that starts with whsec_.");
            }
            $expected = hash_hmac('sha256', $h['webhook-id'] . ".$at." . $body, $key, true);
            foreach (preg_split('/\s+/', $h['webhook-signature'] ?? '') as $candidate) {
                if (str_starts_with($candidate, 'v1,') && hash_equals($expected, base64_decode(substr($candidate, 3), true) ?: '')) {
                    return;
                }
            }
        }
        self::invalid("No signature matches this secret and body. Check the endpoint's secret, and pass the exact bytes you received.");
    }

    private function jwt(#[\SensitiveParameter] array $h, #[\SensitiveParameter] string $body, array $endpoints): void
    {
        $auth = $h['authorization'] ?? self::invalid('The Authorization header did not reach PHP. On Apache CGI, enable CGIPassAuth On.');
        $malformed = "The Authorization header isn't a Flint webhook signature.";
        preg_match('/^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/iD', $auth, $m) || self::invalid($malformed);
        $decode = static fn ($part) => base64_decode(strtr($part, '-_', '+/'), true);
        $head = json_decode($decode($m[1]) ?: '');
        $signature = $decode($m[3]) ?: '';
        if (($head->alg ?? null) !== 'ES256' || ($head->typ ?? null) !== 'flint-webhook+jwt'
            || !is_string($head->kid ?? null) || $head->kid === '' || property_exists($head, 'crit')
            || property_exists($head, 'b64') || strlen($signature) !== 64) {
            self::invalid($malformed);
        }
        $issuer = $this->api->issuer;
        $key = (new SigningKeys($this->api))->get($head->kid)
            ?? self::invalid("No signing key at $issuer matches this delivery. If the endpoint is in another Flint environment, set webhookIssuer.");
        // OpenSSL expects a DER sequence of two positive integers. JWT uses fixed-width R || S.
        $der = '';
        foreach (str_split($signature, 32) as $integer) {
            $integer = ltrim($integer, "\0");
            if ($integer === '' || ord($integer[0]) >= 128) {
                $integer = "\0" . $integer;
            }
            $der .= "\x02" . chr(strlen($integer)) . $integer;
        }
        $badSignature = "The signature isn't valid for $issuer.";
        openssl_verify("$m[1].$m[2]", "\x30" . chr(strlen($der)) . $der, $key, OPENSSL_ALGO_SHA256) === 1 || self::invalid($badSignature);
        $claims = json_decode($decode($m[2]));
        ($claims->iss ?? null) === $issuer || self::invalid($badSignature);
        $aud = $claims->aud ?? null;
        is_string($aud) && $aud !== '' || self::invalid();
        in_array($aud, $endpoints, true) || self::invalid(preg_match('/^whep_[\w-]+$/D', $aud)
            ? "This delivery is for endpoint $aud. Add it to endpointId if you expect it." : null);
        $endpoint = $h['flint-webhook-endpoint-id'] ?? $h['x-flint-webhook-endpoint-id'] ?? null;
        $endpoint === $aud || self::invalid("The Flint-Webhook-Endpoint-Id header doesn't match the signature.");
        $iat = $claims->iat ?? null;
        $exp = $claims->exp ?? null;
        $now = time();
        is_int($iat) && $iat > 0 && ($h['webhook-timestamp'] ?? null) === (string) $iat || self::invalid();
        is_int($exp) && $exp > $iat && $exp - $iat <= 300 || self::invalid();
        $iat <= $now + 60 && $exp > $now - 60 || self::invalidAge($now - $iat);
        !property_exists($claims, 'nbf') || (is_int($claims->nbf) && $claims->nbf <= $now + 60) || self::invalid();
        str_starts_with($claims->jti ?? '', 'watt_') && !property_exists($claims, 'sub') || self::invalid();
        $digest = rtrim(strtr(base64_encode(hash('sha256', $body, true)), '+/', '-_'), '=');
        is_string($claims->body_sha256 ?? null) && hash_equals($digest, $claims->body_sha256)
            || self::invalid("The body doesn't match the signature. Pass the exact bytes you received, without parsing or re-encoding them.");
    }

    private static function invalidAge(int $age): never
    {
        self::invalid($age < 0 ? 'This delivery was signed ' . -$age . " seconds in the future. Check your server's clock."
            : "This delivery was signed $age seconds ago, so its signature has expired. Check for a delay before your handler, or a wrong server clock.");
    }

    private static function invalid(?string $message = null): never
    {
        throw new FlintException('webhook_invalid', $message ?? 'The webhook delivery could not be verified.');
    }
}
