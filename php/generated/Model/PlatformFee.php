<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The fee Flint will charge until the payment succeeds, then the fee charged. Flint lowers it at confirm and capture to fit the merchant's cap and Flint's own fees; 0 once canceled.
 * @property-read 'payment_not_completed'|'install_revoked'|'install_revoked_by_app'|'platform_capability_inactive'|'uncollectible'|string|null $canceled_reason Why Flint collected no fee. Present only when status is canceled. Can gain values.
 * @property-read string|null $checkout_session_id The checkout session the payment came from. Absent when the fee was sent with the payment itself.
 * @property-read string|null $collected_at When Flint collected the fee with the payment. Absent unless status is succeeded.
 * @property-read string $created_at When the payment's create recorded the fee.
 * @property-read string|null $invoice_id The invoice the payment collected.
 * @property-read string $merchant_id The installed merchant charged the fee, as on the install.
 * @property-read string $partner_app_id The partner app that charged the fee.
 * @property-read string $partner_app_install_id The install whose partner app token created the payment.
 * @property-read string $payment_intent_id The payment the fee rides on, owned by the installed merchant. After that merchant resets the sandbox the payment was in, the ID no longer resolves.
 * @property-read string|null $payment_link_id The payment link whose checkout made the payment.
 * @property-read string $platform_fee_id Unique identifier for the platform fee, the payment intent's platform_fee.platform_fee_id.
 * @property-read \Flint\Model\PlatformFeeRule|null $platform_fee_rule The rule that priced this fee, as it stood when the payment was created.
 * @property-read \Flint\Model\Money $refunded_money The fee debited from the platform for returns so far, including opted-in payment refunds and returns of the whole application fee. Matches the platform ledger, including returns awaiting completion; reversals reduce the total. 0 when nothing has been debited.
 * @property-read \Flint\Model\Money $requested_amount_money The amount sent in platform_fee or, for a fee priced by a rule, the latest positive amount the rule calculated before applying the merchant's cap and Flint's fees. The rule can recalculate this amount at confirmation and capture.
 * @property-read string|null $reserve_available_at The scheduled release time of the held share. In test mode, this is the later of one day after the collection day ends in UTC and the time the fee funds become available. Absent until the fee posts, when nothing was held, or in test mode until the funds availability time is known. Flint sends platform_fee.updated when the date appears. Refunds can release their proportional share early.
 * @property-read \Flint\Model\Money|null $reserve_hold_money The share of the fee Flint held in your reserve when it posted the fee to your ledger. Absent until then. The original collection snapshot: refunds release their proportional share early, and loss coverage draws on the reserve as a whole. Read PlatformFeeBalance.reserve_money for what is held now. Setting it sends no event.
 * @property-read 'pending'|'succeeded'|'canceled'|string $status Where the fee stands. canceled is final.
 * @property-read string|null $subscription_id The subscription associated with the payment.
 * @property-read string $updated_at When the fee last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class PlatformFee extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'canceled_reason', 'checkout_session_id', 'collected_at', 'created_at', 'invoice_id', 'merchant_id', 'partner_app_id', 'partner_app_install_id', 'payment_intent_id', 'payment_link_id', 'platform_fee_id', 'platform_fee_rule', 'refunded_money', 'requested_amount_money', 'reserve_available_at', 'reserve_hold_money', 'status', 'subscription_id', 'updated_at', 'version'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'platform_fee_rule' => \Flint\Model\PlatformFeeRule::class,
        'refunded_money' => \Flint\Model\Money::class,
        'requested_amount_money' => \Flint\Model\Money::class,
        'reserve_hold_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
