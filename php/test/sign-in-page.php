<?php

declare(strict_types=1);

namespace Flint\Core {
    function time(): int { return $GLOBALS['input']->now; }
}

namespace {
    require __DIR__ . '/bootstrap.php';
    $input = input();
    $cache = new class {
        public function get(string $key): ?string
        {
            $path = sys_get_temp_dir() . '/' . $key;
            return is_file($path) ? file_get_contents($path) : null;
        }

        public function set(string $key, string $value, int $ttl): bool
        {
            $file = tempnam(sys_get_temp_dir(), 'draft');
            file_put_contents($file, $value);
            return rename($file, sys_get_temp_dir() . '/' . $key);
        }
    };
    $app = new Flint\PartnerApp('fpc_app', $input->pem, cache: $cache, baseUrl: $input->baseUrl);
    $client = $app->merchant(['merchant_id' => "mer_$input->id", 'mode' => 'live']);
    foreach ($input->times ?? [$input->now] as $now) {
        $input->now = $now;
        $client->orders->get("ord_$input->id");
    }
    output(true);
}
