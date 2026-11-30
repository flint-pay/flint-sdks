<?php
declare(strict_types=1);
$autoload = __DIR__;
while (!is_file($autoload . '/vendor/autoload.php') && !is_file($autoload . '/autoload.php')) {
    $parent = dirname($autoload);
    if ($parent === $autoload) throw new \RuntimeException('Run composer install in the application before running this example.');
    $autoload = $parent;
}
require_once is_file($autoload . '/vendor/autoload.php') ? $autoload . '/vendor/autoload.php' : $autoload . '/autoload.php';
use Flint\{Client, ClientOptions, RequestOptions};
$baseUrl = getenv('FLINT_BASE_URL') ?: null;
$client = new Client(new ClientOptions(
  baseUrl: $baseUrl,
  allowInsecureHttp: $baseUrl !== null && in_array(parse_url($baseUrl, PHP_URL_HOST), ['localhost', '127.0.0.1'], true) && parse_url($baseUrl, PHP_URL_SCHEME) === 'http',
));
$result = $client->pricePreviews->create([
  'customer_id' => 'cus_01KF6WN36096Q14DR9GPQY77ZX',
  'line_items' => [
    (object) [
      'quantity' => 12,
      'variant_id' => 'var_01KF6WM5S9T0Y2B4PV3D1X8ZQC',
    ],
  ],
]);
echo json_encode($result, JSON_THROW_ON_ERROR) . PHP_EOL;
$client->close();
