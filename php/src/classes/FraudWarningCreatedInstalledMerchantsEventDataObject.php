<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $created_at
 * @property-read WebhookSnapshotDispute|null $dispute
 * @property-read string|null $dispute_id
 * @property-read string $fraud_type
 * @property-read string $fraud_warning_id
 * @property-read bool $is_actionable
 * @property-read ExpandedPaymentIntentSummary|null $payment_intent
 * @property-read string $payment_intent_id
 * @property-read FraudWarningPaymentSummary $payment_summary
 * @property-read string $reported_at
 * @property-read string $updated_at
 * Presence-aware response; omitted optional fields return null. */
final class FraudWarningCreatedInstalledMerchantsEventDataObject extends Model {
    /** @param array{'created_at': string, 'dispute'?: mixed, 'dispute_id': string|null, 'fraud_type': string, 'fraud_warning_id': string, 'is_actionable': bool, 'payment_intent'?: mixed, 'payment_intent_id': string, 'payment_summary': mixed, 'reported_at': string, 'updated_at': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('FraudWarningCreatedInstalledMerchantsEventDataObject')); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Present only when `expand` includes `dispute`; `null` when expanded and there is no related dispute. anyOf[1] (Value): {@see WebhookSnapshotDispute}. A challenge to a collected payment. anyOf[2] (Value): null.
     * @return WebhookSnapshotDispute|null
     */
    public function getDispute(): WebhookSnapshotDispute|null { return $this->get('dispute'); }
    public function hasDispute(): bool { return $this->has('dispute'); }
    /** The dispute that opened on this payment after the warning. `null` when no dispute has opened.
     * @return string|null
     */
    public function getDisputeId(): string|null { return $this->get('dispute_id'); }
    public function hasDisputeId(): bool { return $this->has('dispute_id'); }
    /** The kind of fraud the card network reported. Value enum: "card_never_received", "fraudulent_card_application", "made_with_counterfeit_card", "made_with_lost_card", "made_with_stolen_card", "unauthorized_use_of_card", "other".
     * @return string
     */
    public function getFraudType(): string { return $this->get('fraud_type'); }
    public function hasFraudType(): bool { return $this->has('fraud_type'); }
    /** Unique identifier for this fraud warning, prefixed `frw_`.
     * @return string
     */
    public function getFraudWarningId(): string { return $this->get('fraud_warning_id'); }
    public function hasFraudWarningId(): bool { return $this->has('fraud_warning_id'); }
    /** true until the payment is refunded in full, a dispute opens on it, or the card network marks the warning resolved; after that it stays false. A partial refund doesn't change it.
     * @return bool
     */
    public function getIsActionable(): bool { return $this->get('is_actionable'); }
    public function hasIsActionable(): bool { return $this->has('is_actionable'); }
    /** Present only when `expand` includes `payment_intent`; `null` when expanded and there is no related payment intent. anyOf[1] (Value): {@see ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount, status, and capture method, returned when the payment intent is expanded. anyOf[2] (Value): null.
     * @return ExpandedPaymentIntentSummary|null
     */
    public function getPaymentIntent(): ExpandedPaymentIntentSummary|null { return $this->get('payment_intent'); }
    public function hasPaymentIntent(): bool { return $this->has('payment_intent'); }
    /** ID of the payment the warning is about.
     * @return string
     */
    public function getPaymentIntentId(): string { return $this->get('payment_intent_id'); }
    public function hasPaymentIntentId(): bool { return $this->has('payment_intent_id'); }
    /** The payment's amount, buyer email, and card, for recognizing it. Payment details shown on a public fraud warning: amount, buyer email, card brand, and last four digits.
     * @return FraudWarningPaymentSummary
     */
    public function getPaymentSummary(): FraudWarningPaymentSummary { return $this->get('payment_summary'); }
    public function hasPaymentSummary(): bool { return $this->has('payment_summary'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getReportedAt(): string { return $this->get('reported_at'); }
    public function hasReportedAt(): bool { return $this->has('reported_at'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
}
