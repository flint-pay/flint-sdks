<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $loyalty_program_id
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateMeLoyaltyAccountRequestInput extends Model {
    /** @param array{'loyalty_program_id': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateMeLoyaltyAccountRequestInput')); }
    /** The Flint ID of the program. minLength: 1. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * @return string
     * @throws SdkError When loyalty_program_id is omitted; use hasLoyaltyProgramId() or valueOrDefault().
     */
    public function getLoyaltyProgramId(): string { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
}
