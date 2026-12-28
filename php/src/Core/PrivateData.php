<?php

declare(strict_types=1);

namespace Flint\Core;

/** @internal Requests and clients can hold credentials and customer data. */
trait PrivateData
{
    public function __debugInfo(): array
    {
        return [];
    }

    public function __serialize(): array
    {
        throw new \LogicException('Flint credentials and requests cannot be serialized.');
    }
}
