<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $available_money
 * @property-read string $gift_card_id
 * @property-read bool $is_frozen
 * @property-read string $last4
 * @property-read bool $requires_authorization
 * @property-read string|null $status
 * Presence-aware input; omitted fields throw when accessed. */
final class OrderGiftCardSelectionInput extends Model {
    /** @param array{'available_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'gift_card_id': string, 'is_frozen'?: bool, 'last4': string, 'requires_authorization': bool, 'status'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderGiftCardSelectionInput')); }
    /** The card's available balance. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When available_money is omitted; use hasAvailableMoney() or valueOrDefault().
     */
    public function getAvailableMoney(): mixed { return $this->get('available_money'); }
    public function hasAvailableMoney(): bool { return $this->has('available_money'); }
    /** ID of the gift card selected for the order. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * @return string
     * @throws SdkError When gift_card_id is omitted; use hasGiftCardId() or valueOrDefault().
     */
    public function getGiftCardId(): string { return $this->get('gift_card_id'); }
    public function hasGiftCardId(): bool { return $this->has('gift_card_id'); }
    /** Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. Example: false.
     * @return bool
     * @throws SdkError When is_frozen is omitted; use hasIsFrozen() or valueOrDefault().
     */
    public function getIsFrozen(): bool { return $this->get('is_frozen'); }
    public function hasIsFrozen(): bool { return $this->has('is_frozen'); }
    /** Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again.
     * @return string
     * @throws SdkError When last4 is omitted; use hasLast4() or valueOrDefault().
     */
    public function getLast4(): string { return $this->get('last4'); }
    public function hasLast4(): bool { return $this->has('last4'); }
    /** Whether the card's current code must be applied again before the order can use it.
     * @return bool
     * @throws SdkError When requires_authorization is omitted; use hasRequiresAuthorization() or valueOrDefault().
     */
    public function getRequiresAuthorization(): bool { return $this->get('requires_authorization'); }
    public function hasRequiresAuthorization(): bool { return $this->has('requires_authorization'); }
    /** Lifecycle status. Null when the customer who applied the card no longer owns it. Value enum: "pending", "active", "frozen", "closed", null.
     * @return string|null
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
