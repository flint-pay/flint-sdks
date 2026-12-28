<?php

declare(strict_types=1);

spl_autoload_register(static function (string $name): void {
    $prefix = 'Flint\\';
    if (!str_starts_with($name, $prefix)) {
        return;
    }
    $file = str_replace('\\', '/', substr($name, strlen($prefix))) . '.php';
    foreach (['src', 'generated'] as $dir) {
        if (is_file($path = __DIR__ . "/$dir/$file")) {
            require $path;
            return;
        }
    }
});
