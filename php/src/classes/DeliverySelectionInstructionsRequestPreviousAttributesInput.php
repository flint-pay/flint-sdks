<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $delivery_window_id
 * @property-read string|null $instructions
 * Presence-aware input; omitted fields throw when accessed. */
final class DeliverySelectionInstructionsRequestPreviousAttributesInput extends Model {
    /** @param array{'delivery_window_id'?: string|null, 'instructions'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('DeliverySelectionInstructionsRequestPreviousAttributesInput')); }
    /** ID from the option's offered_windows. Required when window_selection is offered; omit it otherwise. anyOf[1] (Value): string. ID from the option's offered_windows. Required when window_selection is offered; omit it otherwise. minLength: 1. Example: "fwin_f3539d59e7d8e9ea803c681d0d155ecdce9de54aa27b90aec630cae8f086b31d". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When delivery_window_id is omitted; use hasDeliveryWindowId() or valueOrDefault().
     */
    public function getDeliveryWindowId(): mixed { return $this->get('delivery_window_id'); }
    public function hasDeliveryWindowId(): bool { return $this->has('delivery_window_id'); }
    /** Buyer instructions for the selected option, without leading or trailing whitespace or Unicode bidirectional embedding, override, or isolate characters. Send this field only when buyer_instructions.enabled is true. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. anyOf[1] (Value): string. Buyer instructions for the selected option, without leading or trailing whitespace or Unicode bidirectional embedding, override, or isolate characters. Send this field only when buyer_instructions.enabled is true. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. minLength: 1. maxLength: 2000. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When instructions is omitted; use hasInstructions() or valueOrDefault().
     */
    public function getInstructions(): mixed { return $this->get('instructions'); }
    public function hasInstructions(): bool { return $this->has('instructions'); }
}
