<?php

declare(strict_types=1);

namespace Flint;

final class FlintException extends \RuntimeException implements \JsonSerializable
{
    /**
     * @internal
     * @param 'not_applied'|'unknown' $outcome
     * @param 'same_request'|'after_refresh'|'none' $retry
     * @param array<string, string>|null $headers
     */
    public function __construct(
        public readonly string $errorCode,
        string $message,
        public readonly string $outcome = 'not_applied',
        public readonly string $retry = 'none',
        public readonly ?int $status = null,
        public readonly ?string $requestId = null,
        public readonly ?string $idempotencyKey = null,
        #[\SensitiveParameter] public readonly ?string $param = null,
        #[\SensitiveParameter] public readonly ?string $nextSteps = null,
        #[\SensitiveParameter] public readonly ?FlintObject $error = null,
        #[\SensitiveParameter] public readonly ?FlintObject $event = null,
        public readonly bool $unanswered = false,
        #[\SensitiveParameter] public readonly ?array $headers = null,
    ) {
        parent::__construct($message, $status ?? 0);
    }

    /** @internal */
    public static function invalid(string $message): never
    {
        throw new self('invalid_input', $message);
    }

    // An error payload or a frame supplied by the host can include private data.
    public function __debugInfo(): array
    {
        return ['errorCode' => $this->errorCode, 'outcome' => $this->outcome, 'unanswered' => $this->unanswered, 'retry' => $this->retry,
            'status' => $this->status, 'requestId' => $this->requestId, 'idempotencyKey' => $this->idempotencyKey];
    }

    public function jsonSerialize(): array
    {
        return $this->__debugInfo();
    }

    public function __serialize(): array
    {
        return $this->__debugInfo() + ['code' => $this->getCode()];
    }

    public function __wakeup(): void
    {
        parent::__wakeup();
        $this->headers = null;
        $this->unanswered ??= false;
    }
}
