<?php

declare(strict_types=1);

use Flint\{Client, FlintException, FlintObject, Http};

require __DIR__ . '/bootstrap.php';

$hits = $bodies = $examples = 0;
$captured = $response = null;
$client = new Client('fixture', 'https://flint.invalid/prefix', maxRetries: 0,
    transport: function ($req) use (&$captured, &$hits, &$response) {
        $hits++;
        $captured = $req;
        return $response;
    });
$routes = input();
foreach ($routes as $route) {
    $where = $route->name;
    $service = $client->{$route->service};
    $method = new ReflectionMethod($service, $route->action);
    $parameters = $method->getParameters();
    $names = array_column($parameters, 'name');
    $takesKey = in_array('idempotencyKey', $names, true);
    check($takesKey === ($route->key !== 'none'), "Key argument on $where");
    if ($takesKey) {
        check(end($parameters)->isOptional() === ($route->key === 'optional'), "Key required on $where");
    }
    $args = $route->ids;
    $params = (array) $route->params;
    if (isset($route->body)) {
        $params['fixture'] = 'a & +';
    }
    if ($params) {
        $args['params'] = $params;
        check(count($parameters[array_search('params', $names)]->getAttributes(SensitiveParameter::class)) === 1, "Private params on $where");
    }
    if ($route->key === 'required') {
        $args['idempotencyKey'] = 'key';
    }
    $response = match ($route->kind) {
        'download' => new Http\Response(307),
        'events' => new Http\Response(200, ['Content-Type' => 'text/event-stream']),
        default => new Http\Response(200, [], '{"data":{}}'),
    };
    $before = $hits;
    try {
        $result = $method->invokeArgs($service, $args);
    } catch (FlintException $e) {
        check($route->kind === 'download' && $e->errorCode === 'invalid_redirect', "$where: $e->errorCode");
    }
    if ($route->kind === 'url') {
        check($hits === $before && $route->url === $result, "Authorization URL on $where");
        continue;
    }
    check($hits === $before + 1 && $captured->url === $route->url && $captured->method === $route->method, "Request line on $where");
    check(($captured->headers['authorization'] ?? null) === ($route->bearer ? 'Bearer fixture' : null), "Credential on $where");
    check($captured->headers['flint-version'] === Client::API_VERSION, "Date on $where");
    $key = $captured->headers['idempotency-key'] ?? null;
    check(match ($route->key) {
        'required' => $key === 'key', 'optional' => strlen($key) === 36, 'none' => $key === null,
    }, "Key on $where");
    check(match ($route->body ?? null) {
        'form' => $captured->body === 'fixture=a+%26+%2B' && $captured->headers['content-type'] === 'application/x-www-form-urlencoded',
        'json' => $captured->body === '{"fixture":"a & +"}' && $captured->headers['content-type'] === 'application/json',
        default => $captured->body === null,
    }, "Body on $where");
    foreach ($route->requests as $body) {
        $args['params'] = (array) $route->params + json_decode(json_encode($body), true);
        $method->invokeArgs($service, $args);
        check(json_encode(json_decode($captured->body)) === json_encode($body), "Container or field mismatch on $where #$bodies");
        $bodies++;
    }
    foreach ($route->successes as $body) {
        $response = new Http\Response(200, [], json_encode($body));
        $result = $method->invokeArgs($service, $args);
        if ($result instanceof FlintObject) {
            $expected = $route->kind === 'json' ? $body : $body->data;
            check(json_encode($result) === json_encode($expected), "Result on $where");
            foreach ((array) $expected as $field => $value) {
                $result->$field;
            }
        }
        $examples++;
    }
}
foreach (glob(dirname(__DIR__) . '/generated/Model/*.php') as $file) {
    $class = 'Flint\\Model\\' . basename($file, '.php');
    $model = $class::from([]);
    preg_match_all('/@property-read .*? \$(\w+)/', (new ReflectionClass($class))->getDocComment(), $matches);
    foreach ($matches[1] as $field) {
        check($model->$field === null, "Missing $class.$field");
    }
}
output(['operations' => count($routes), 'bodies' => $bodies, 'examples' => $examples]);
