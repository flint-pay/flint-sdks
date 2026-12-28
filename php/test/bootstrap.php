<?php

declare(strict_types=1);

require dirname(__DIR__) . '/autoload.php';

error_reporting(E_ALL);
ini_set('zend.exception_ignore_args', '0');
set_error_handler(static function (int $level, string $message, string $file, int $line): never {
    throw new ErrorException($message, 0, $level, $file, $line);
});

function check(bool $ok, string $detail): void
{
    if (!$ok) {
        throw new RuntimeException($detail);
    }
}

function input(): mixed
{
    return json_decode(stream_get_contents(STDIN), flags: JSON_THROW_ON_ERROR);
}

function output(mixed $result): void
{
    echo json_encode($result, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);
}
