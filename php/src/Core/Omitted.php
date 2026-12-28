<?php

declare(strict_types=1);

namespace Flint\Core;

/** @internal Distinguish omitted options from explicit null without reserving a token string. */
enum Omitted
{
    case Value;
}
