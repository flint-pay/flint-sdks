<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\ReturnModel $return The Return after this request's changes.
 * @property-read list<\Flint\Model\ReturnDisposition> $return_dispositions Dispositions this request recorded, including any Flint created automatically.
 * @property-read list<\Flint\Model\ReturnInspection> $return_inspections Inspections this request recorded.
 * @property-read list<\Flint\Model\ReturnReceipt> $return_receipts Receipts this request recorded.
 * @property-read list<\Flint\Model\ReturnResolution> $return_resolutions Resolutions this request created and confirmed.
 */
class ReturnProcessResult extends \Flint\FlintObject
{
    protected const FIELDS = ['return', 'return_dispositions', 'return_inspections', 'return_receipts', 'return_resolutions'];
    protected const TYPES = [
        'return' => \Flint\Model\ReturnModel::class,
        'return_dispositions' => [\Flint\Model\ReturnDisposition::class],
        'return_inspections' => [\Flint\Model\ReturnInspection::class],
        'return_receipts' => [\Flint\Model\ReturnReceipt::class],
        'return_resolutions' => [\Flint\Model\ReturnResolution::class],
    ] + parent::TYPES;
}
