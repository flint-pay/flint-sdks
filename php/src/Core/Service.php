<?php

declare(strict_types=1);

namespace Flint\Core;

/** @internal */
abstract class Service
{
    final public function __construct(protected readonly Engine $api) {}
}
