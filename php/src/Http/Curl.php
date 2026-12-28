<?php

declare(strict_types=1);

namespace Flint\Http;

/** @internal */
final class Curl
{
    /** @var array<int, \CurlMultiHandle> One idle read connection pool per process. */
    private array $idle = [];

    public static function failure(#[\SensitiveParameter] \Throwable $error): ?string
    {
        // Never forward a transport exception or curl_error(), which can include a private URL.
        if ($error instanceof \Error && preg_match('/undefined function (?:[\w\\\\]+\\\\)?(curl_\w+)\(\)/', $error->getMessage(), $match)) {
            return "Enable PHP's cURL extension and the $match[1]() function.";
        }
        if ($error->getMessage() !== 'connection_error' || !$error->getCode()) {
            return null;
        }
        return match ($error->getCode()) {
            CURLE_COULDNT_CONNECT => 'The connection was refused or the server was unreachable.',
            CURLE_COULDNT_RESOLVE_HOST, CURLE_COULDNT_RESOLVE_PROXY => 'DNS could not resolve the server or proxy address.',
            CURLE_SSL_CACERT, CURLE_SSL_CACERT_BADFILE => 'cURL could not verify the TLS certificate.',
            default => 'cURL: ' . curl_strerror($error->getCode()),
        };
    }

    public function send(#[\SensitiveParameter] Request $request): Response
    {
        $transfer = $this->transfer($request);
        [$status, $headers] = $transfer->current();
        $body = (static function () use ($transfer) {
            for ($transfer->next(); $transfer->valid(); $transfer->next()) {
                yield $transfer->current();
            }
        })();
        return new Response($status, $headers, $body);
    }

    private function transfer(#[\SensitiveParameter] Request $request): \Generator
    {
        $handle = curl_init($request->url);
        $write = !in_array($request->method, ['GET', 'HEAD'], true);
        $headers = ['Expect:']; // A 417 can otherwise cause an automatic retry.
        if ($write && $request->body === null) {
            $headers[] = 'Content-Length: 0';
        }
        foreach ($request->headers as $name => $value) {
            $headers[] = "$name: $value";
        }
        $status = 0;
        $received = $chunks = [];
        $ready = false;
        $options = [
            CURLOPT_CUSTOMREQUEST => $request->method,
            CURLOPT_NOBODY => $request->method === 'HEAD',
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_HTTPAUTH => CURLAUTH_NONE,
            CURLOPT_PROXYAUTH => CURLAUTH_BASIC, // Preemptive, with no challenge negotiation.
            CURLOPT_ENCODING => '',
            CURLOPT_SUPPRESS_CONNECT_HEADERS => true,
            CURLOPT_FRESH_CONNECT => $write,
            CURLOPT_FORBID_REUSE => $write,
            CURLOPT_TIMEOUT_MS => $request->stream ? 0 : $request->timeoutMs,
            CURLOPT_CONNECTTIMEOUT_MS => $request->timeoutMs,
            CURLOPT_HEADERFUNCTION => static function ($handle, $line) use (&$received, &$status, &$ready) {
                if (preg_match('~^HTTP/\S+ (\d+)~', $line, $match)) {
                    $status = (int) $match[1];
                    $received = [];
                } elseif (trim($line) === '' && $status >= 200) {
                    $ready = true;
                } elseif (str_contains($line, ':')) {
                    [$name, $value] = explode(':', $line, 2);
                    $name = strtolower($name);
                    $received[$name] = isset($received[$name]) ? $received[$name] . ', ' . trim($value) : trim($value);
                }
                return strlen($line);
            },
            CURLOPT_WRITEFUNCTION => static function ($handle, $chunk) use (&$chunks) {
                $chunks[] = $chunk;
                return strlen($chunk);
            },
        ];
        if ($request->body !== null) {
            $options[CURLOPT_POSTFIELDS] = $request->body;
        }
        if (defined('CURLOPT_QUICK_EXIT')) {
            $options[CURLOPT_QUICK_EXIT] = true;
        }
        // Even a fresh HTTP/2 connection can get REFUSED_STREAM or a request
        // to downgrade. Veto a second send before libcurl writes its headers.
        if ($write && defined('CURLOPT_PREREQFUNCTION')) {
            $started = false;
            $options[CURLOPT_PREREQFUNCTION] = static function () use (&$started) {
                if ($started) {
                    return CURL_PREREQFUNC_ABORT;
                }
                $started = true;
                return CURL_PREREQFUNC_OK;
            };
        } elseif ($write) {
            $options[CURLOPT_HTTP_VERSION] = CURL_HTTP_VERSION_1_1;
        }
        if (!curl_setopt_array($handle, $options)) {
            throw new \RuntimeException();
        }
        // On shutdown a forked child can send a TLS close on an inherited socket.
        // Other runtimes can also fork or overlap calls. Never lend a busy handle
        // or one created by another process.
        $pid = getmypid();
        $canFork = function_exists('pcntl_fork') || function_exists('pcntl_rfork');
        // A handle opened outside a Swoole coroutine can't be used inside one, or the reverse.
        $swoole = extension_loaded('swoole') || extension_loaded('openswoole');
        $reuse = !$canFork && !$swoole && !$write && !$request->stream;
        if ($reuse && isset($this->idle[$pid])) {
            $multi = $this->idle[$pid];
            unset($this->idle[$pid]);
        } else {
            $multi = curl_multi_init();
        }
        curl_multi_add_handle($multi, $handle);
        $end = hrtime(true) + $request->timeoutMs * 1_000_000;
        $sentHeaders = false;
        try {
            do {
                if ($request->signal && ($request->signal)()) {
                    throw new \RuntimeException('request_cancelled');
                }
                if (curl_multi_exec($multi, $running) !== CURLM_OK) {
                    throw new \RuntimeException();
                }
                if ($ready && !$sentHeaders) {
                    $sentHeaders = true;
                    yield [$status, $received];
                }
                yield from $chunks;
                $chunks = [];
                if ($running) {
                    $left = $sentHeaders && $request->stream && $status < 300 ? 1 : ($end - hrtime(true)) / 1e9;
                    if ($left <= 0) {
                        throw new \RuntimeException('request_timeout');
                    }
                    curl_multi_select($multi, min($left, $request->signal ? 0.02 : 1));
                }
            } while ($running);
            $result = curl_multi_info_read($multi)['result'] ?? null;
            if (!$sentHeaders || $result !== CURLE_OK) {
                if ($result === CURLE_OPERATION_TIMEDOUT) {
                    throw new \RuntimeException('request_timeout');
                }
                throw new \RuntimeException('connection_error', $result ?? 0);
            }
        } finally {
            curl_multi_remove_handle($multi, $handle);
            if ($reuse) {
                $this->idle[$pid] ??= $multi;
            }
        }
    }
}
