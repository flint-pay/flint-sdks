<?php

declare(strict_types=1);

namespace Flint\Core;

use Flint\FlintException;
use Flint\FlintObject;
use Flint\Http\Curl;
use Flint\Http\Request;
use Flint\Http\Response;
use Flint\Webhooks;

/** @internal */
abstract class BaseClient
{
    use PrivateData;

    protected const SERVICES = [];
    private Engine $api;
    private array $services = [];
    private bool $bound = false;

    /**
     * @param string|(\Closure(): string)|null $apiKey Omit to read FLINT_API_KEY.
     * @param (\Closure(Request): Response)|null $transport Sends one HTTP attempt.
     * @param object|null $cache A PSR-16 cache for webhook signing keys.
     */
    public function __construct(
        #[\SensitiveParameter] string|\Closure|Omitted|null $apiKey = Omitted::Value,
        string $baseUrl = 'https://api.withflintpay.com',
        int $maxRetries = 2,
        ?int $timeoutMs = null,
        ?int $deadlineMs = null,
        ?\Closure $transport = null,
        ?object $cache = null,
        string $webhookIssuer = 'https://api.withflintpay.com',
    ) {
        if ($apiKey === Omitted::Value) {
            $apiKey = $_SERVER['FLINT_API_KEY'] ?? (getenv('FLINT_API_KEY') ?: null);
        }
        if ($apiKey === null || (is_string($apiKey) && trim($apiKey) === '')) {
            FlintException::invalid('Pass a nonempty apiKey or set FLINT_API_KEY on the server.');
        }
        $this->api = new Engine(Wire::origin($baseUrl), Wire::origin($webhookIssuer, true),
            $transport ?? (new Curl())->send(...), $cache);
        $this->api->apiKey = Wire::credential($apiKey);
        $this->api->limits($maxRetries, $timeoutMs, $deadlineMs);
    }

    /**
     * @param (\Closure(Request): Response)|null $transport
     * @param object|null $cache A PSR-16 cache for webhook signing keys.
     */
    public static function withoutKey(
        string $baseUrl = 'https://api.withflintpay.com',
        ?\Closure $transport = null,
        ?object $cache = null,
        string $webhookIssuer = 'https://api.withflintpay.com',
    ): static {
        $client = new static('-', $baseUrl, transport: $transport, cache: $cache, webhookIssuer: $webhookIssuer);
        $client->api->apiKey = null;
        return $client;
    }

    /** @internal Bind the token source and the context together, including on derived clients. */
    public function forInstall(TokenSource $source, string $merchant, string $mode, ?string $sandbox): static
    {
        $client = $this->with(token: $source->get(...), merchantId: $merchant, mode: $mode, sandboxId: $sandbox);
        $client->bound = true;
        return $client;
    }

    /**
     * @param 'test'|'live'|null $mode
     * @param array<string, string> $headers
     * @param (\Closure(): bool)|null $signal Returns true to cancel the call.
     */
    public function with(
        #[\SensitiveParameter] string|\Closure|Omitted|null $token = Omitted::Value,
        string|Omitted|null $merchantId = Omitted::Value,
        string|Omitted|null $mode = Omitted::Value,
        string|Omitted|null $sandboxId = Omitted::Value,
        ?int $maxRetries = null,
        ?int $timeoutMs = null,
        ?int $deadlineMs = null,
        #[\SensitiveParameter] array $headers = [],
        ?\Closure $signal = null,
    ): static {
        if ($this->bound && ($token !== Omitted::Value || $merchantId !== Omitted::Value ||
            $mode !== Omitted::Value || $sandboxId !== Omitted::Value)) {
            FlintException::invalid("A merchant client's credential, merchant, mode and sandbox are fixed.");
        }
        $client = clone $this;
        $client->services = [];
        $api = $client->api = clone $this->api;
        $api->limits($maxRetries, $timeoutMs, $deadlineMs);
        $api->signal = $signal ?? $api->signal;
        if ($token !== Omitted::Value) {
            $api->credential = Wire::credential($token);
        }
        foreach ($headers as $name => $value) {
            $name = strtolower($name);
            if ($this->bound && in_array($name, ['flint-merchant-id', 'flint-mode', 'flint-sandbox-id'], true)) {
                FlintException::invalid("A merchant client's context headers are fixed.");
            }
            if (!preg_match('/^[a-z0-9_-]+$/D', $name) || in_array($name, [
                'authorization', 'flint-version', 'idempotency-key', 'host', 'expect', 'content-length', 'transfer-encoding',
            ], true)) {
                FlintException::invalid('Use the request options for credentials, API version, and idempotency.');
            }
            $api->headers[$name] = Wire::header($value);
        }
        foreach (['flint-merchant-id' => $merchantId, 'flint-mode' => $mode, 'flint-sandbox-id' => $sandboxId] as $name => $value) {
            if ($value === null) {
                unset($api->headers[$name]);
            } elseif ($value !== Omitted::Value) {
                $api->headers[$name] = Wire::header($value);
            }
        }
        return $client;
    }

    /**
     * @param array<string, mixed>|null $body
     * @param array<string, mixed> $query
     * @return FlintObject|\Flint\Response|\Flint\EventStream|\Flint\Download
     */
    public function request(
        string $method,
        #[\SensitiveParameter] string $path,
        #[\SensitiveParameter] ?array $body = null,
        #[\SensitiveParameter] array $query = [],
        ?string $idempotencyKey = null,
        ?string $version = null,
        ?int $maxRetries = null,
    ): object {
        $verb = strtoupper($method);
        $op = Wire::route($verb, $path);
        $op['raw'] = true;
        return $this->api->execute($op, $verb, $path, $body, $query, $idempotencyKey, $version, $maxRetries);
    }

    public function __get(string $name): object
    {
        $class = $name === 'webhooks' ? Webhooks::class : (static::SERVICES[$name] ?? throw new \LogicException('Unknown Flint service.'));
        return $this->services[$name] ??= new $class($this->api);
    }
}
