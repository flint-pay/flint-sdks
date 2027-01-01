<?php

declare(strict_types=1);

namespace Flint\Core;

use Flint\FlintException;

/** @internal */
final class Wire
{
    public static function origin(#[\SensitiveParameter] string $url, bool $issuer = false): string
    {
        $parts = parse_url($url);
        if (!isset($parts['host']) || !in_array($parts['scheme'] ?? '', ['http', 'https'], true)
            || array_intersect(['user', 'pass', 'query', 'fragment'], array_keys($parts))
            || preg_match('/[\\\\\x00-\x20]/', $url) || ($issuer && trim($parts['path'] ?? '', '/') !== '')) {
            FlintException::invalid('Use an HTTP URL without credentials, a query, or a fragment.');
        }
        return rtrim($url, '/');
    }

    public static function header(#[\SensitiveParameter] mixed $value): string
    {
        if (!is_string($value) || trim($value) === '' || preg_match('/[\x00\r\n]/', $value)) {
            FlintException::invalid('Pass a nonempty header value without line breaks.');
        }
        return $value;
    }

    public static function credential(#[\SensitiveParameter] mixed $token): \Closure
    {
        if (!$token instanceof \Closure) {
            self::header($token);
        } elseif (TokenSource::isProvider($token)) {
            return $token; // Only the built-in provider takes the call's time limit.
        }
        // Debuggers can inspect a closure's captured variables.
        $wrapped = new \SensitiveParameterValue($token);
        return static function () use ($wrapped) {
            $value = $wrapped->getValue();
            return $value instanceof \Closure ? $value() : $value;
        };
    }

    public static function route(string $method, #[\SensitiveParameter] string $path): array
    {
        if (!preg_match('/^[A-Z]+$/D', $method) || in_array($method, ['CONNECT', 'TRACE', 'TRACK'], true)
            || !preg_match('~^/(?!/)~', $path) || preg_match('/[\\\\#\x00-\x20]/', $path)) {
            FlintException::invalid('Use an HTTP method and an API path starting with one slash, without a fragment.');
        }
        $path = preg_replace_callback('/%[0-9a-f]{2}/i', static fn ($m) =>
            preg_match('/^[a-z0-9._~-]$/i', rawurldecode($m[0])) ? rawurldecode($m[0]) : $m[0], explode('?', $path, 2)[0]);
        if (preg_match('~(?:^|/)\.{1,2}(?:/|$)~', $path)) {
            FlintException::invalid('The API path cannot contain dot segments.');
        }
        $route = "$method $path";
        if (isset(Routes::ALL[$route])) {
            return Routes::ALL[$route];
        }
        foreach (Routes::ALL as $pattern => $op) {
            if (str_contains($pattern, '{') && preg_match('~^' . preg_replace('/\{\w+\}/', '[^/]+', $pattern) . '$~D', $route)) {
                return $op;
            }
        }
        return ['kind' => 'json', 'key' => 'unknown', 'body' => in_array($method, ['GET', 'HEAD', 'DELETE']) ? null : 'json'];
    }

    public static function key(?string $key, string $policy): ?string
    {
        if ($key === null && $policy === 'required') {
            FlintException::invalid('Save an idempotencyKey for this business action before sending.');
        }
        if ($key === null && $policy === 'optional') {
            $bytes = random_bytes(16);
            $bytes[6] = chr((ord($bytes[6]) & 15) | 64);
            $bytes[8] = chr((ord($bytes[8]) & 63) | 128);
            return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($bytes), 4));
        }
        if ($key !== null && !preg_match('/^[ -~]{1,255}$/D', trim($key, " \t"))) {
            FlintException::invalid('idempotencyKey must contain 1 to 255 printable ASCII characters. Encode other text first with rawurlencode.');
        }
        return $key;
    }

    public static function form(#[\SensitiveParameter] array $fields, array $comma = []): string
    {
        $pairs = [];
        foreach ($fields as $name => $value) {
            $parts = [];
            foreach (is_array($value) ? $value : [$value] as $item) {
                $item = self::scalar($item, $name);
                if (!is_scalar($item)) {
                    FlintException::invalid('Query and form parameters must use scalar values.');
                }
                $parts[] = is_string($item) ? $item : self::encode($item);
            }
            foreach ($parts && in_array($name, $comma, true) ? [implode(',', $parts)] : $parts as $part) {
                $pairs[] = urlencode((string) $name) . '=' . urlencode($part);
            }
        }
        return str_replace('%2A', '*', implode('&', $pairs));
    }

    private static function scalar(#[\SensitiveParameter] mixed $value, string|int $name): mixed
    {
        if ($value instanceof \DateTimeInterface) {
            return $value->format('Y-m-d\TH:i:s.uP');
        }
        if ((is_int($value) || is_float($value)) && (!is_finite($value) || abs($value) > 9007199254740991
            || ($name === 'amount' && floor($value) != $value))) {
            FlintException::invalid('Use finite numbers and safe integers for amounts in minor units.');
        }
        return $value;
    }

    public static function json(#[\SensitiveParameter] array $fields, mixed $type): string
    {
        return self::encode(self::normalize($fields, $type, 0));
    }

    private static function normalize(#[\SensitiveParameter] mixed $value, mixed $type, int $depth, string|int $name = ''): mixed
    {
        if ($depth > 512) {
            FlintException::invalid('The request could not be encoded.');
        }
        // User code can switch coroutines. Resolve it before changing the
        // process-wide serialize_precision setting for the final JSON encode.
        // Carbon is JsonSerializable too, and apps can change its JSON format.
        if ($value instanceof \JsonSerializable && !$value instanceof \DateTimeInterface) {
            try {
                $serialized = $value->jsonSerialize();
            } catch (\Throwable) {
                FlintException::invalid('The request could not be encoded.');
            }
            if ($serialized !== $value) {
                return self::normalize($serialized, $type, $depth + 1, $name);
            }
            $value = (object) get_object_vars($value);
        }
        if (!is_array($value) && !$value instanceof \stdClass) {
            return self::scalar($value, $name);
        }
        while (is_string($type)) {
            $type = Containers::TYPES[$type];
        }
        if (isset($type['@'])) {
            $tag = ((array) $value)[$type['@']] ?? null;
            $branch = is_string($tag) ? ($type['cases'][$tag] ?? null) : null;
            return self::normalize($value, $branch ?? [], $depth + 1, $name);
        }
        $object = is_object($value) || (is_array($type) && !isset($type[0])) || !array_is_list($value);
        $fields = [];
        foreach ($value as $key => $item) {
            $child = $object ? ($type[$key] ?? $type['*'] ?? null) : ($type[0] ?? null);
            $fields[$key] = self::normalize($item, $child, $depth + 1, $key);
        }
        return $object ? (object) $fields : $fields;
    }

    private static function encode(#[\SensitiveParameter] mixed $value): string
    {
        $previous = ini_set('serialize_precision', '-1');
        try {
            return json_encode($value, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        } catch (\Throwable) {
            FlintException::invalid('The request could not be encoded.');
        } finally {
            if ($previous !== false) {
                ini_set('serialize_precision', $previous);
            }
        }
    }
}
