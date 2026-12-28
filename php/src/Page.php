<?php

declare(strict_types=1);

namespace Flint;

/**
 * @template T
 * @template TData = list<T>
 * @implements \IteratorAggregate<int, T>
 */
final class Page implements \IteratorAggregate, \JsonSerializable
{
    /** @var TData */
    public readonly mixed $data;
    /** @var string|null */
    public readonly mixed $next_page_token;

    /** @internal */
    public function __construct(
        private mixed $raw,
        private Response $response,
        private array $op,
        private \Closure $next,
        private array $seen = [],
    ) {
        $type = [$op['type'] ?? null];
        $this->data = isset($op['items']) && is_object($raw->data ?? null)
            ? FlintObject::build($raw->data, $op['pageData'])
            : FlintObject::build($raw->data ?? null, $type);
        $this->next_page_token = $raw->next_page_token ?? null;
    }

    public function response(): Response
    {
        return $this->response;
    }

    /** @return self<T, TData>|null */
    public function nextPage(): ?self
    {
        $token = $this->next_page_token;
        if ($token === null || $token === '' || isset($this->op['single'])) {
            return null;
        }
        if (!is_string($token) || isset($this->seen[$token])) {
            throw new FlintException('invalid_page', 'Flint returned an invalid or repeated page token.', headers: $this->response->headers);
        }
        $page = ($this->next)($token);
        $page->seen = $this->seen + [$token => true];
        return $page;
    }

    public function getIterator(): \Traversable
    {
        for ($page = $this; $page; $page = $page->nextPage()) {
            $items = isset($this->op['items']) ? ($page->data->{$this->op['items']} ?? null) : $page->data;
            if (!is_array($items)) {
                throw new FlintException('invalid_page', 'The response has no page items.', headers: $page->response->headers);
            }
            foreach ($items as $item) {
                yield $item;
            }
        }
    }

    public function __debugInfo(): array
    {
        return $this->jsonSerialize();
    }

    public function jsonSerialize(): array
    {
        return array_intersect_key((array) $this->raw, ['data' => true, 'next_page_token' => true]);
    }
}
