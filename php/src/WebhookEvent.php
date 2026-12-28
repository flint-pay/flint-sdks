<?php

declare(strict_types=1);

namespace Flint;

/**
 * @property-read string $webhook_event_id
 * @property-read string $event_type
 * @property-read string $event_source
 * @property-read FlintObject|null $source
 * @property-read string $api_version
 * @property-read WebhookEventData $data
 */
final class WebhookEvent extends FlintObject
{
    public function __get(string $name): mixed
    {
        $raw = $this->jsonSerialize();
        if ($name === 'data' && is_object($raw->data ?? null)) {
            return new WebhookEventData($raw->data, types: ['object' => Core\Events::TYPES[$raw->event_type] ?? null]);
        }
        return parent::__get($name);
    }
}
