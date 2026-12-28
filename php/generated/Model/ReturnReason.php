<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $category_handles Catalog category handles this reason applies to. A reason with categories is suggested, and accepted from a customer session, only for order lines whose product is in one of them. A reason with no categories applies to every line. Not product types or tags: use handles from GET /v1/categories.
 * @property-read string $created_at When the reason was created. Built-in Flint reasons use their release time, 2026-07-27T00:00:00Z. Their updated_at is the merchant availability change time, or the same release time if unchanged.
 * @property-read string|null $description Longer explanation of when to use the reason.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string $handle Lowercase snake_case identifier, unique among your reasons. Flint's own reasons have fixed handles. Can't be changed after create, and an archived reason keeps its handle reserved.
 * @property-read bool $is_note_required Whether a Return line with this reason needs a buyer_note.
 * @property-read string $name Name buyers and staff see.
 * @property-read string $return_reason_id Flint's ID for the reason. Send it as return_reason_id on a Return line.
 * @property-read 'flint'|'merchant'|string $source Whether Flint provides the reason or you created it.
 * @property-read 'active'|'archived'|'inactive'|string $status Whether the reason is offered. An active reason is offered and accepted on new Return lines. An inactive reason is not offered or accepted until you set it back to active. An archived reason is retired for good and stays readable on Returns that recorded it. Archive a merchant reason with DELETE /v1/return-reasons/{return_reason_id}. Flint reasons cannot be deleted, but you can set them inactive.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Increases whenever the reason changes. Send it as expected_version to update or archive the reason only if it hasn't changed since you read it.
 */
class ReturnReason extends \Flint\FlintObject
{
    protected const FIELDS = ['category_handles', 'created_at', 'description', 'external_reference_id', 'handle', 'is_note_required', 'name', 'return_reason_id', 'source', 'status', 'updated_at', 'version'];
}
