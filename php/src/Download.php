<?php

declare(strict_types=1);

namespace Flint;

final class Download
{
    private $file;
    public readonly ?string $filename;

    /** @internal */
    public function __construct(Http\Response $source, private Response $response)
    {
        $this->file = fopen('php://temp/maxmemory:2097152', 'w+b');
        foreach (is_string($source->body) ? [$source->body] : $source->body as $chunk) {
            if (fwrite($this->file, $chunk) !== strlen($chunk)) {
                throw new \RuntimeException();
            }
        }
        $disposition = $source->headers['content-disposition'] ?? '';
        $this->filename = preg_match('/filename="?([^";]+)"?/i', $disposition, $parts) ? basename($parts[1]) : null;
    }

    public function response(): Response
    {
        return $this->response;
    }

    /** @return resource */
    public function stream()
    {
        rewind($this->file);
        return $this->file;
    }

    public function contents(): string
    {
        return stream_get_contents($this->stream());
    }

    public function saveTo(string $path): void
    {
        if (file_put_contents($path, $this->stream()) === false) {
            throw new FlintException('download_error', 'The file could not be saved.');
        }
    }
}
