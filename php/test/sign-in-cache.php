<?php

declare(strict_types=1);

final class MemoryCache
{
    public array $entries = [];

    public function get(string $key): mixed
    {
        return $this->entries[$key] ?? null;
    }

    public function set(string $key, mixed $value, int $ttl): bool
    {
        check((bool) preg_match('/^[a-zA-Z0-9_.]{1,64}$/D', $key) && $ttl > 0, 'PSR-16 key and TTL');
        $this->entries[$key] = $value;
        return true;
    }
}
