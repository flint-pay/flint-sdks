<?php

declare(strict_types=1);

namespace Flint\Http;

/** One attempt. A transport must neither retry nor follow redirects. */
final readonly class Request implements \JsonSerializable
{
    use \Flint\Core\PrivateData;

    public function jsonSerialize(): array
    {
        return $this->__debugInfo();
    }

    /** @param array<string, string> $headers */
    public function __construct(
        public string $method,
        #[\SensitiveParameter] public string $url,
        #[\SensitiveParameter] public array $headers,
        #[\SensitiveParameter] public ?string $body,
        public int $timeoutMs,
        public bool $stream = false,
        public ?\Closure $signal = null,
    ) {}
}
