<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read array{'loyalty_program_id': string}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class MeCreateLoyaltyAccountInput extends Model {
    /** @param array{'body': array{'loyalty_program_id': string}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MeCreateLoyaltyAccountInput')); }
    /** The request body for: Join a loyalty program. Example: {"loyalty_program_id":"lyp_01KEZF7C0083JRQXG1X4BTTXX3"}.
     * @return array{'loyalty_program_id': string}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): array|object { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}
