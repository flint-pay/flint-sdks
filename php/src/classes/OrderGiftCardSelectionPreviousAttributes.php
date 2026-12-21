<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValuePreviousAttributes|null $available_money
 * @property-read string|null $gift_card_id
 * @property-read bool|null $is_frozen
 * @property-read string|null $last4
 * @property-read bool|null $requires_authorization
 * @property-read string|null $status
 * Presence-aware response; omitted optional fields return null. */
final class OrderGiftCardSelectionPreviousAttributes extends Model {
    /** @param array{'available_money'?: mixed, 'gift_card_id'?: mixed, 'is_frozen'?: mixed, 'last4'?: mixed, 'requires_authorization'?: mixed, 'status'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderGiftCardSelectionPreviousAttributes')); }
    /** The card's available balance. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getAvailableMoney(): MoneyValuePreviousAttributes|null { return $this->get('available_money'); }
    public function hasAvailableMoney(): bool { return $this->has('available_money'); }
    /** ID of the gift card selected for the order. anyOf[1] (Value): string. ID of the gift card selected for the order. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getGiftCardId(): string|null { return $this->get('gift_card_id'); }
    public function hasGiftCardId(): bool { return $this->has('gift_card_id'); }
    /** Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. anyOf[1] (Value): boolean. Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getIsFrozen(): bool|null { return $this->get('is_frozen'); }
    public function hasIsFrozen(): bool { return $this->has('is_frozen'); }
    /** Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. anyOf[1] (Value): string. Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getLast4(): string|null { return $this->get('last4'); }
    public function hasLast4(): bool { return $this->has('last4'); }
    /** Whether the card's current code must be applied again before the order can use it. anyOf[1] (Value): boolean. Whether the card's current code must be applied again before the order can use it. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getRequiresAuthorization(): bool|null { return $this->get('requires_authorization'); }
    public function hasRequiresAuthorization(): bool { return $this->has('requires_authorization'); }
    /** Lifecycle status. Null when the customer who applied the card no longer owns it. Value enum: "pending", "active", "frozen", "closed", null. anyOf[1] (Value): string. Lifecycle status. Null when the customer who applied the card no longer owns it. Value enum: "pending", "active", "frozen", "closed", null. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
