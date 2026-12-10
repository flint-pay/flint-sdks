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
// Persist this key with the action before sending; reuse it for every resubmission.
$idempotencyKey = bin2hex(random_bytes(16));

$result = $client->loyaltyRewards->create([
  'loyalty_program_id' => 'lyp_01KEZF7C0083JRQXG1X4BTTXX3',
  'name' => 'example',
  'points_cost' => 1,
  'type' => 'discount',
  'discount' => (object) [
    'application_method' => (object) [
      'type' => 'percent_off',
      'percent_off' => 1,
    ],
  ],
], new RequestOptions(idempotencyKey: $idempotencyKey));
echo $result->loyalty_program_id . PHP_EOL;
echo $result->loyalty_reward_id . PHP_EOL;
$client->close();
