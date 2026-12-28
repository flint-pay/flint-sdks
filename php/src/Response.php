<?php

declare(strict_types=1);

namespace Flint;

/** Facts about the Flint response, including on a download redirect. */
final class Response
{
    public readonly ?string $requestId;
    public readonly ?string $apiVersion;
    public readonly bool $replayed;

    /** @var list<Model\ResponseWarning> */
    public array $warnings = [];

    /** @internal @param array<string, string> $headers */
    public function __construct(
        public readonly int $status,
        public readonly array $headers,
        public readonly ?string $idempotencyKey,
    ) {
        $this->requestId = self::requestId($headers['x-request-id'] ?? null);
        $this->apiVersion = $headers['flint-version'] ?? null;
        $this->replayed = ($headers['idempotency-replayed'] ?? '') === 'true';
    }

    /** @internal */
    public static function requestId(mixed $id): ?string
    {
        return is_string($id) && preg_match('/^req_[0-7][0-9A-HJKMNP-TV-Z]{25}$/D', $id) ? $id : null;
    }

    public function response(): self
    {
        return $this;
    }
}
