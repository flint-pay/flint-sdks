<?php

declare(strict_types=1);

namespace Flint\PHPStan;

use Flint\Core\Service;
use PhpParser\Node;
use PhpParser\Node\Expr\MethodCall;
use PHPStan\Analyser\Scope;
use PHPStan\Rules\{Rule, RuleErrorBuilder};
use PHPStan\Type\{ObjectType, Type, TypeCombinator};

/** @implements Rule<MethodCall> */
final class UnknownParamRule implements Rule
{
    public function getNodeType(): string
    {
        return MethodCall::class;
    }

    public function processNode(Node $node, Scope $scope): array
    {
        if (!$node->name instanceof Node\Identifier || $node->isFirstClassCallable()) {
            return [];
        }
        $receiver = $scope->getType($node->var);
        if (!(new ObjectType(Service::class))->isSuperTypeOf($receiver)->yes()) {
            return [];
        }
        $method = $scope->getMethodReflection($receiver, $node->name->name);
        if (!$method) {
            return [];
        }
        $errors = [];
        $parameters = $method->getVariants()[0]->getParameters();
        foreach ($parameters as $index => $parameter) {
            if ($parameter->getName() !== 'params') {
                continue;
            }
            foreach ($node->getArgs() as $i => $arg) {
                if ($arg->unpack || ($arg->name ? $arg->name->name !== 'params' : $i !== $index)) {
                    continue;
                }
                $service = $method->getDeclaringClass()->getNativeReflection()->getShortName();
                foreach ($this->unknown($parameter->getType(), $scope->getType($arg->value), '') as $path => $hint) {
                    $message = "$service::{$method->getName()}() has no param $path.$hint";
                    $errors[] = RuleErrorBuilder::message($message)->identifier('flint.unknownParam')->line($arg->getStartLine())->build();
                }
            }
        }
        return $errors;
    }

    /** @return array<string, string> */
    private function unknown(Type $expected, Type $actual, string $prefix): array
    {
        $errors = [];
        $shapes = $expected->getConstantArrays();
        foreach ($actual->getConstantArrays() as $given) {
            if (!$shapes) {
                if ($given->isIterableAtLeastOnce()->yes() && $expected->isArray()->yes()) {
                    $errors += $this->unknown($expected->getIterableValueType(), $given->getIterableValueType(), $prefix . '[]');
                }
                continue;
            }
            // Restrict a tagged union to variants compatible with the supplied values.
            $matches = array_filter($shapes, static fn ($shape) => $shape->accepts($given, true)->result->yes()) ?: $shapes;
            foreach ($given->getKeyTypes() as $key) {
                $name = (string) $key->getValue();
                $path = ltrim("$prefix.$name", '.');
                $types = $names = [];
                foreach ($matches as $shape) {
                    if (!$shape->hasOffsetValueType($key)->no()) {
                        $types[] = $shape->getOffsetValueType($key);
                    }
                    foreach ($shape->getKeyTypes() as $known) {
                        $names[] = (string) $known->getValue();
                    }
                }
                if ($types) {
                    $errors += $this->unknown(TypeCombinator::union(...$types), $given->getOffsetValueType($key), $path);
                } else {
                    usort($names, static fn ($a, $b) => levenshtein($name, $a) <=> levenshtein($name, $b));
                    $errors[$path] = $names && levenshtein($name, $names[0]) <= 3 ? " Did you mean $names[0]?" : '';
                }
            }
        }
        return $errors;
    }
}
