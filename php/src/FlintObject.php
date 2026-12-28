<?php

declare(strict_types=1);

namespace Flint;

/** The API data is kept intact. Nested objects are built only when read. */
class FlintObject implements \JsonSerializable
{
    protected const FIELDS = [];
    protected const TYPES = [];
    private array $built = [];

    /** @internal */
    final public function __construct(
        #[\SensitiveParameter] private readonly mixed $raw,
        private readonly ?Response $response = null,
        private readonly ?array $types = null,
    ) {}

    /** @param array<string, mixed> $data */
    public static function from(#[\SensitiveParameter] array $data): static
    {
        return new static(json_decode(Core\Wire::json($data, []), flags: JSON_THROW_ON_ERROR));
    }

    /** @internal */
    public static function build(#[\SensitiveParameter] mixed $value, mixed $type = null, ?Response $response = null): mixed
    {
        if (is_array($value)) {
            $item = is_array($type) ? ($type[0] ?? null) : null;
            return array_map(static fn ($v) => self::build($v, $item), $value);
        }
        if (!$value instanceof \stdClass) {
            return $value;
        }
        if (is_array($type) && array_key_exists('*', $type)) {
            return array_map(static fn ($v) => self::build($v, $type['*']), (array) $value);
        }
        if (is_array($type)) {
            $field = array_key_first($type);
            $tag = $value->$field ?? null;
            $type = is_string($tag) ? ($type[$field][$tag] ?? null) : null;
        }
        $class = is_string($type) ? $type : self::class;
        return new $class($value, $response);
    }

    public function __get(string $name): mixed
    {
        if (is_object($this->raw) && property_exists($this->raw, $name)) {
            return $this->built[$name] ??= self::build($this->raw->$name, ($this->types ?? static::TYPES)[$name] ?? null);
        }
        $known = static::FIELDS;
        for ($class = get_parent_class($this); $class && $class !== self::class; $class = get_parent_class($class)) {
            $known = array_merge($known, $class::FIELDS);
        }
        if ($known && !in_array($name, $known, true)) {
            usort($known, fn ($a, $b) => levenshtein($name, $a) <=> levenshtein($name, $b));
            $hint = levenshtein($name, $known[0]) <= 3 ? " Did you mean $$known[0]?" : '';
            trigger_error("Unknown Flint field $$name.$hint", E_USER_WARNING);
        }
        return null;
    }

    public function __isset(string $name): bool
    {
        return isset($this->raw->$name);
    }

    public function __set(string $name, mixed $value): never
    {
        throw new \LogicException('Flint objects are read-only.');
    }

    public function __unset(string $name): never
    {
        $this->__set($name, null);
    }

    public function response(): Response
    {
        return $this->response ?? throw new \LogicException('Only the result of an API call has a response.');
    }

    /** @return array<string, mixed> */
    public function toArray(): array
    {
        return (array) self::plain($this->raw);
    }

    private static function plain(mixed $value): mixed
    {
        return is_array($value) || is_object($value) ? array_map(self::plain(...), (array) $value) : $value;
    }

    public function jsonSerialize(): mixed
    {
        return $this->raw;
    }

    public function __debugInfo(): array
    {
        return (array) $this->raw;
    }

    public function __serialize(): array
    {
        return ['raw' => $this->raw, 'types' => $this->types, 'response' => null];
    }
}
