<?php

declare(strict_types=1);

namespace Flint;

/** @implements \IteratorAggregate<int, FlintObject> */
final class EventStream implements \IteratorAggregate
{
    /** @internal */
    public function __construct(private Http\Response $source, private Response $response) {}

    public function response(): Response
    {
        return $this->response;
    }

    public function getIterator(): \Traversable
    {
        $pending = $event = '';
        $data = [];
        $id = null;
        $body = $this->source->body;
        try {
            foreach (is_string($body) ? [$body] : $body as $chunk) {
                $pending .= $chunk;
                while (preg_match('/\r\n|\r(?!\z)|\n/', $pending, $m, PREG_OFFSET_CAPTURE)) {
                    $line = substr($pending, 0, $m[0][1]);
                    $pending = substr($pending, $m[0][1] + strlen($m[0][0]));
                    if ($line === '') {
                        if ($data) {
                            $value = json_decode(implode("\n", $data), flags: JSON_THROW_ON_ERROR);
                            $item = ['event' => $event ?: 'message', 'data' => $value];
                            yield new FlintObject((object) ($id === null ? $item : ['id' => $id] + $item));
                        }
                        $event = '';
                        $data = [];
                        continue;
                    }
                    [$field, $value] = array_pad(explode(':', $line, 2), 2, '');
                    $value = preg_replace('/^ /', '', $value);
                    if ($field === 'data') {
                        $data[] = $value;
                    } elseif ($field === 'event') {
                        $event = $value;
                    } elseif ($field === 'id' && !str_contains($value, "\0")) {
                        $id = $value;
                    }
                }
            }
        } catch (\Throwable $e) {
            if ($e->getMessage() === 'request_cancelled') {
                throw new FlintException('request_cancelled', 'The call was cancelled.', headers: $this->response->headers);
            }
            throw new FlintException('event_stream_error', 'The event stream ended with an error.',
                idempotencyKey: $this->response->idempotencyKey, headers: $this->response->headers);
        }
    }
}
