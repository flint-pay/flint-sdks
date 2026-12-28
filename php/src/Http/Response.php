<?php

declare(strict_types=1);

namespace Flint\Http;

final readonly class Response
{
    /** @var array<string, string> */
    public array $headers;

    /**
     * @param array<string, string|list<string>> $headers
     * @param string|iterable<string> $body
     */
    public function __construct(public int $status, array $headers = [], public string|iterable $body = '')
    {
        $flat = [];
        foreach ($headers as $name => $value) {
            $flat[strtolower($name)] = implode(', ', (array) $value);
        }
        $this->headers = $flat;
    }

    public function text(): string
    {
        if (is_string($this->body)) {
            return $this->body;
        }
        $text = '';
        foreach ($this->body as $chunk) {
            $text .= $chunk;
        }
        return $text;
    }
}
